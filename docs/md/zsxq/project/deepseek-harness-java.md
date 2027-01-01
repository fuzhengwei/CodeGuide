---
title: Java + DDD，1:1 复刻 Deepseek Harness 项目
lock: no
---

# Java + DDD，1:1 复刻 Deepseek Harness 项目

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/kYcVt](https://t.zsxq.com/kYcVt)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

**26 个内置工具**（7 文件操作、6 Shell/终端、3 Agent、4 Job、2 Web……）、**27 个领域模块**，外加 MCP 与插件两套动态工具扩展点。这些玩意，**干了 2 周多**，用 **2.2 万行核心代码**，我把 DeepSeek Harness 原汁原味地复刻成了一套 Java DDD 架构版本（ClassLoader 加载插件）。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/ai-rag-knowledge/ai-rag-knowledge-0-00.png" width="150px">
</div>

**DeepSeek Harness · Java Edition**

基于 **Java 17/21 + Spring Boot 3.3.x + DDD 六边形架构** 构建的 Agent Harness（智能体运行时基座）。它不是只模仿一个聊天 UI 表皮，而是把**模型调用、工具执行、会话事件、任务审批、插件生命周期、终端与工作区、工作流与后台作业**组织成可扩展的一体化运行时智能体，并自带可交互的 Web 控制台。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/deepseek-harness-java/deepseek-harness-java-01.png" width="750px">
</div>

为什么要做一套 Java 版本的 `Deepseek Harness`？

Java 的 AI 框架不少，但 AI 与业务结合越深，架构形态也在不断演进：最早的 SDK（Spring AI / LangChain）解决 API 对接；后来的 ADK（Google ADK / LangGraph）解决 Agent 开发；现在的 Harness 用插件化思维再上一层，把通用的东西凝练成可复用的框架结构。

商城、出行、外卖、履约、交易、信贷、支付、营销……这些 ToC 核心场景都是 Java 干的，也在大量做智能客服、运营助手、营销投放、风控审批、履约调度、故障巡检，所以用 Java 做一套 Agent Harness，非常有必要。

## 一、项目介绍

`deepseek-harness-java` 是一个**单实例可运行的 Agent Harness**，提供完整的运行时环境，让 LLM 驱动的智能体可以：

- 通过 **ReAct 循环**（Reason → Act → Observe）自主调用工具完成任务；
- 操作**文件系统、Shell、Web 搜索/抓取**等真实环境；
- 通过 **Java SPI 插件 / Node sidecar 插件 / MCP Server** 扩展能力；
- 接受**权限评估与人工审批**的治理约束；
- 将全过程以**事件溯源**方式落库，支持回放与审计。

原生 JS 实现的 Web 控制台（无前端构建链），打开浏览器即可对话、管理工作区、审批任务、查看插件与模型。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/deepseek-harness-java/deepseek-harness-java-02.png" width="650px">
</div>

### 1. 特性一览

- 🤖 **Agent 对话**：阻塞式 `POST /api/agent/message` 与 SSE 流式 `POST /api/agent/stream`，支持取消、状态查询、`agentId` 会话复用
- 🔁 **ReAct 循环**：`ReactLoopAgent` 驱动模型输出 → 工具调用 → 结果回填 → 续步，单 turn 上限 50 步
- 🧰 **工具系统**：`fs_*` 文件工具、`shell_execute`、`web_search/web_fetch`、`ask_user_question`，统一 `ToolCallExecutor` + PRE/POST Hook
- 🧩 **双模式插件**：Java Native（进程内 `URLClassLoader` 隔离）与 Node Bridge（sidecar 进程 JSON-RPC），另支持 MCP stdio 工具
- 🛡️ **审批链路**：提交期权限矩阵评估 + 审批决策，高风险工具（Shell、写文件、插件、子进程）默认需人工审批
- 💾 **持久化**：会话/任务/目标/审批/模型设置落库，默认 MySQL，standalone profile 用 H2 文件库
- 🖥️ **Web 控制台**：原生 JS（约 3300 行）+ marked + DOMPurify + highlight.js，本地化加载无外网依赖
- 🐳 **Docker Compose**：一条命令拉起完整环境

### 2. 架构设计

项目采用 **DDD 六边形（端口-适配器）架构**，Maven 多模块严格单向依赖：

`App（启动器）→ Trigger（REST Controller）→ API（Facade + DTO）→ Case（策略树/责任链编排）→ Domain（27 个限界上下文 + Port 端口）`，Infrastructure 反向实现 Domain 端口（LLM 网关、MySQL/H2 DAO、Shell/Node/MCP 适配器）。

领域层零依赖具体技术：换数据库、换 LLM 供应商、换执行环境只需替换适配器，而 Agent 循环、会话事件、审批治理等核心逻辑完全不受影响。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/deepseek-harness-java/deepseek-harness-java-07.png" width="950px">
</div>

### 3. 插件设计

核心插件机制采用 **Java JAR + ClassLoader 隔离加载**，这也是 Deepseek Harness 设计思想的精髓。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/deepseek-harness-java/deepseek-harness-java-08.png" width="600px">
</div>

- **Java Native Plugin**：实现 `JavaHarnessPlugin` / 继承 `AbstractHarnessPlugin`，实现 `AbstractTool`（`name()`、`description()`、`parameters()`、`run()`），在 `META-INF/plugin.yaml` 声明元数据，SPI 注册入口，打包 JAR 放入插件目录。工具注册名格式 `plugin__<pluginId>__<toolName>`。
- **Node Bridge Plugin**：兼容 Node 侧插件，通过 **sidecar 进程 + JSON-RPC** 通信，不经 Shell 拼接。
- **MCP 工具适配**：`StdioMcpClient` 与 MCP Server 做 JSON-RPC 2.0 通信，`McpToolAdapter` 注册为 `mcp__<serverName>__<toolName>`，与内置工具同链执行。

## 二、课程学习目录

- **0 阶段 · 系统信息**
  - 第0-1节：架构设计
- **1 阶段 · 契约定义**
  - 第1-1节：契约定义-types，消息与工具
  - 第1-2节：契约定义-types，插件 SPI 机制
  - 第1-3节：契约定义-api，接口层定义
- **2 阶段 · 模型通信**
  - 第2-1节：LLM 端口，最小 DeepSeek 适配器
  - 第2-2节：最小对话 HTTP 入口
  - 第2-3节：最小 SSE 流式对话
  - 第2-4节：适配器与协议路由工厂
- **3 阶段 · ReAct**
  - 第3-1节：Agent 契约与 ReactLoopAgent 驱动骨架
  - 第3-2节：工具调用与结果回填
  - 第3-3节：循环控制与事件流
  - 第3-4节：系统提示词分段装配与会话压缩

> 后续内容随课程更新，源码与文档同步开放。工程内 `deepseek-harness-java/docs/html` 提供了配套教程，打开即可预览。

## 三、系列扩展资料

- [DSH Java Desktop](https://bugstack.cn/md/project/deepseek-harness-java/dsh-java-desktop.html)：Rust 壳 + React UI + 内嵌 Java Runtime，桌面版数字人
- [DSH Java Plugin](https://bugstack.cn/md/project/deepseek-harness-java/dsh-java-plugin.html)：ClassLoader 插件体系与应用插件开发
- [DSH Java IM](https://bugstack.cn/md/project/deepseek-harness-java/dsh-java-im.html)：把「微信」搬进 AI Agent，协同办公效率翻倍
- [DSH Java Skills](https://bugstack.cn/md/project/deepseek-harness-java/dsh-java-skills.html)：Web 版、桌面端、插件 Skills + 100 种场景案例

## 四、学习建议

这套项目**难度大一些，但二开能力很好**，适合作为 AI 进阶的第 2 阶段路线 3 学习——学完可以直接基于它做一款自己的 AI Agent 服务。

- 前置：建议先学 [AI Agent 脚手架 + 场景应用](https://bugstack.cn/md/zsxq/project/ai-agent-scaffold.html)、[WaLiCode](https://bugstack.cn/md/zsxq/project/walicode.html)，理解 Agent 循环、工具与上下文管理；
- 配套八股：[AI Agent Guide 通识教程](https://ai-agent-guide.xiaofuge.cn/)；
- 更多：[ToyHarness](https://bugstack.cn/md/zsxq/project/toy-harness.html) 把 Agent 拆开给你看，适合先建立整体认知。
