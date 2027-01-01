---
title: WaLiCode - AI Coding/DevOps 可持续交付助手
lock: no
---

# WaLiCode - AI Coding/DevOps 可持续交付助手

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/s83De](https://t.zsxq.com/s83De)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

先是字节 `Trae.ai`，后是阿里 `Qcoder` 通义灵码，还有京东的 `JoyCode`，腾讯 `QClaw`，小米 `MiMo Code`……AI IDE / CLI 工具扎堆发布。别人还在**使用** AI IDE，而你将具备**开发**这样系统软件的能力。

所以，在自研的 AI IDE 产品 [WaLiCode](https://walicode.xiaofuge.cn/)（上万次安装、几千活跃用户）的基础上，小傅哥做了一套教学版的 **AI Coding/DevOps 可持续交付助手**。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-01.gif" width="150px"/>
</div>

课程分为 2 部分：**WaLiSSH 做运维**、**WaLiCode 做编码**。两套工程源码都会提供，让你用 AI 工具打开项目分析学习；课程章节逐步更新。

> [WaLiSSH - AI Shell 智能终端](https://bugstack.cn/md/zsxq/project/walissh.html) 是这条路线的前置工程，先做运维，再做编码，循序渐进。

## 一、你能学到的

- 一套**可交付的 AI IDE**：本地文件、终端、SSH、调试能力全部打通，AI 真正帮你**写代码**，而不只是给建议；
- **Agent 运行时设计**：`Agent WorkFlow`、上下文管理（对话追踪、搜索、提示词）、意图识别（+LLM）、混合窗口裁剪、动态提示词（Prompt 组装器、里程碑追踪）；
- **双端交付**：Tauri 2 + React 19 构建桌面端，Spring Boot 3.4 构建服务端，DDD 六边形架构；
- **三种工具接入**：MCP Client（Stdio / SSE / Local）、Skills 技能包（directory / resource 双加载）、ADK 自定义工具（CodeEdit / LocalExecute / SshExecute / BuildValidation）；
- **可扩展的智能体配置化装配**：YML 定义 → 策略树组装 → Spring AI 桥接，新增智能体只需配置无需改代码。

## 二、核心架构

后端以 Spring Boot 3.4 为基座，严格遵循 `Trigger → Case → Domain → Infrastructure` 分层依赖规则。核心创新在于 Case 层的 ReAct 循环编排（`RootNode → TaskBreakdown → AiCall → ToolCall → LoopDecision`），让 AI Agent 具备“思考-行动-观察”的自主推理能力。

前端基于 Tauri 2 + React 19，通过 xterm.js 实现本地/SSH 双终端，Monaco Editor 提供代码编辑，Zustand 管理多状态域；Tauri Rust 层提供本地 PTY、Shell 执行、HTTP 回调 Server，打通“AI 大脑 → 工具调用 → 本地/远程执行”的完整闭环。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-13.png" width="950px"/>
</div>

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-14.png" width="950px"/>
</div>

- 前端：Tauri + TypeScript，可打包 Windows、Mac、Linux、iOS、安卓各端安装包；
- 后端：基于 AI Agent 脚手架搭建，加入意图识别、提示词、上下文、裁剪、压缩等能力；
- 工具：MCP / Skills / ADK 三类扩展，配合 Tauri 原生能力完成代码编辑、命令执行、远端运维。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-09.png" width="650px"/>
</div>

> 小傅哥还把这套脚手架发布到了 Maven Archetype：[https://maven.xiaofuge.cn/](https://maven.xiaofuge.cn/)，配置后可以一键创建基础智能体工程。

## 三、课程目录

- **0 阶段 · 系统设计**
  - 第0-1节：架构设计
- **1 阶段 · 库表设计**
  - 第1-1节：持久化，会话消息表
  - 第1-2节：持久化，对话落库
  - 第1-3节：持久化，里程碑与核心记忆
- **2 阶段 · 模型设置**
  - 第2-1节：模型配置，库表驱动的渠道管理
  - 第2-2节：动态模型配置切换
- **3 阶段 · 循环处理**
  - 第3-1节：ReAct 循环，骨架、任务拆解与 AI 调用
  - 第3-2节：工具执行与循环决策
  - 第3-3节：执行记录表和预算控制
- **4 阶段 · 工具执行**
  - 第4-1节：本地命令执行器，执行、分发与路径守卫
  - 第4-2节：代码补丁与自动验证，备份、审批回滚与验证兜底

## 四、演示效果

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-05.png" width="950px"/>
</div>

- 以对话方式直接询问代码，AI IDE 会主动分析并给出结果；
- 通过 SSH 能力与云服务器对话，既具备开发能力，又具备云环境运维能力。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walicode/walicode-introduce-11.png" width="950px"/>
</div>

## 五、学习建议

WaLiCode 是 AI 进阶路线里的“重型项目”，建议在学完 [AI Agent 脚手架 + 场景应用](https://bugstack.cn/md/zsxq/project/ai-agent-scaffold.html)（1、2 部分）后，配合 [WaLiSSH](https://bugstack.cn/md/zsxq/project/walissh.html) 一起学习：先做运维（SSH + Agent），再做编码（AI IDE），最后可以差异化扩展 [AI MCP Gateway](https://bugstack.cn/md/zsxq/project/ai-mcp-gateway.html)、[WaLiAPI](https://bugstack.cn/md/zsxq/project/waliapi.html)（LLM 网关、RAG、LLM-Wiki）。

> 学习过程中遇到任何问题都可以在星球提问，小傅哥 1v1 解答。
