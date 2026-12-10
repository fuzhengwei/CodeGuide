---
title: 第3-1节：Agent 契约与 ReactLoopAgent 驱动骨架
pay: https://t.zsxq.com/jGw6K
---

# 《DeepSeek Harness Java》第3-1节：Agent 契约与 ReactLoopAgent 驱动骨架

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>视频：[https://t.zsxq.com/piTWP](https://t.zsxq.com/piTWP)

>沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

前面第2部分我们做了一次请求的 LLM 调用封装，这部分内容类似于 Spring AI 框架所做的。接下来是第3部分，我们要开始实现 ReAct 智能循环体；`对话骨架`、`工具循环`、`循环控制`、`SSE 事件协议`、`系统提示词`、`会话压缩`等能力的处理。

>关于 ReAct 智能体如果之前理解不多，也可以先刷下星球里的入门篇 [ToyAgent](https://t.zsxq.com/fztIV) 课程。

## 一、本章诉求

先来整个小目标，把 Agent ReAct 对话的骨架搭建出来。

当前的现状是，HTTP 请求进来，`AgentUseCase` 拿到 message，直接调 `LlmGenerationService`，返回。从 Servlet 线程看，这是一次普通的同步方法调用——方法返回了，这次"对话"在系统里就没有任何存在了。而我们知道，一个 Agent 最起码我们能看得见的，是有上下文的，还要有工具执行的，也可以对话过程中，即时停止的。

所以，以本节的诉求就是：**先给对话一个执行的载体**。定义 Agent 的公开契约（send/cancel/whenIdle/status），实现驱动器 `ReactLoopAgent` 把 Phase 状态机、Inbox 唤醒、取消语义、流式接收器这些骨架语义都建立起来。注意；本节 turn 内只有一步、没有工具调用，陆续在添加这些。

## 二、流程设计

Anthropic 那个最先做出 Claude Code 一下掀翻 GPT 的死鬼，说；Agent 的开发就是简单的可组合的模式，for 循环调用工具。搞的花里胡哨的（那些做编排的）其实都失败了。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/deepseek-harness-java/dsh-java-3-1-1.png" width="850px"/>
</div>

> 出处；https://www.anthropic.com/research/building-effective-agents

所以我们的流程设计，也是围绕着简单的可组合的模型来搞的。引入一些设计模式（星球里的扳手工程串联case结构），以及线程池的使用，通过异步的方式驱动。

这个目标拆到分层落地，就是"domain 长契约与驱动器、case 改编排"两层改动：

1. **domain 补 Agent 契约族**：`Agent` 接口（send/cancel/whenIdle/status 公开句柄）、`AgentOptions`（渠道/模型/token 上限等不可变运行选项）、`Phase`（Idle/Maintenance/Running 三阶段 sealed 状态机，承载 abort 与唤醒补偿）、`Inbox`（nextTurn/nextStep 两条队列，claim 消费 + splice 校验重复 ID）、`MinimalSessionLog`（内存版会话日志，part-05 升级事件溯源）；
2. **domain 实现驱动器**：`ReactLoopAgent` 实现完整驱动语义——`send` 只入队并唤醒、`wakeDriver` 从 Idle 点火或在 Running 记重入标记、`kick` 在独立线程池上循环消费 inbox、`turn` 抢占消息执行单步、`step` 装配提示词后流式调 LLM 并组装入库；`AgentRunFactory` 保证同一 agentId 复用同一个 Agent（会话连续性）；
3. **case 改为投递编排**：`AgentUseCase` 不再直接调 LLM 服务，改为"获取 Agent → send 投递 → whenIdle().join() 等待 → 从会话取回复"；流式路径在发送前把 SSE 的三个回调绑定到驱动器的流式接收器上。

如图，契约与驱动器都在 domain，case 只剩编排：

```mermaid
flowchart TB
    subgraph TRIGGER["trigger 触发层（零改动）"]
        direction TB
        AC["AgentController<br/>/message + /stream"]
    end

    subgraph CASE["case 用例层（本节改编排）"]
        direction TB
        UC["AgentUseCase<br/>obtainAgent → send 投递 →<br/>whenIdle().join() 等待 → buildResponse"]
    end

    subgraph DOMAIN["domain 领域层（本节核心）"]
        direction TB
        ARF["AgentRunFactory<br/>agentId → Agent 创建/复用"]
        AG["ReactLoopAgent 驱动器<br/>wakeDriver / kick / turn / step"]
        IN["Inbox 双队列收件箱<br/>nextTurn / nextStep"]
        PH["Phase 状态机<br/>Idle / Maintenance / Running"]
        SESS["MinimalSessionLog<br/>内存会话日志"]
        SP["SystemPromptAssembler<br/>系统提示词装配"]
    end

    subgraph INFRA["infrastructure（2-x 既有，零改动）"]
        RT["ILlmRuntimePort<br/>协议路由 + LLM 适配器"]
    end

    AC --> UC
    UC -->|"create / get"| ARF
    ARF --> AG
    UC -->|"send(message, target, wakeup)"| AG
    AG --> IN
    AG --> PH
    AG -->|"读历史 / 写回复"| SESS
    AG -->|"assemble()"| SP
    AG -->|"stream(options)"| RT

    classDef new fill:#e8f4e8,stroke:#4a9
    classDef reuse fill:#f1f3f6,stroke:#9aa3af
    class ARF,AG,IN,PH,SESS,SP,UC new
    class AC,RT reuse
```

设计思路：

- **为什么 send 不直接调 LLM？** `send` 的语义是"投递 + 唤醒"，必须瞬时返回——Agent 契约里有 `inject`（只入队不打断）这类用法，同步调用根本做不了(`增强用户体验`)；而且运行中再次 send 时，消息要排队等驱动循环合并处理，不能起第二个循环。对话执行收敛在驱动器线程上，HTTP 线程通过 `whenIdle()` 的 Future 等待。
- **为什么驱动循环叫 kick？** kick = 踢一脚。它不是去执行一步对话，而是把消费任务丢进线程池，让 turn 循环在异步线程上持续领消息跑起来；调用方拿到的 Future 只表示"这次驱动循环结束"。
- **为什么状态机只有 Idle 和 Running 两态可用？** `Phase.Maintenance` 的语义（空闲期执行会话压缩等维护任务）随压缩引擎在后续章节落地，本节 `runMaintenance` 直接返回失败——先把骨架的模型结构实现好，后续在继续逐步的完善。

状态流转：

```mermaid
stateDiagram-v2
    [*] --> Idle : AgentRunFactory.create<br/>phase = Idle(0)
    Idle --> Running : send(wakeup=true)<br/>wakeDriver 点火 → kick()
    Running --> Running : 运行中再来消息<br/>只置 wakeRequested（不起第二个循环）
    Running --> Running : kick 重入<br/>wakeRequested 且 inbox 有消息
    Running --> Idle : inbox 空 / abort / Error<br/>finally 回收，activity.complete
    Idle --> [*] : dispose()
```

> 面试内容；三条线程安全的设计，后面所有时序都建立在这上面：

1. **单驱动循环**：`wakeDriver`/`kick`/`turn` 均 synchronized，任意时刻最多一个循环在消费 inbox；
2. **HTTP 线程只投递和等待**：`send` 立即返回，对话全程在 `react-driver` 线程；
3. **activity 串联**：kick 重入时把新循环的结果回填原 Future，`whenIdle().join()` 覆盖完整活动链，不会提前返回。

> 整个这块的设计，也会在后续的功能迭代中逐步演进。
