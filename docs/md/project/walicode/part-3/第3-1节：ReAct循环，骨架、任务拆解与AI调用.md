---
title: 第3-1节：ReAct 循环，从骨架到模型调用
pay: https://t.zsxq.com/Mocnd
---

# 《WaLiCode - AI Coding 智能编码》第3-1节：ReAct 循环，从骨架到模型调用

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/COMTM](https://t.zsxq.com/COMTM)

> 沉淀、分享、成长，让自己和他人都能有所知有所获！😄

大家好，我是技术UP主小傅哥。

大家好，我是技术UP主小傅哥。

如果把 AI Agent 比喻成一台车，那么第2部分我们相当于在造，带有变速箱的发动机（LLM 动态切换），而接下来的第三部分就是驾驶室 + 传动系统。

借助于 AI Agent 脚手架，本身封装的 Spring AI + Google ADK 框架。让 ADK 负责循环步骤的执行，之后扩展 case 编排层，管理；`拆解`、`判停`、`预算`、`落库`、`推送`、`上下文`等等内容（这些内容，如果你学习了 walissh 那么就不会陌生，walicode 只是做了更多的增强，以适应于编码场景）。

所以，接下来的内容分3步；case 执行模块骨架、循环决策（结果判停和投递）、工具加固。`这里其实是把 AI Agent 的开发做了一些架构和设计模式的处理，便于扩展迭代。`

## 一、本章诉求

领域层（domain）我们做了，接口层（trigger）我们有了。那么这两个模块如果直接衔接，由 trigger 调用到 domain 那么复杂的串联逻辑就会被堆到 trigger 里，维护起来也会不容易。所以，这里要添加一个新的 case 层，分摊 trigger 层的压力，做流程的串联；

> 本节的诉求一句话：**把 ReAct 执行链路从 0 到 1 点亮，跑通"用户消息 → 任务拆解 → AI 调用"的三处流程**。

- **承上**：xfg-2-2 分支，已经把模型配置体系和装配链路（ArmoryService → AiAgentRegisterVO）做完了，智能体 Bean 已经能注册进 Spring 容器。
- **启下**：本节的 case 模块 + DynamicContext + 三个节点，是后面工具执行、循环闭环、落库恢复的地基。后续每节都往 DynamicContext 里加几个字段、往链路里串一个新节点。`这块东西如果之前没学习过可以在星球的`[`扳手工程项目`](https://t.zsxq.com/odRDp)`里学习`。
- **扩展**：domain 管"装配"（把智能体造出来注册成 Bean），case 管"执行"（用户每次对话时驱动 ReAct 循环）。两条链路职责不同，泛型签名也不同——装配链路产出 `AiAgentRegisterVO`（注册 Bean），执行链路产出 `String`（对话结果文本）。

## 二、流程设计

先把第 3 篇的整体功能流程给大家，之后我们再逐步实现。本节聚焦蓝色高亮部分：

```mermaid
flowchart TB
    GOAL(["整体目标：用户一句话需求进来<br/>Agent 拆解任务、调用模型、循环执行直到完成"])

    subgraph S31["📌 本节：骨架 + 任务拆解 + AI 调用"]
        direction LR
        ROOT["RootNode<br/>初始化上下文/追加消息"] --> TBD["TaskBreakdownNode<br/>复杂任务拆解"]
        TBD --> AI["AiCallNode<br/>ADK Runner 调模型"]
    end

    subgraph S34["工具执行（下一节）"]
        direction LR
        TOOL["ToolCallNode<br/>工具结果回流 → 回到 AiCallNode"]
    end

    subgraph S35["循环闭环"]
        direction LR
        LOOP["LoopDecisionNode<br/>判停 + 结果投递"]
    end

    subgraph S36["工程加固"]
        direction LR
        HARD["落库恢复 / 预算控制 / SSE 通知"]
    end

    GOAL --- S31
    AI -. 检测到工具调用 .-> TOOL
    TOOL -. 循环回边 .-> AI
    AI --> LOOP
    LOOP --> HARD

    style GOAL fill:#FFF7E6,stroke:#C9962E,stroke-width:2px,color:#5C430F
    style S31 fill:#DCE9FA,stroke:#4A78C2,stroke-width:3px,color:#1F3B66
    style S34 fill:#F5F5F5,stroke:#BBBBBB,color:#666
    style S35 fill:#F5F5F5,stroke:#BBBBBB,color:#666
    style S36 fill:#F5F5F5,stroke:#BBBBBB,color:#666
```

本节链路的三站结构：

```mermaid
flowchart LR
    A["AIAgentReActServiceCase<br/>构建 DynamicContext（点火）"] --> B["RootNode<br/>打印装配信息 + 追加用户消息"]
    B --> C["TaskBreakdownNode<br/>规则检测复杂度 → 结构化拆解"]
    C --> D["AiCallNode<br/>ADK Runner 事件流 → 文本/工具调用"]
```

- **入口（AIAgentReActServiceCase）**：接收 ChatRequestDTO，构建出 DynamicContext，把用户消息交给 RootNode。这是 ReAct 链路的"点火开关"。
- **根节点（RootNode）**：链路第一站。打印本次对话的会话/模型/工具信息，把用户消息追加进 messageHistory——这是所有后续节点的公共前戏，因为 AI 调用节点要把整段 messageHistory 喂给大模型。
- **任务拆解节点（TaskBreakdownNode）**：检测用户请求是不是复杂任务，是则拆成有序子任务写入上下文。本节先做规则检测 + 结构化输出，LLM 增强（调用弱模型生成更聪明的拆解）后续接入。
- **AI 调用节点（AiCallNode）**：从装配工厂 DefaultArmoryFactory 拿到 ADK Runner，调用 `runAsync` 消费事件流，收集文本输出与工具调用。本节是理解整个 ReAct 循环的关键。