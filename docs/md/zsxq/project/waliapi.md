---
title: WaLiAPI - AI LLM LocalGateway 本地网关系统
lock: no
---

# WaLiAPI - AI LLM LocalGateway 本地网关系统（渠道分发、日志审计、RAG 知识库、LLM-Wiki）

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/jftYn](https://t.zsxq.com/jftYn)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

<iframe id="B-Video" src="//player.bilibili.com/player.html?isOutside=true&aid=116966438209886&bvid=BV1gngU6JECc&cid=40208893567&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" width="100%" height="480"> </iframe>

大家好，我是技术UP主小傅哥。

你想方便地使用各家 LLM 大模型吗？你想稳定地负载均衡调用吗？你更想透明地知道 Agent 工具调用 LLM 都发了什么信息吗？今天我就帮你解决这个事情。👍🏻

<div align="center">
    <img src="https://bugstack.cn/images/article/project/ai-rag-knowledge/ai-rag-knowledge-0-00.png" width="250px">
</div>

**WaLiAPI —— 统一模型配置和负载，本地的安全 LLM 网关系统。**

为什么要做这样一套东西？

1. 现在的 LLM 厂商太多，Agent 工具也冒样了，两下一组合，笛卡尔积的配置，手都麻木了；
2. 不知道 Agent 调用 LLM 大模型都发了什么东西，到底消耗了多少 Token、耗时是多少；
3. 作为学习，想知道 AI IDE 在和 LLM 通信时，提供的提示词、使用的工具都是什么；
4. 像 Claude Code 依托无痕 Unicode 隐写术嵌入用户属地、代理等信息，能不能拦截下来；
5. 安全审计：公司用 Agent 工具 + LLM 做代码开发、文件处理，得有日志保留。

## 一、它是啥？

WaLiAPI 是一个本地运行的 **LLM API 网关**桌面软件，把 OpenAI、Claude、Gemini、DeepSeek、通义、智谱、Moonshot、豆包、Ollama 等不同供应商的 API 统一转换成 OpenAI 兼容协议，让你只需一个本地地址、一个密钥，就能在所有客户端里无缝切换和管理多家模型。

- **密钥与配额管理**：为每个下游用户或应用生成独立的本地访问密钥，可设置调用配额，不必把真实上游 Key 分发出去；
- **负载均衡与故障切换**：支持按优先级 + 权重选择渠道，某个渠道失败时自动重试其他渠道；
- **请求日志与审计**：每次调用的状态码、Token 消耗、上游路由、工具调用、请求参数全部入库，可搜索、可筛选、可展开查看；
- **安全审计中心**：内置风险检测引擎，自动扫描凭证泄露（API Key、Cookie、私钥）、敏感路径访问（`~/.ssh`、`.env`）、工具命令外联（`curl`、`wget + 管道`）、Unicode 隐写字符、追踪像素、公网 IP 探测等风险，支持审计、警告、脱敏、阻断四种模式。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/waliapi/waliapi-02.png" width="850px">
</div>

## 二、功能演示

- **渠道配置**：按 OpenAI / Anthropic / Ollama 协议添加渠道，配置 BaseUrl、APIKey、模型，支持模型映射（如 `auto -> agnes-2.0-flash`）与优先级权重；
- **秘钥管理**：给不同软件 / 成员分配独立 ApiKey；
- **请求日志与审计**：记录每条请求的模型（含映射）、Token 消耗、耗时、风险等级，点开可看安全审计、工具调用、消息列表、原始 JSON；
- **设置中心**：安全审计（四种模式 + 25 条风险规则 + 自定义黑白名单）、服务配置、通用设置、界面设置、重试策略。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/waliapi/waliapi-08.png" width="950px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/project/waliapi/waliapi-09.png" width="950px">
</div>

> 这一个网关，就可以接管你所有 AI IDE / CLI 工具的 LLM 流量：看到 Agent 发了什么、调了什么工具、有没有泄露敏感信息。

## 三、WaLiAPI 全家桶

除了 LLM 网关本身，这条线还扩展了两大块能力：

- **[RAG 知识库](https://bugstack.cn/md/project/waliapi/waliapi-llm-rag.html)**：数据建模、文档解析、tree-sitter 符号感知分块、Embedding 渠道复用、HNSW 向量索引、FTS5 全文索引、向量 + 关键词混合检索、RAG 问答（多轮对话 + Token 逐级回退 + Deep Research 多轮迭代）、MCP Server（Streamable HTTP + SSE 双传输 + 13 个工具 + JSON-RPC 2.0）；
- **[LLM-Wiki](https://bugstack.cn/md/project/waliapi/waliapi-llm-wiki.html)**：把知识“编译”一次、持久维护、增量沉淀，配合 MCP 工具让 AI 动态维护知识库；
- **[sub2api + cc switch](https://bugstack.cn/md/project/waliapi/waliapi-sub2api-ccswitch.html)**：把 OpenAI 账号等 Auth 渠道接入统一管理，动态映射模型，换模型无需重启 codex。

## 四、课程目录

- **1 阶段 · 基础实现**
  - 初始化工程搭建、数据库设计与初始化、渠道适配器模式、多供应商协议适配、负载均衡调度器、API 转发代理核心、HTTP 服务器与 SSE 流式
- **2 阶段 · 综合扩展**
  - 密钥管理与配额控制、安全审计引擎、安全规则与数据脱敏、前端页面开发、设置中心与打包部署
- **3 阶段 · 知识库**
  - 多协议转换引擎、服务注册框架、知识库数据模型与文档解析、向量化与 HNSW 索引、知识库检索与 RAG 问答、MCP Server 服务、前端增强与自动更新、混合检索调优与检索可视化、MCP 工具扩展与仪表盘增强
- **4 阶段 · LLM-Wiki**
  - Wiki 数据模型与项目结构、Wiki 文档摄入管道、Wiki 页面管理与命令层、WikiMCP 工具集成、Wiki 前端页面

> 项目提供 Rust + Typescript、Java、Python 三个语言版本；官网：[https://walicode.xiaofuge.cn/](https://walicode.xiaofuge.cn/)，开源仓库：[https://github.com/fuzhengwei/WaLiAPI](https://github.com/fuzhengwei/WaLiAPI)。

## 五、学习建议

WaLiAPI 适合放在 AI 进阶路线第 2 阶段路线 2 中，作为 [WaLiSSH](https://bugstack.cn/md/zsxq/project/walissh.html) / [WaLiCode](https://bugstack.cn/md/zsxq/project/walicode.html) 之后的差异化项目：搞懂 LLM 网关、RAG、LLM-Wiki 这些 AI Infra 能力，让你的 AI 技术栈更完整。
