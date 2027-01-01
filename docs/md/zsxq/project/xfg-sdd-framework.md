---
title: SDD Framework - AI Spec + DDD 的通用业务项目（大麦商城）
lock: no
---

# SDD Framework - AI Spec + DDD 的通用业务项目（大麦商城）

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/ePPTj](https://t.zsxq.com/ePPTj)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

**干不完，根本干不完！** 所有的互联网应用场景，大部分都围绕用户、账户、商品、鉴权、商城、交易、支付、营销、物流、客服展开。但这些东西如果都想用 AI 一句话一把梭哈，后期调试验证逻辑、改 Bug 就得遭老罪了——代码结构、格式、编码方式全花了。

所以，小傅哥以 **AI Spec 规约 + DDD 架构**，按日常业务需求的架构经验和设计模式运用技巧，一笔一划把一套**通用业务应用框架**弄出来，再提供完整的 skills 以及 `AGENTS.md` 文档约束，确保后续做各类场景二开也在可控范围内完成迭代。

> 这套东西非常适合二开：作为自己 AI 时代的 Web / 小程序商城，或者包装到简历里。项目入口：[https://t.zsxq.com/ePPTj](https://t.zsxq.com/ePPTj)

## 一、项目是什么？

**xfg-sdd-framework** 是一套以 DDD 六边形架构为骨架、面向 AI 协作开发优化的 Java 脚手架工程样板间。技术栈为 Spring Boot 4.0.2 / JDK 17 / MyBatis，多模块 Maven 结构。

目前内置 **认证、交易、支付、商品、AI Agent 五个领域**，覆盖：

- 多渠道支付（支付宝 / 微信，条件装配 + Mock 兜底）、支付回调验签留痕与指数退避重试、主动查单补偿；
- Redis 号段发号器、优惠券价格链、售后退款闭环、任意商品 API 渠道交付；
- 商城页面 + 交易中台管理后台，开箱可用；
- AI 智能客服：Function Calling 调用交易/商品查询工具 + SSE 流式回复，能查真实订单与优惠券，全部只读并按用户归属隔离。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-03.png" width="650px"/>
</div>

### 1. 管理后台

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-02.png" width="650px"/>
</div>

交易中台管理控制台：数据看板汇总商品、订单、售后与智能客服场景的运行总览，侧边栏提供商品管理、订单运维、售后管理、支付运维、客服工作台等入口。

### 2. 下单支付

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-04.png" width="650px"/>
</div>

确认订单弹窗：可选数量、自动匹配优惠券、自选支付渠道；价格由领域层价格链实时计算，提交后走预扣库存 → 算价 → 落单 → 创建支付单的完整链路。

### 3. 智能客服（AI）

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-05.png" width="650px"/>
</div>

AI 智能客服（deepseek-flash）能查真实数据——订单状态、待支付金额、商品件数，右侧导购栏实时展示可领优惠券，支持一键领取。底层是 Function Calling 调用交易/商品查询工具 + SSE 流式回复。

## 二、系统架构

工程采用 DDD 四层架构，依赖方向严格单向：**触发层 → 编排层 → 领域层**，基础设施层通过依赖倒置反向支撑领域层。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-06.png" width="650px"/>
</div>

- **触发层 trigger**：HTTP Controller、MQ Listener、Job 定时任务，唯一入站口；
- **编排层 case**：按用例组织，用 wrench 策略树把多步流程串成节点链，负责跨领域协调；
- **领域层 domain**：auth / trade / payment / product / agent 五个限界上下文，最内核，只依赖 types，纯净无框架侵入；
- **基础设施层 infrastructure**：dao / redis / gateway，实现 domain 定义的 adapter 接口；
- **启动模块 app**：Application 入口、通用配置、mapper XML 与多环境 yml。

```
xfg-sdd-framework/
├── xfg-sdd-framework-api/             # API 契约层
├── xfg-sdd-framework-types/           # 公共类型层
├── xfg-sdd-framework-domain/          # 领域层（最内核）
├── xfg-sdd-framework-case/            # 编排层
├── xfg-sdd-framework-trigger/         # 触发层
├── xfg-sdd-framework-infrastructure/  # 基础设施层
└── xfg-sdd-framework-app/             # 启动模块
```

> 这套分层的好处很直接：AI 写代码时，每一层“该放什么、不该放什么”都有硬性约束（`AGENTS.md` + skills 技能包），架构不会随着迭代被 AI 冲垮。

## 三、BigMall - AI SDD 商城

基于 SDD Framework 二开的一套完整 AI 电商项目——**大麦（电子书）商城系统**，具备登录、下单、支付、发货、营销、智能客服的完整闭环：

- 商品库设计（把各类服务抽象为商品）、多渠道支付（含个人可用的蓝兔支付）、微信 / 公众号 / GitHub 联合登录；
- 虚拟商品邮箱发货、优惠券营销、售后退单；
- AI 智能客服与二开提示词范式。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-01.png" width="650px"/>
</div>

## 四、能学到什么

- 掌握 **AI Spec + DDD** 的工程范式：用规约约束 AI 写出结构清晰、可持续迭代的代码；
- 熟练 DDD 四层架构、多模块 Maven 强约束、领域建模与策略模式；
- 掌握多渠道支付、支付回调验签、补偿重试、号段发号器、优惠券价格链、售后状态机等交易场景核心设计；
- 掌握智能客服的 Function Calling + SSE 流式 + 数据权限隔离实现；
- 学会用规范的提示词驱动 AI 做二开（加字段、跨领域编排、新增渠道）。

## 五、适合谁学？

- 想拥有一套能**二开赚钱**的商城 / 小程序项目的伙伴；
- 想给简历增加一个完整交易 + AI 客服项目的伙伴；
- 已经学过 [AI Agent 脚手架](https://bugstack.cn/md/zsxq/project/ai-agent-scaffold.html)，想把 AI 真正落到业务系统里的伙伴。

> 启动前导入 `docs/dev-ops/mysql/sql/xfg_sdd_framework.sql`，默认端口 8091，访问 `/web/index.html`（商城）和 `/web/admin/index.html`（管理后台）。
