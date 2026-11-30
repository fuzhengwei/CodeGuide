---
title: SDD Framework - AI Spec + DDD 的通用业务项目
lock: no
---

# SDD Framework - AI Spec + DDD 的通用业务项目

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

**干不完，根本干不完！** 今年伙伴给我介绍了一个私活，报价10w，类似于 ≤ `阿里健康`/`美团买药`这样的场景，但要比大厂做的这类东西小一大圈。但我没接，因为根本搞不完！有 AI 也搞不完！

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-01.gif" width="150px"/>
</div>

**其实我手里缺了一套家伙事！**

说白了，所有的互联网类应用场景，大部分都以围绕着；用户、账户、商品（`很多东西都可以被抽象为商品，包括挂号`）、鉴权（登录）、商城、交易、信贷（`这类场景大厂有牌照才可以`）、支付（微信/支付宝）、营销（券/折扣/拼团/拉新/抽奖）、物流（快递鸟三方平台）、客服，以及在扩展就是进销存、CRM、报表、MES、WMS、PMS 等场景功能进行展开。

但这些东西，如果你都想用 AI 一句话一把梭哈，那后期调试验证逻辑改Bug，你得遭老罪了。不说 Bug，就那代码结构、格式、编码方式，都老花花了。（`AI 也是吃了太多人的代码，但并不是所有质量都很高`）

所以呢？我开始下手把这个框架搭出来，以 AI Spec 规约 + DDD 架构（一坨坨的 MVC 🍜面条代码，AI 写完没法看），按照我日常编码业务需求的架构经验和实现手段，以及设计模式的运用技巧。一笔一划的把这套通用业务应用框架弄出来，再提供完成 skills 以及 AGENTS.md 文档约束，确保后续做各类场景二开也都可以，在可把控范围内完成功能的迭代。

>💐 这套东西非常适合二开，作为自己 AI 时代，web/小程序等售卖一些东西。也可以作为自己的项目，包装到简历里。此外文末还提供了小傅哥实现的各类工程项目，业务的、技术的、AI 创新学习的，都可以获取到源码和视频教程。

## 一、项目演示

**xfg-sdd-framework** 是一套以 DDD（领域驱动设计）六边形架构为骨架、面向 AI 协作开发优化的 Java 脚手架工程样板间。技术栈为 Spring Boot 4.0.2 / JDK 17 / MyBatis，采用多模块 Maven 结构。目前内置认证、交易、支付、商品、AI Agent 五个领域（对接了很多工具，包括业务接口。扩展起来非常容易。），多渠道支付（支付宝/微信，条件装配 + Mock 兜底）、支付回调验签留痕与指数退避重试、主动查单补偿、Redis 号段发号器、优惠券价格链、售后退款闭环、任意商品 API 渠道交付等，配套 dev-ops 部署配置与 Docker 镜像文档。

