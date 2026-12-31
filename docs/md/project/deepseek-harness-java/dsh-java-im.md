---
title: DSH Java IM
lock: no
---

# 当我把「微信」搬到 AI Agent 里，协同办公效率翻倍！

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/kYcVt](https://t.zsxq.com/kYcVt)

>沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

你有没有感受到，在企业里，人手一个 AI Agent 的办公效率很快就到了瓶颈。🤔

因为所有的活，都会牵扯到，产研测、客服（运营）的协同化办公。`产；我要调整下PRD`、`研；我得改下Bug`、`测；我得覆盖个用例`，`运营；你们做的和我要的有差距`，是的。其实这就是现状，每个人都在自己电脑开一个 Agent 软件，中间有问题，在切换到聊天群询问到完善文档。之后大家再回到自己的 Agent 里开撸。所以，这就是瓶颈的根源！

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/xfg-sdd-framework-01.gif" width="150px">
</div>

**其实，我们可以把“微信”能力，拉到 AI Agent 里来。**

> `这块微信的协议是封闭的，所以我们得做一套自己的 IM - 微信，其实企业里也都有自己的聊天软件，只要把协议标准的开放出来，就可以对接！`

你想，当你打开一个 AI Agent 软件（DSH/Codex/Workbuddy...），开启一个新的对话时，可以把你的`好友`/`同事`/`老师`/`导员`/`学妹`...，拉到同一个对话里。在这个对话中，每个人都可以与 Agent 对话，也可以互相沟通细节。**这是多么爽的事，大家对话 Agent 姿势技巧，也都可以学习到。** 效果如图；

<div align="center">
    <img src="http://bugstack.cn/images/article/project/deepseek-harness-java/dsh-java-im-01.png" width="850px">
</div>

- 首先，这里是小傅哥基于 DSH 复刻的 Java 版本，之后又搞了一套通用 IM 对接 Agent 协议（方便各类 Agent 都可以对接），把 DSH Java + IM 完成的协同办公实现。
- 之后，使用的时候你可以在左下角点击登录（会跳到 IM 联合登录），登录后再项目里配置协同办公的好友就可以了。此外还有一套配套的 IM 通信系统和 UI 界面。就像微信聊天一样。

> 💐 接下来小傅哥会提供整套软件的下载和使用说明，小伙伴只要跟着我说的步骤配置启动，就可以体验在一个 Agent 对话里，就像微信聊天一样协同办公了。

## 一、项目获取

整个这篇文章的案例，包括了2个项目；一个是 DSH Java，是小傅哥通过 DDD 架构 1:1 复刻的 deepseek harness 做的 java 版本的马具工程。另外一套是 xfg-sdd-framework 工程迭代的 IM 能力，设计了通用的 Agent + IM 通信协议 SPI 对接服务标准，便于各类场景 Agent 都能方便的接入 IM 系统。

| 工程 | 角色 | 端口 | 分支 |
| --- | --- | --- | --- |
| `xfg-sdd-framework` | IM 通信服务（登录、好友、会话、消息收发） | HTTP `8091` / WebSocket `8901` | `xfg-v2.0-im` |
| `deepseek-harness-java` | Agent 运行时（DSH，对接 IM 完成协同对话） | `8090` | `v0.2.0-im` |

- DSH Java：[https://gitcode.net/KnowledgePlanet/deepseek-harness-java/-/tree/v0.2.0-im](https://gitcode.net/KnowledgePlanet/deepseek-harness-java/-/tree/v0.2.0-im)
- xfg-sdd-framework IM：[https://gitcode.net/KnowledgePlanet/xfg-sdd-framework/-/tree/xfg-v2.0-im](https://gitcode.net/KnowledgePlanet/xfg-sdd-framework/-/tree/xfg-v2.0-im)

>⚠️ 注意，获取工程代码，需要加入社群申请仓库权限。加入社群：[https://t.zsxq.com/hQ4gy](https://t.zsxq.com/hQ4gy)

## 二、启动体验

### 1. 工程下载

你需要在本地电脑配置 Git (可以让AI操作)，之后通过 git clone 命令检出工程分支；

```java
git clone -b v0.2.0-im git@gitcode.net:KnowledgePlanet/deepseek-harness-java.git
```

```java
git clone -b v0.2.0-im git@gitcode.net:KnowledgePlanet/xfg-sdd-framework.git
```

- git 使用教程：[https://bugstack.cn/md/road-map/git.html](https://bugstack.cn/md/road-map/git.html)
- 环境要求：**JDK 17+、Maven 3.9+、MySQL 8、Redis**，代码下载后可以使用 IntelliJ IDEA 打开，也可以使用 AI 工具，告诉两个工程来完成启动。

### 2. 库表导入

两套工程的建表脚本都放在 `docs/dev-ops/mysql/sql` 下，你只需要执行语句导入就可以（用 Navicat、DataGrip、IDEA 的 Database 面板执行也一样）；

| 工程 | 脚本 | 说明 |
| --- | --- | --- |
| `xfg-sdd-framework` | `xfg_sdd_framework.sql` | 自动建库 `xfg_sdd_framework`，含 25 张平台基础表 |
| `deepseek-harness-java` | `deepseek_harness_java.sql` | 27 张表；会话、任务、审批、事件、插件、用户目录 |

执行语句；

```bash
# 1. IM 服务（xfg_sdd_framework）
mysql -uroot -p < xfg-sdd-framework/docs/dev-ops/mysql/sql/xfg_sdd_framework.sql

# 2. Agent 运行时（deepseek_harness_java）
mysql -uroot -p < deepseek-harness-java/docs/dev-ops/mysql/sql/deepseek_harness_java.sql
```

> DSH 工程启动时也会自动执行 `schema.sql` 兜底建表，但第一次还是建议手动把脚本完整导入一次，表结构、索引一次到位。

如果本地没有 MySQL / Redis 环境，也可以直接用工程里提供的 docker-compose 一键拉起环境；

```bash
cd xfg-sdd-framework/docs/dev-ops
docker compose -f docker-compose-environment.yml up -d
```

### 3. 启动服务

#### 3.1 IM 通信

IM 通信服务是整套协同办公的地基，登录、好友、会话、消息收发都从它来，可以先把它跑起来体验下。这套软件具备完备的 IM 对话能力。

##### 3.1.1 联合登录（Github）

IM 的登录方式有；账号密码、短信验证码、邮箱验证码、微信扫码、GitHub OAuth。其中 GitHub OAuth 是走通「DSH ↔ IM」联合登录最方便的方式（免费、不需要企业资质），申请配置步骤；

1. 登录 GitHub → 右上角头像 `Settings` → `Developer settings` → `OAuth Apps` → `New OAuth App`（入口 [https://github.com/settings/developers](https://github.com/settings/developers)）
2. 填写 Application name / Homepage URL（如 `http://localhost:8091`），**Authorization callback URL 必须精确为** `http://localhost:8091/api/v1/auth/callback/social_github`
3. 注册后得到 `Client ID`，点 `Generate a new client secret` 生成 `Client Secret`（只显示一次，保存好）

<div align="center">
    <img src="http://bugstack.cn/images/article/project/deepseek-harness-java/big-mall-04.png" width="550px">
</div>

之后把 `GITHUB_CLIENT_ID` 填到 `application-test.yml`，`Client Secret` 属敏感凭据放 `local.yml`，并把 GitHub 渠道从 Mock 切换为真实渠道；

```yaml
auth:
  github:
    provider: github              # 打开真实 GitHub 登录渠道
    client-id: 你的ClientID       # application-test.yml
    client-secret: 你的Secret     # 建议放 local.yml
    redirect-uri: http://localhost:8091/api/v1/auth/callback/social_github
```

> 不想申请 GitHub OAuth 也可以，保持 `provider: mock`，登录时会跳转内置模拟授权页 `/web/mock-auth.html`，走的是真实回调链路，一样能联调。

##### 3.1.2 环境配置

打开 `xfg-sdd-framework-app/src/main/resources/application-test.yml`（工程默认激活 test 环境），把数据库、Redis 改成你自己的连接信息；

```yaml
DB_USERNAME: root
DB_PASSWORD: 你的数据库密码
DB_URL: jdbc:mysql://127.0.0.1:3306/xfg_sdd_framework?useUnicode=true&characterEncoding=utf8&autoReconnect=true&zeroDateTimeBehavior=convertToNull&serverTimezone=UTC&useSSL=true

REDIS_HOST: 127.0.0.1
REDIS_PORT: 6379
REDIS_PASSWORD:
```

- 本地联调，短信/微信/GitHub 登录渠道默认都是 Mock，不需要真实凭据就能启动（Mock 短信验证码会直接打印在控制台日志里）
- `Client Secret`、邮件授权码这类敏感凭据，建议放 `src/main/resources/local.yml`（已被 .gitignore 忽略，不影响启动），参考 `config/local.yml.example` 复制一份即可

##### 3.1.2 启动软件

配置好之后，用 IntelliJ IDEA 打开工程，运行 `cn.xiaofuge.Application`。启动成功后；

| 服务 | 地址 |
| --- | --- |
| HTTP 服务 | http://localhost:8091 |
| WebSocket 服务 | `8901`（IM 实时消息推送） |
| IM 页面 | http://localhost:8091/web/im/index.html |

打开 IM 页面，选择你要的登录方式注册登录，效果如图；

<div align="center">
    <img src="http://bugstack.cn/images/article/project/deepseek-harness-java/dsh-java-im-02.png" width="450px">
</div>

登录成功后就进入 IM 主界面了，布局和微信一样；左侧是功能栏（会话、联系人），会话列表带消息搜索和未读提醒，联系人页右上角「+ 加好友」可以按昵称 / 账号 / ID 搜索用户，发起好友申请；

##### 3.1.3 好友聊天

IM 里加好友和微信一样；联系人页「+ 加好友」→ 搜索到对方的昵称 / 账号 / `userId` → 发起好友申请 → 对方同意后建立好友关系，之后就可以发起单聊、拉群。聊天窗口里文本、图片、文件都可以发送，`Enter` 发送、`Shift + Enter` 换行，效果如图；

<div align="center">
    <img src="http://bugstack.cn/images/article/project/deepseek-harness-java/dsh-java-im-03.png" width="850px">
</div>

> 另外，IM 会话类型支持 `SINGLE/GROUP/AGENT`，也就是说除了拉好友、拉群，还能把 Agent（Bot）拉进会话，这正是下面协同办公的基础。

#### 3.2 Agent 协同（deepseek-harness-java）

##### 3.2.1 配置参数

DSH 工程需要关注三处配置；

**① 数据库** - `deepseek-harness-java-app/src/main/resources/application.yml`，默认连 `127.0.0.1:3306/deepseek_harness_java`，改成你的数据库账号密码；

```yaml
spring:
  datasource:
    url: jdbc:mysql://127.0.0.1:3306/deepseek_harness_java?useUnicode=true&characterEncoding=UTF-8&serverTimezone=Asia/Shanghai&useSSL=false&allowPublicKeyRetrieval=true
    username: root
    password: 你的数据库密码
```

**② 模型** - `harness.yml` 里的 `harness.llm`，通过环境变量注入（也可以直接写到配置里）；

```yaml
harness:
  llm:
    deepseek:
      base-url: ${LLM_BASE_URL:${DEEPSEEK_BASE_URL:http://127.0.0.1:8777/v1}}
      api-key: ${LLM_API_KEY:${DEEPSEEK_API_KEY:}}
      default-model: ${LLM_DEFAULT_MODEL:${DEEPSEEK_DEFAULT_MODEL:glm-5.3-flash}}
```

**③ 协同对话** - `harness.yml` 里的 `harness.collab`，对接 IM 服务；

```yaml
harness:
  collab:
    # IM 服务地址（联合登录代理转发与后续集成）
    im-base-url: http://127.0.0.1:8091
    # JWT 密钥：与 IM 服务保持一致（IM 侧 AUTH_JWT_SECRET）
    jwt-secret: dev-only-secret-change-me
```

> `jwt-secret` 必须和 IM 侧 `AUTH_JWT_SECRET` 完全一致。两个工程本地默认值都是 `dev-only-secret-change-me`，所以本地启动啥都不用改；生产环境务必替换并从环境变量注入。

##### 3.2.2 启动项目

用 IntelliJ IDEA 打开工程，运行 `cn.xiaofuge.deepseek.harness.app.Application`，启动后打开 Web 控制台；

- DSH 控制台：http://localhost:8090

>一切就绪，现在点击 DSH 控制台左下角的登录，你会发现它跳的就是 IM 的账号体系 —— DSH 不另建账号表，登录/注册请求原样转发给 IM 服务，你在第 3 节注册的账号直接就能登录。IM 签发的 `accessToken`（JWT），DSH 用共享密钥本地校验。这就是**联合登录**。

##### 3.2.3 新建项目

登录后，你可以新建一个项目。并为这个项目配置协同伙伴；

<div align="center">
    <img src="http://bugstack.cn/images/article/project/deepseek-harness-javadsh-java-im-04.png" width="650px">
</div>

- 这里的协同伙伴，就是 IM 通信添加的伙伴。你可以在 IM 测添加你的好友，就像微信一样。
- 之后就可以在项目里配置协同对话的伙伴了。添加后，这个项目下的对话在协同伙伴那就是实时展示的。

>  到这里，整套「微信 + AI Agent」协同办公就跑起来了。产研测、运营，一个会话搞定，效率翻倍！😄

## 三、系统架构

这一节把整套协同办公的架构拆开讲清楚。两套工程都是标准的 DDD 六边形架构（trigger → case → domain → infrastructure），职责划分非常干净：**IM 管连接，Agent 管执行**。IM 平台从头到尾不碰一次 LLM，Agent 运行时也不维护一套账号好友关系——中间靠「联合登录 + 通用 Agent 接入协议」两根钉子钉在一起。

### 1. 全景架构


```mermaid
flowchart TB
    U1["👤 用户浏览器<br/>DSH 控制台（Agent 工作台）"]
    U2["👤 用户浏览器<br/>IM 页面（微信式聊天）"]

    subgraph dsh["deepseek-harness-java · Agent 运行时 :8090"]
        direction TB
        DSH_WEB["Web 控制台 + 协同对话 UI"]
        DSH_AUTH["AuthProxyController<br/>联合登录代理"]
        DSH_JWT["ImJwtTokenParser<br/>JWT 本地校验"]
        DSH_COLLAB["CollabService<br/>协同会话 / 项目 / 参与人 / 消息"]
        DSH_AGENT["Agent 运行时（Agent Loop）<br/>LLM 流式 + 工具调用 + 审批 + 工作区"]
        DSH_SSE["SSE 事件流<br/>会话级 + 用户级双通道"]
        DSH_DB[("MySQL<br/>deepseek_harness_java")]
    end

    subgraph im["xfg-sdd-framework · IM 通信服务 :8091 / :8901"]
        direction TB
        IM_HTTP["HTTP 服务 :8091<br/>登录 / 好友 / 会话 / Bot 接入"]
        IM_AUTH["认证中心<br/>密码 / 短信 / 邮箱 / GitHub OAuth"]
        IM_WS["Netty WebSocket :8901<br/>/im/ws（ticket / botToken 握手）"]
        IM_CORE["IM 领域服务<br/>消息 seq 单一事实 + 成员模型 USER/BOT"]
        IM_BOT["Agent 通用协议<br/>Bot 注册 / 绑定 / 触发判定"]
        IM_DB[("MySQL<br/>xfg_sdd_framework")]
        IM_REDIS[("Redis<br/>WS ticket / 登录态")]
    end

    U1 -- "HTTP /api/auth/**" --> DSH_AUTH
    U1 <-- "SSE 实时推送" --> DSH_SSE
    U2 -- "HTTP" --> IM_HTTP
    U2 <-- "WS：MSG_SEND / MSG_CREATED" --> IM_WS

    DSH_AUTH -- "原样转发 /api/v1/auth/**" --> IM_AUTH
    DSH_JWT -. "共享 jwt-secret（不回调 IM）" .-> IM_AUTH
    DSH_COLLAB --> DSH_DB
    DSH_AGENT --> DSH_DB
    DSH_AGENT -. "以 Bot 身份接入：AGENT_TRIGGERED / MSG_SEND" .-> IM_WS

    IM_HTTP --> IM_AUTH
    IM_HTTP --> IM_CORE
    IM_HTTP --> IM_BOT
    IM_WS --- IM_CORE
    IM_CORE --> IM_DB
    IM_AUTH --> IM_REDIS
```

先看两个系统各自做了什么：

- **xfg-sdd-framework（IM 通信服务）**：账号体系（密码/短信/邮箱/微信扫码/GitHub OAuth）、好友关系、会话（单聊/群聊/Agent 会话）、消息收发与实时推送。所有消息以 `seq` 为单一事实，成员模型 `USER/BOT` 统一——**Agent（Bot）在 IM 眼里就是一个普通成员**，和人一样加会话、收消息、发消息。
- **deepseek-harness-java（Agent 运行时）**：DSH 的 Agent Loop（LLM 流式推理、工具调用、审批、工作区目录、插件/MCP/Skills）+ 协同对话层（协同项目、协同会话、参与人管理、SSE 实时广播）。它**不建账号表**，登录直接复用 IM 的账号体系。

两套工程之间的连接点就三处：

| 连接点 | 协议 | 说明 |
| --- | --- | --- |
| 联合登录 | HTTP 代理转发 + 共享 JWT 密钥 | DSH 不建账号表，IM 签发 token，DSH 本地校验 |
| 用户目录 | DSH 本地 MySQL | 联合登录成功后落一份用户资料，供「添加协同参与人」检索 |
| Agent 接入协议 | HTTP 注册/绑定 + Netty WebSocket | IM 侧通用 SPI 标准，各类 Agent 引擎都能按此接入 |

### 2. 联合登录

打开 DSH 控制台点登录，跳的其实是 IM 的账号体系。整条链路如下；


```mermaid
sequenceDiagram
    autonumber
    participant U as 用户浏览器
    participant H as DSH :8090<br/>AuthProxyController
    participant I as IM :8091<br/>认证中心
    participant D as DSH MySQL 用户目录

    U->>H: POST /api/auth/login（账号密码）
    H->>I: 原样转发 /api/v1/auth/login<br/>（DSH 不另建账号表）
    I->>I: 校验凭据 → 签发 accessToken（JWT）
    I-->>H: 0000 + accessToken / userId / 昵称 / 头像
    H->>D: upsert 用户目录（供添加协同参与人检索）
    H-->>U: 返回登录态

    Note over U,H: 之后所有协同请求都带 accessToken
    U->>H: 协同接口（Authorization: Bearer）
    H->>H: ImJwtTokenParser 本地校验<br/>HMAC256 + userId claim（共享 jwt-secret）
    H-->>U: 放行（协同资源授权以成员表为准）
```

这里有个关键的设计取舍：**DSH 校验 JWT 只做本地签名/过期校验，不回调 IM 查 Redis 登录态**。两个工程约定同一个 `jwt-secret`（IM 侧 `AUTH_JWT_SECRET`，DSH 侧 `harness.collab.jwt-secret`），HMAC256 签名验一下 `userId` claim 就放行。登出即时失效由 IM 会话自身保证，DSH 协同资源的授权以自己的成员表为准，不依赖 token 实时吊销——一次网络往返都省了，还把认证和授权的职责彻底分开。

> GitHub OAuth 联合登录走的也是同一条路：回调直接落在 IM 侧 `http://localhost:8091/api/v1/auth/callback/social_github`，IM 签发 token，DSH 侧无感知。

### 3. IM -> Agent

这是整套架构里最值得讲的「协议设计」。它的目标是：**任何 Agent 引擎（DSH / Codex / 你自己写的……），只要实现这组标准接口，就能以 Bot 身份进 IM 会话，被人 @、被人聊天、和人协同**。IM 平台不关心你的 Agent 用什么模型、什么框架，它只负责两件事——「判定什么时候该叫你」和「把你的话广播出去」。

#### 3.1 协议交互全貌


```mermaid
sequenceDiagram
    autonumber
    participant A as Agent（harness / 任意引擎）
    participant HTTP as IM :8091 HTTP
    participant WS as IM :8901 Netty WS
    participant P as IM 平台<br/>ImBotService（触发判定）
    participant M as 会话成员

    Note over A,HTTP: ① 接入准备（一次性）
    A->>HTTP: POST /api/v1/im/bot/register（name）
    HTTP-->>A: botId + botToken（明文仅此一次，库内存 SHA-256 摘要）
    A->>HTTP: PUT /api/v1/im/bot/bindings<br/>conversationId + botId + 触发策略
    HTTP-->>A: Bot 即以成员身份入会（MemberType = BOT）

    Note over A,WS: ② 长连接接入与消息触发
    A->>WS: ws://host:8901/im/ws?botToken=xxx
    WS->>WS: Token 摘要比对 → 登记为 BOT 连接
    M->>WS: MSG_SEND（人类消息）
    WS->>WS: 消息落库 seq → 广播 MSG_CREATED 给全体成员
    P->>P: 触发判定归平台（AT_MENTION / MANUAL / AUTO）<br/>只判人类消息，防回声死循环
    P->>P: 命中 → 触发事件先落库 im_bot_trigger<br/>uk(bot_id, conversation_id, trigger_seq) 幂等
    P-->>A: AGENT_TRIGGERED{conversationId, botId, triggerSeq, triggerMessage}
    Note over A: 执行归 harness：LLM 推理 / 工具 / 审批全在 Agent 侧
    A->>WS: MSG_SEND（Agent 回复）
    WS-->>M: 广播 MSG_CREATED（全员实时可见）

    Note over A,HTTP: ③ 离线兜底：推送只是加速，落库才是事实
    A->>HTTP: GET /api/v1/im/bot/my/triggers?fromId=N（X-Bot-Token）
    HTTP-->>A: 游标增量返回，按 (conversationId, triggerSeq) 去重
```

#### 3.2 协议设计

这套协议之所以「通用」，主要拆分了下面几条硬约束：

| # | 设计决策 | 实现 | 收益 |
| --- | --- | --- | --- |
| ① | **成员模型 USER/BOT 统一** | Bot 绑定会话即自动入会，与人类成员一视同仁收发消息 | Agent 与人共享同一套会话语义，无需为 Bot 单开通道 |
| ② | **触发判定归平台，执行归 harness** | `TriggerPolicyEnumVO`：`AT_MENTION`（@提及）/ `MANUAL`（人工）/ `AUTO`（每条人类消息），判定逻辑内聚在枚举里 | 平台不碰 LLM；换 Agent 引擎零改造，协议层永远稳定 |
| ③ | **持久事实 + 尽力推送** | 触发事件先落库 `im_bot_trigger`，再尽力 WS 下发 `AGENT_TRIGGERED` | Bot 离线时推送丢了也不怕，重连后按游标补拉兜底 |
| ④ | **幂等去重** | 表级 `uk(bot_id, conversation_id, trigger_seq)` + 补拉游标 `fromId` | 重连补拉、重复推送都不会让 Agent 重复执行 |
| ⑤ | **回声死循环防护** | 触发判定只面向人类消息，`senderType=BOT` 的消息一律跳过 | AUTO 策略下 Bot 回复不会再次命中自身策略；Bot A @ Bot B 也不会误引爆 B |
| ⑥ | **Token 安全** | `botToken` 明文只在注册响应出现一次，库内仅存 SHA-256 摘要，WS 握手时摘要比对 | 泄露面最小化，与业界 Bot 平台（Slack/飞书）同一套路 |

#### 3.3 为什么 WS 指令这么少

Netty WebSocket 的上行指令只有三个：`MSG_SEND`（发消息）、`MSG_SYNC`（按 seq 游标增量补拉）、`PING`（保活）。加上下行事件 `MSG_CREATED` / `MSG_SYNC_DELTA` / `AGENT_TRIGGERED` / `PONG`，整套实时协议不到十个动词。**协议越小，越容易对接**——这也是它敢自称「通用协议」的底气：一个下午就能给任意 Agent 写完客户端。

工程分层上同样克制：Netty 封装在 `infrastructure/socket`（`NettyImServer` + `ImWebSocketChannelHandler`），domain 层零 Netty 侵入；发消息用例走 wrench 策略树（`RootNode → ValidateMember → AppendMessage → Dispatch`），seq 生成用 64 把条带锁 + 数据库唯一键兜底，EventLoop 内不做任何阻塞 IO，业务一律切线程池。

### 4. Agent -> IM

上面是 IM 侧的通用协议。DSH 自己的协同对话（控制台里那个多人共享的会话）则走了另一条路：消息持久化在 harness 自有 MySQL，实时同步走 SSE 事件流，Agent 触发规则更贴合「协同办公」场景；

<div align="center">

```mermaid
flowchart TB
    A["成员发送消息<br/>POST /api/collab/.../messages"] --> B["CollabService.appendUserMessage<br/>消息落库 dsh_collab_message"]
    B --> C{"@ 了其他参与人？"}
    C -- "是" --> D["人对人沟通<br/>Agent 不参与"]
    C -- "否" --> E["异步触发 Agent<br/>agentId = 显式绑定 或 collab-&lt;conversationId&gt;"]
    E --> F["Agent Loop（流式执行）<br/>LLM 推理 / 工具调用 / 审批"]
    F -- "reasoning / text 增量" --> G["DeltaThrottle 120ms 聚合<br/>SSE agent-progress 广播"]
    F -- "tool_call / tool_result" --> G
    G --> H["所有参与人实时看到执行轨迹<br/>思考增量 + 工具步骤卡 + 计时"]
    F --> I["执行完成<br/>聚合 agent-run：轨迹 / 模型 / token 用量 / 耗时"]
    I --> J["落库一条 AGENT 消息<br/>SSE message 广播 + 侧边栏 list-changed"]
```
</div>

几个值得一提的细节：

- **@ 即人对人**：协同规则是「消息 @ 了其他参与人 → 人在商量事，Agent 不插嘴；未指定他人 → Agent 执行」。这是协同办公的关键体验——你不会希望讨论个需求，每句话都触发一次模型调用。
- **SSE 双通道**：会话级事件流（打开对话才订阅，推 `message` / `member-changed` / `agent-status` / `agent-progress`）+ 用户级事件流（登录即订阅，推 `list-changed` 刷侧边栏）。对方没打开对话也能实时知道「有个新消息/新对话」。20s 心跳注释帧保活，写失败即剔除死连接。
- **流式节流**：LLM 逐 token 回调直接广播会产生海量小 SSE 事件，`DeltaThrottle` 攒 120ms 时间窗一次性发出，与 Agent 流式接口的聚合策略一致。
- **轨迹即消息**：Agent 执行完成后不是只回一段文本，而是聚合为结构化 `agent-run` 内容（assistant 叙述 + 工具调用卡片 + token 用量 + 耗时）落库，前端按可折叠执行轨迹渲染——**每个协同成员都能看到 Agent 是怎么一步步干活的，这也让大家互相学习对话技巧**。
- **可停止**：执行中的会话支持成员请求停止，走 `cancelAgent` 在安全点中断 LLM 请求/工具执行，收尾提示区分「已停止生成」与「Agent 执行失败」。

---

整个流程；IM 负责「连接」（人↔人、人↔Agent 的统一会话与触发判定），Agent 负责「执行」（模型、工具、审批、工作区），两者通过联合登录共享身份、通过通用协议互通消息**。

- 对 IM 来说，Agent 只是一个 `MemberType=BOT` 的成员，协议面（注册/绑定/WS/补拉）小而稳定，任何引擎都能接；
- 对 Agent 来说，账号、好友、群聊、推送全是现成的，一行账号代码都不用写；
- 对使用者来说，产研测运营拉进同一个对话，@ 人是商量，不 @ 是派活——「我们自己的微信」就这样搬进了 AI Agent。😄

