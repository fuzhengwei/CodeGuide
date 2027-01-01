---
title: WaLiOffice - 在线办公系统（Word、PPT、Excel、draw.io、图像、视频）
lock: no
---

# WaLiOffice - 在线办公系统（Word、PPT、Excel、draw.io、图像、视频）

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>官网：[https://walioffice.xiaofuge.cn/](https://walioffice.xiaofuge.cn/)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

<iframe id="B-Video" src="//player.bilibili.com/player.html?isOutside=true&aid=117119345757443&bvid=BV1Lt856LEEY&cid=41046182892&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" width="100%" height="480"> </iframe>

大家好，我是技术UP主小傅哥。

`~. 死鬼`，你以为我的瓦力全家桶是闹笑话吗？🤨

编码的天是 `Claude Code`、`Codex`，我做了个 [**WaLiCode**](https://walicode.xiaofuge.cn/)；办公的天是 `元宝`、`豆包`，那我要做 [**WaLiOffice**](https://walioffice.xiaofuge.cn/)！—— 瓦力全家桶，小傅哥 AI 时代的个人作品库！

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walioffice/walioffice-00.png" width="150px"/>
</div>

**豆包强吗？拿 Deepseek Harness，两天给你复刻出来一个！**

WaLiOffice 是一款 Web 端 AI Agent 智能办公助手，一句话生成 PPT、Word、Excel、Draw.io 图表、图片、视频，覆盖企业日常办公全场景。它基于 **Deepseek Harness（DSH）** 设计实现：Node 跑 Agent 编排（cordis 插件系统 + BlockAssembler 流式协议 + 并行工具调用），Rust 跑文档渲染（纯 Rust 生成 DOCX / XLSX / PPTX），各取所长。

- **官网**：[https://walioffice.xiaofuge.cn/](https://walioffice.xiaofuge.cn/)
- **源码**：[https://github.com/fuzhengwei/WaLiOffice](https://github.com/fuzhengwei/WaLiOffice)

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walioffice/walioffice-01.png" width="950px"/>
</div>

## 一、六大办公场景

- **Word**：关键词识别 7 类文档场景，LLM 生成结构化 JSON，由 `docx-rs` 渲染为标准 `.docx`；
- **PPT**：两阶段生成（大纲规划 → 幻灯片生成），内置 5 套主题配色，纯 Rust 手写 OOXML 渲染 `.pptx`；
- **Excel**：多表结构化数据驱动，`rust_xlsxwriter` 渲染 `.xlsx`，多 Sheet、autofit 列宽；
- **Draw.io**：LLM 直出 `mxGraphModel` XML，可直接导入 draw.io 或前端内嵌渲染、继续编辑；
- **图像**：LLM 规划英文提示词 + 图片 API 出图，支持文生图 / 图生图与多尺寸；
- **视频**：LLM 规划镜头脚本 + Agnes Video API 异步出片 + 本地 FFmpeg 兜底，确保始终有产物。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walioffice/walioffice-05.png" width="950px"/>
</div>

所有对话生成的产物，都会存到【我的文件】里，可查看、下载、删除，也支持项目空间归类对话。

## 二、系统架构

<div align="center">
	<img src="https://bugstack.cn/images/article/project/walioffice/walioffice-09.png" width="950px"/>
</div>

- **前端**：React 18 + TypeScript + Vite + TailwindCSS，三栏式 Studio 工作台（会话列表 / 对话区 / 产物预览），SSE 流式渲染 PPT、Word、Excel、ECharts、Draw.io、图片/视频；
- **后端**：Rust（axum + tokio），正中央是 ReAct 循环引擎（组装 Prompt → 调用 LLM → 判断是否调工具 → 执行工具后回到调用，最多 8 轮），通过事件流实时推送思考、工具调用、产物生成等 7 种事件；
- **工具层**：统一 `Tool` trait + `ToolContext` + `ToolResult`，注册 PPT / Word / Excel / Markdown / Draw.io / 图表 / 图片 / 视频 / 搜索 等工具；
- **数据层**：SQLite 嵌入式数据库（10 张表 + 18 个索引），r2d2 连接池，零运维；
- **部署**：rust-embed 将前端 dist 编译时嵌入后端二进制，单一二进制 + Docker 多阶段构建。

## 三、课程目录

- **第 1 部分 · 需求与架构**：WaLiOffice 需求分析、技术栈选型与系统架构设计
- **第 2 部分 · 智能体对话基础**：工程初始化、LLM 客户端与流式 SSE、数据库设计与会话持久化、工具 Trait 与注册表、ReAct 循环核心、System Prompt 工程与意图识别、Chat 路由与 SSE 端点、前端对话界面与流式渲染
- **第 3 部分 · 工具集成**：Markdown、Word 与纯 Rust DOCX 渲染、联网搜索、Excel 与 XLSX 渲染、ECharts 图表、react-drawio 嵌入式编辑器、PPT 双工具协作、图像生成（API / 图生图）、视频生成（Agnes API / FFmpeg 兜底）
- **第 4 部分 · 增强设计**：配置管理与多组 LLM 端点、附件处理与状态管理、用户认证与 JWT
- **第 5 部分 · 部署与 DevOps**：Docker 多阶段构建、云服务器部署配置
- **第 6 部分 · DSH Agent 引擎集成**（随 DSH 稳定版补充）

## 四、能学到什么

- 熟练 Rust 语言特性，掌握 axum + tokio 异步 Web 服务开发，理解所有权机制在实际项目中的应用；
- 深入 ReAct Agent 架构，从零实现“推理 → 工具调用 → 结果入上下文 → 继续”的完整循环，掌握 `max_turns` 与上下文压缩；
- 设计工具注册表体系，理解开闭原则在工具扩展中的实践；
- 使用纯 Rust 实现文档渲染引擎（docx-rs + rust_xlsxwriter），不依赖外部服务；
- 掌握 SSE 流式通信、OpenAI 兼容 LLM Client、JWT 认证、SQLite / rusqlite 数据访问；
- 积累 Rust + React 全栈架构设计与 Docker 单一二进制部署经验。

## 五、学习建议

WaLiOffice 是 AI 进阶路线里的**第 2 阶段路线 1**：先完成 [AI Agent 脚手架 + 场景应用](https://bugstack.cn/md/zsxq/project/ai-agent-scaffold.html) 的第 1、2、3 部分，再做 WaLiOffice，把它的能力对接到脚手架第 4 部分的 **ai + draw.io**，就能拼出一套完整的智能办公场景项目。