**项目**：[https://t.zsxq.com/ePPTj](https://t.zsxq.com/ePPTj) - 打开项目地址，可以拿到工程代码。

>在 xfg-sdd-framework 工程里，有 skills 约束，以及在工程下有 AGENTS.md 文档约束。这样 AI 写的代码，他也不烧心❤️‍🔥呀！注意，项目运行演示的配置数据，可以在工程 yml 修改。

### 1. 管理后台

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-02.png" width="650px"/>
</div>

交易中台管理控制台：数据看板汇总商品、订单、售后与智能客服场景的运行总览，侧边栏提供商品管理、订单运维、售后管理、支付运维、客服工作台等运营入口。数据按登录账号可见范围隔离，开箱即得一套二开后台。

### 2. 商城页面

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-03.png" width="650px"/>
</div>

面向用户的商城首页：商品卡片按实物物流/虚拟权益打标展示，聚合优惠券、我的订单、智能客服入口。下单即交付（兑换码秒级出码、权益自动开通、API 渠道外交付），支持支付宝/微信官方渠道支付与新人立减券自动抵扣。

### 3. 下单支付

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-04.png" width="650px"/>
</div>

确认订单弹窗：可选购买数量、自动匹配可用优惠券（¥10 新人立减券，抵扣后 ¥12.90 → ¥2.90）、自选支付渠道（默认/支付宝/微信/模拟支付）。价格由领域层价格链实时计算，提交后走预扣库存 → 算价 → 落单 → 创建支付单的完整链路。

### 4. 智能客服

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-05.png" width="650px"/>
</div>

AI 智能客服（deepseek-flash）：能查真实数据——用户问订单状态，回答的是查库后的订单号、待支付金额与商品件数；右侧 AI 导购栏实时展示客服查到的可领优惠券，支持一键领取。底层是 Function Calling 调用交易/商品查询工具 + SSE 流式回复，全部只读并按用户归属隔离。

> 整套东西拿去包装，作为自己的简历项目，都是很够用的。流程非常全面，而且代码那叫一个干净整洁！

## 二、系统介绍

**xfg-sdd-framework** 是一套 DDD 四层架构的可二开，围绕交易场景的平台架构设计。

入口由，触发层接收 HTTP/MQ/Job 流量，编排层串联跨领域用例，领域层内聚认证、交易、支付、商品、智能体五个限界上下文的核心业务，基础设施层通过依赖倒置适配数据库、缓存与支付渠道等外部能力。业务上开箱即得一套从登录到资金闭环的完整交易链路，工程上以 AGENTS.md + skills 规约约束 AI 编码，保证二开迭代时架构和设计依然是“小傅哥”可靠味！

---

**依赖环境**（本地默认配置，均可在 `application-dev.yml` / 环境变量调整）：

| 组件 | 版本 | 默认地址 | 说明 |
|------|------|---------|------|
| JDK | 17+ | - | 构建与运行 |
| MySQL | 8.0 | 127.0.0.1:3306 | 库 `xfg_sdd_framework`，账号 root/12345678；启动前导入建库脚本 |
| Redis | 6.x | 127.0.0.1:6379 | 无密码；号段发号器、令牌与会话存储 |
| RabbitMQ | 3.x | 127.0.0.1:5672 | 可选：默认关闭（`RABBITMQ_ENABLED=false`，回调同步兜底），开启后走异步通知 |
| 大模型 | - | - | 智能客服需在库中配置模型 API Key（如 deepseek），模型配置全部存库 |

- 建库脚本：`docs/dev-ops/mysql/sql/xfg_sdd_framework.sql`（含 Agent 领域表）
- Docker 一键环境：`docker-compose -f docs/dev-ops/docker-compose-environment.yml up -d`（MySQL + phpMyAdmin + Redis + RedisAdmin，注意映射端口 13306/16379，需与 `application-dev.yml` 的 3306/6379 对齐）
- 支付渠道：dev 默认 `mock` 渠道联调；`PAY_CHANNEL=alipay` 环境变量可切换支付宝沙箱（内置公开测试凭据），沙箱回调不可达时用主动查单接口 `POST /api/v1/payment/active-notify/alipay?orderNo=Txxx` 驱动闭环

**构建与启动**：

```java
// 1. IntelliJ IDEA 构建（JDK 17）
mvn clean package -DskipTests

// 2. 启动（默认 dev 环境）或者 IntelliJ IDEA 直接启动
java -jar xfg-sdd-framework-app/target/xfg-sdd-framework-app.jar --spring.profiles.active=dev
```

启动成功标志：日志输出 `Started Application`，Tomcat 监听 **8091** 端口。随后访问商城页面 `http://localhost:8091/web/index.html`、管理后台 `http://localhost:8091/web/admin/index.html`，注册账号登录即可体验完整交易链路。

### 1. 工程架构

工程采用 DDD 四层架构，依赖方向严格单向：**触发层 → 编排层 → 领域层**，基础设施层通过依赖倒置反向支撑领域层。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-06.png" width="650px"/>
</div>

- **触发层 trigger**：系统的唯一入站口，HTTP Controller、MQ Listener、Job 定时任务都在这层。只做参数校验、调用编排、封装响应，禁止写业务逻辑。轻量业务（如商品查询）可直调领域服务，跨领域流程一律进编排层。
- **编排层 case**：按用例组织（登录认证、交易下单、支付回调、Agent 对话），用 wrench 策略树把多步流程串成节点链，负责跨领域协调与异常收口。它只调领域服务，不写业务规则，也不直接碰 DAO。
- **领域层 domain**：整个工程的最内核，只依赖 types，纯净无框架侵入。按限界上下文分包（auth/trade/payment/product/agent），每个领域内聚了领域服务、模型（aggregate/entity/valobj）和适配接口（port 防腐层 + repository 持久化接口）——注意这些接口全部由 **domain 定义**，外部技术如何实现它不关心。
- **基础设施层 infrastructure**：负责所有"落地"的事——dao/MyBatis、redis/Redisson、gateway 外部网关。它实现 domain 定义的 adapter 接口（依赖倒置），所以换数据库、换支付渠道、换模型供应商，领域层一行代码都不用动。
- **启动模块 app**：Application 入口、通用配置、mapper XML 与多环境 yml，负责把各模块装配成一个可运行的整体。

> 这套分层的好处很直接：AI 写代码时，每一层"该放什么、不该放什么"都有硬性约束（AGENTS.md + skills 技能包），架构不会随着迭代被 AI 冲垮。

### 2. 整体结构

七个 Maven 模块，依赖方向已由 pom.xml 验证、不可违反（这块设计了强约束）：

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-10.png" width="850px"/>
</div>

```java
xfg-sdd-framework/
├── xfg-sdd-framework-api/             # API 契约层：对外接口定义、DTO、统一 Response
├── xfg-sdd-framework-types/           # 公共类型层：Constants、ResponseCode、AppException
├── xfg-sdd-framework-domain/          # 领域层：核心业务（唯一依赖 types，纯净无框架侵入）
├── xfg-sdd-framework-case/            # 编排层：跨领域用例编排（依赖 domain）
├── xfg-sdd-framework-trigger/         # 触发层：HTTP / MQ / Job 入站适配
├── xfg-sdd-framework-infrastructure/  # 基础设施层：仓储实现、DAO/PO、Redis、Gateway
└── xfg-sdd-framework-app/             # 启动模块：Application、config、mybatis mapper、yml
```

依赖方向：

```java
app ──→ trigger ──→ case ──→ domain ──→ types
  └──→ infrastructure ──→ domain（依赖倒置：domain 定义接口，infrastructure 实现）
```

两个关键红线：**domain 是最内核**，禁止依赖 Spring Web、MyBatis、Redis 等任何基础设施技术；**infrastructure 只做适配实现**，Port/Repository 实现只能放在 `adapter/port/`、`adapter/repository/`，实现后委托 gateway 封装外部能力。领域服务接口留 `service/` 根包，实现与策略家族进能力子包，保证每个领域的逻辑内聚在一个包里。

> 库表在（启动前要导入数据库）：xfg-sdd-framework/xfg-sdd-framework/docs/dev-ops/mysql/sql/xfg_sdd_framework.sql

### 3. 核心流程

#### 3.1 智能客服（AI）

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-07.png" width="650px"/>
</div>

一条 SSE 流式对话请求的完整链路：身份由宿主层显式下发（登录态解析 userId，模型与会话不可伪造）→ 编排层驱动领域服务 → 组装上下文与场景工具清单调用大模型 → 模型通过 Function Calling 发起工具调用（图中 3 轮），AgentToolbox 按场景白名单复核后执行，工具经 Port 防腐层查询商品/订单/售后真实数据（只读 + userId 归属校验）→ 回填结果继续推理，增量以 SSE message 推送、导购数据以 card 事件推送，最终持久化会话与轮次支持多轮续聊。

#### 3.2 交易下单/退单

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-08.png" width="650px"/>
</div>

下单链路的每一步都有可靠性设计：预扣库存用 DB 条件更新防超卖；优惠券价格链算价失败直接拒绝下单、保底 0.01 元保持金额恒等式；落单用 Redis 号段发号器；渠道下单按 IPayChannelStrategy 策略路由（alipay/wechat 真实渠道条件装配，mock 常驻兜底）；回调不可达时主动查单补偿，回调验签留痕到 pay_notify_task 表，失败按指数退避重放。售后走仅退款模型：校验落单 → payment.refund 原路退回 → 订单状态机闭环 REFUNDED(70)。

#### 3.3 鉴权登录

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-09.png" width="650px"/>
</div>

统一登录入口按 `loginType` 路由到密码/短信/微信/扫码四种方式（EnumVO 策略路由），校验凭证后签发 JWT 双令牌：accessToken 30 分钟有效期 + refreshToken 换发。后续请求经 JWT 过滤器校验并注入 AuthContext，任何业务代码拿到的用户身份都来自登录态，而非客户端传参——这也是智能客服工具数据权限的信任根基。

> Domain 领域层会持续的迭代，一个个内聚的功能模块，再被 case 层编排使用。

## 三、功能迭代

接下来，举几个例子。在二开场景，大家使用 AI 进行编码，虽然有  AGENTS.md + skills 约束的是 AI"怎么写"。但如果提示词给的不够可靠，再加上模型质量不强，还是可能出现编码错误的问题。这个错误不一定是功能不对，而是有时候可能结构不合理，设计不达标。导致后续的功能扩展迭代，变得恶心吧唧🤮。总结为；

1. **说清楚场景归属**：动哪个领域（trade/payment/auth/product/agent）、是轻量业务还是跨领域编排；
2. **讲明白分层位置**：入口走 trigger 哪种适配、要不要建 case 用例、业务规则放 domain 哪个能力包；
3. **强约束数据边界**：表/字段怎么变、DB 时间比较走 SQL 端、完成后怎么验证（编译/启动/接口）；

下面按三个典型场景给出可直接套用的提示词案例。

### 1. 场景一：领域加字段

给商品或订单补字段、加个简单查询，属于轻量业务，trigger 直调 domain，不需要建 case。这类需求最容易犯的错是只说"加个字段"，AI 会自行发挥改动面。**要点是把改动范围钉死**。

❌ `给订单加个收货人信息`

✅ 这样写：

```java
在 trade 领域给订单详情接口增加"收货人信息"：
1. trade_order 表新增 receiver_name / receiver_phone 字段，同步更新建库脚本 xfg_sdd_framework.sql；
2. domain：OrderAggregate 增加收货人值对象（valobj），OrderService 查询时装配；
3. 只改订单详情查询链路，不动下单、支付、售后流程；
4. 完成后执行 mvn clean package -DskipTests 确认编译通过，并给出接口返回示例。
```

**解析**：指定了领域（trade）和分层（domain 装配，不建 case），圈定了"只改详情查询"的边界，并要求编译验证——AI 没有发挥空间，产出就稳定。

> 以上的这个描述，都是可以通过 [WaLiCode](https://walicode.xiaofuge.cn/) 拖拉到对话输入框里的，这类明确的说明的，比 Codex、Workbuddy 直接对话就让搞的更加可靠。

### 2. 场景二：跨领域编排

类似"订单超时自动取消"这种多步流程，必须走 case 编排 + wrench 策略树，业务规则仍留在领域层。**要点是指明入口类型和编排归属，避免 AI 手写流程或把规则塞进 Job**。


❌ `写个定时任务把超时订单取消掉`

✅ 这样写：

```java
新增"订单超时自动取消"功能：
1. 入口用 trigger/job 定时任务，扫描 CREATED 状态且超 15 分钟的订单；
2. 在 case 层新增一个用例编排：复用 trade 领域已有的取消能力（含库存回补），不要重写业务规则；
3. 取消动作要幂等，状态机不合法的订单跳过并记日志（携带订单号）；
4. DB 时间比较统一 SQL 端 NOW()/DATE_SUB 实现，禁止 Java Date 传参（serverTimezone=UTC 有偏移）；
5. 完成后编译验证，并给出一条可用于人工核对超时订单的 SQL。
```

**解析**：入口（job）→ 编排（case 新用例，复用领域能力）→ 边界（幂等、跳过非法状态）→ 工程约定（SQL 端时间运算）→ 验证方式，五个要素齐全，AI 产出直接就是符合架构的实现。

### 3. 场景三：新增加渠道

二开最常见的诉求是接自己的支付渠道、短信渠道或大模型。这类需求的关键是**渠道差异只落在 infrastructure**，domain 的策略接口和 case 编排一律不动。**要点是让 AI 参照现有渠道的三层结构照葫芦画瓢**。


❌ `帮我接入微信支付`

✅ 这样写：

```java
为 payment 领域新增"云闪付"支付渠道，完全参照现有 alipay 渠道的结构：
1. infrastructure：gateway/ 下封装云闪付 SDK（DTO 放 gateway/dto/），渠道策略实现 IPayChannelStrategy，adapter/port 实现下单/查询/退款；
2. 三层用 @ConditionalOnProperty 按 trade.pay.channel 条件装配，mock 渠道保留兜底；
3. 渠道凭证经 config/payment.yml 占位符 + 环境变量注入，禁止硬编码；
4. 回调验签参照现有渠道实现，Controller 透传全量 headers 给策略；
5. 不改动 domain 领域服务、case 编排和 mock 资金安全守卫；
6. 完成后 mvn clean package 验证，说明切换到云闪付需要配置的环境变量。
```

**解析**："参照 alipay 渠道结构"这句话价值最大——工程里已有标准实现，AI 照着既有模式产出，比凭记忆写一套可靠得多。最后一条守住资金安全边界（mock 守卫不许动）。

---

其实还有一个东西，可以增强 AI 编码质量，叫 TDD 测试驱动开发。日常的玩法是，通过线上日志（WaLiCode）内嵌浏览器，打开系统日志。你是 ELK 的也好，还是公司自建的。根据我们要迭代的功能流程，先编写测试用例，通过一个个测试用例把流程全部跑通，之后在驱动开发。

另外，像是很多互联网公司里，除了 ELK 日志平台外，还有一个东西叫流量录制和回放。这个里面也有线上非常丰富的调用数据，你可以基于这些数据驱动功能流程实现。这部分后续做一些视频案例来演示给大家。



