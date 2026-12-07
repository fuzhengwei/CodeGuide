---
title: big mall - ai spec ddd framework
lock: no
---

# “新玩意”，大麦商城系统。—— 具备Pay支付能力！

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

AI 时代，`啊啊啊...`，`突突突`，一个想法上来，一把梭哈就出来一个软件。个人也从软件使用者，开始转变为生产资料拥有者了。但想赚钱，还是有一道道障碍；`怎么登录`、`怎么下单`、`怎么支付`、`怎么发货`，这些都是问题，而且还是 AI 都不好解决的问题。

<div align="center">
    <img src="https://bugstack.cn/images/article/about/about-230919-01.png" width="150px">
</div>

**不好解决的问题，我帮你解决！**

一套商城，都要做啥；要设计商品库（定义商品sku标准，方便二开，把各类服务抽象为商品）、要对接支付渠道（微信、支付宝、三方支付）、要结合微信、公众号、Github等做联合登录。还要搞营销优惠、搞商品发货（虚拟、实物）、搞逆向退单，结合着 AI 时代，在做智能客服，这里有太多的流程要处理，想一把梭哈，那 AI 整出的 Bug 压都压不住。

所以，小傅哥为你准备了一套 Big Mall - AI SDD Framework，大麦（电子书）商城系统（AI Spec）；

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-01.png" width="650px">
</div>

- 首先，小傅哥是基于 DDD 架构，按照整套商城场景所需的模块，设计核心领域服务。之后在通过 AI Spec 逐步完善代码模块。可以确保让你通过这套工程二开的项目，代码工程质量还可以保持在一个不错的水准上。
- 之后，本周小傅哥又对接了蓝兔支付（个人可用的三方支付）、加了 Github 联合登录，实现了邮箱📮+模板对接（用于虚拟商品发货）。
- 最后，你可以在申请相关资源（蓝兔支付、Github 应用对接、获取邮箱授权码。也可以让 AI 根据项目内容辅助打开浏览器帮你完成申请）后，就能拿到生产进行使用了。

接下来，小傅哥就来介绍下这套项目怎么玩起来。包括配置的说明，「大麦商城」管理端和客户端的使用。

> 其实大部分项目，最终都是带有交易类的。而这套 **Big Mall - AI SDD Framework** 就可以满足你各类场景二开，比如；商城、外卖、研学、虚拟商品售卖、个人IP课程等。以及去承接其他公司的此类项目需求，做二开都是非常方便的。

## 一、启动项目

Big Mall 是小傅哥专门为社群伙伴，提供的众多项目里的一个适合于二开赚钱（接私活/卖产品）的商城项目，也可以包装简历描述之前做此类场景项目。

### 1. 工程下载

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-03.png" width="350px">
</div>

地址：https://t.zsxq.com/ePPTj
说明：AI Spec + DDD，领域设计的非常清晰。这里 AI 是辅助，小傅哥做了大量的设计和实现，AI 的代码也做了大量调整。才有如此清晰的结构。

### 2. 环境配置

本地准备好 4 样就行：**JDK 17、Maven、MySQL 8、Redis**（RabbitMQ 可选，默认关闭不影响启动）。剩下的就是把配置填对、库建好、启动起来，跟着下面 5 步走即可。

#### 2.1 初始化数据库

工程自带开箱 SQL（建库 + 25 张表 + 初始数据一并完成），导入即可：

```sql
mysql -u root -p < docs/dev-ops/mysql/sql/xfg_sdd_framework.sql
```

也可以用 Navicat / Sequel Ace 等图形工具直接运行该文件。它会自动创建 `xfg_sdd_framework` 库（utf8mb4），并初始化管理后台账号：**admin / admin123**。

#### 2.2 认识配置文件（resources）

工程配置按「**场景骨架 + 环境值 + 私密凭据**」三层拆分，改动集中在两个文件，其余不用碰：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-config.png" width="600px">
</div>

- **application.yml**：入口文件。`spring.profiles.active` 决定用哪套环境（`dev` 本地联调 / `test` 对接真实渠道），想切换环境改这里或启动参数 `--spring.profiles.active=test`。
- **application-dev.yml / application-test.yml**：各环境的值都填在这里（数据库地址、Redis、支付/登录/邮件凭据占位键）。区别是 dev 默认 Mock 渠道、test 默认对接蓝兔支付。
- **local.yml**：私密凭据专用层（git 已忽略，不会提交）。复制 `local.yml.example` 改名为 `local.yml`，把邮箱授权码、GitHub Client Secret 这类敏感值放进去，优先级高于 profile 文件。

> 简单记：**普通配置改 `application-环境.yml`，敏感凭据放 `local.yml`，`config/` 下面的文件是骨架不用动。**

#### 2.3 申请资源，填入凭据

| 资源 | 用途 | 申请入口 |
|---|---|---|
| 蓝兔支付 | 个人可用的微信/支付宝收款 | https://www.ltzf.cn/?invite=sawsid |
| QQ 邮箱授权码 | 虚拟商品自动发邮件 | QQ 邮箱网页版 → 设置 → 账号 |
| GitHub OAuth App | GitHub 联合登录 | https://github.com/settings/developers |
| natapp 隧道 | 本地内网穿透，接收支付/登录回调 | https://natapp.cn/ |

##### 2.3.1 蓝兔支付（收款）

注册并完成实名认证后，在商户后台拿到三个值 → `商户号 mchId`、`应用 AppId`、`商户密钥 partnerKey`，填入 `application-test.yml` 的 `PAY_LTZF_MCH_ID / PAY_LTZF_APP_ID / PAY_LTZF_PARTNER_KEY`。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-ltzf.png" width="600px">
</div>

支付回调需要公网可达，把你 natapp 的域名（见 2.4）加入蓝兔后台「**回调白名单**」，再同步填写 `PAY_LTZF_NOTIFY_URL`。**注意**：本地不配回调也能跑通——收银台会每 5 秒主动查单驱动闭环，回调只是为了实时。

> 注意，之前已经申请了蓝兔支付的可以直接使用。如果没有申请过，个人可以申请虎皮椒支付「[https://www.xunhupay.com/268.html](https://www.xunhupay.com/268.html)」。虎皮椒申请的时候，需要有你域名和商城网站，部署一个这在提交。

##### 2.3.2 QQ 邮箱授权码（发虚拟商品）

QQ 邮箱网页版「设置 → 账号 → 开启 IMAP/SMTP 服务」生成**授权码**（不是 QQ 密码），复制 `local.yml.example` 为 `local.yml`，填入：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-05.png" width="550px">
</div>

```yaml
TRADE_MAIL_CLIENT: smtp
MAIL_USERNAME: 你的QQ邮箱
MAIL_PASSWORD: 授权码
MAIL_FROM: 你的QQ邮箱        # 必须与 MAIL_USERNAME 相同，服务商强制校验发件人
```

##### 2.3.3 GitHub OAuth App（联合登录）

在 https://github.com/settings/developers 创建 OAuth App —— Homepage URL 填商城地址（如 `http://localhost:8091`），**Authorization callback URL 必须精确为** `{你的域名}/api/v1/auth/callback/social_github`。之后 `GITHUB_CLIENT_ID` 填到 `application-test.yml`，`Client Secret` 属敏感凭据放 `local.yml`：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-04.png" width="550px">
</div>

```yaml
auth:
  github:
    provider: github        # 打开真实 GitHub 登录渠道
GITHUB_CLIENT_ID: 你的ClientID
GITHUB_CLIENT_SECRET: 你的Secret
```

#### 2.4 内网穿透（本地测试回调）

支付回调、GitHub 登录回调都要求公网可达，本地开发用 natapp 一条命令解决：

1. 登录 https://natapp.cn 注册并**购买一条隧道**（免费可用、付费更稳定），复制隧道的 `authtoken`；
2. 粘贴到 `docs/dev-ops/natapp/config.ini` 的 `authtoken=` 处；
3. 执行 `./natapp` 启动，控制台会给出一个公网域名（如 `http://xxx.natapp1.cc`）——它就是本地 8091 服务的公网地址。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-natapp.png" width="600px">
</div>

**免费隧道重启后域名会变**，域名一变记得同步三处：蓝兔回调白名单 + `PAY_LTZF_NOTIFY_URL`、GitHub 的 callback URL + `GITHUB_REDIRECT_URI`。付费隧道域名固定，一劳永逸。

### 3. 本地启动

IDEA 打开工程，直接运行主类 `cn.xiaofuge.Application`；或命令行：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-06.png" width="650px">
</div>

启动后两个入口：

- 商城（用户端）：http://localhost:8091
- 管理后台（运营端）：http://localhost:8091/web/vshop/admin/index.html （账号 admin / admin123）

> 先在管理后台「商品管理」上架一个电子书商品，再到商城走一遍领券 → 下单 → 支付，全链路就跑通了。

## 二、使用商城

### 1. 管理后台

管理后台是这套商城的「驾驶舱」；商品上下架、订单发货、售后退款、优惠活动，日常运营全在这里完成。启动项目后，浏览器访问 `http://localhost:8091/web/vshop/admin/index.html`，用初始账号 **admin / admin123** 登录：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-01-login.png" width="650px">
</div>

> 首次登录会自动弹出「修改密码」并给出安全提醒，建议第一时间改掉默认密码。

登录后左侧共 9 个模块，按照「**传文件 → 上商品 → 配优惠 → 跟订单 → 管售后**」的运营动线排列，挨个说明。

#### 1.1 经营概览

打开后台第一眼看到的就是大盘数据：今日实收/下单、累计 GMV、累计订单、注册用户、商品数六张统计卡，加上近 30 天经营趋势（GMV + 单量双轴）、订单状态分布环图、热销 SKU TOP 5。所有数字都是后端聚合的**已支付实付口径**，不掺水分；四张快捷卡片可以一键跳去上传文件、创建商品、查订单、做补单。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-02-dashboard.png" width="650px">
</div>

#### 1.2 文件资产库 —— 上传交付物

电子书商城的核心交付物就是文件。点击或拖拽上传 PDF / EPUB / ZIP（单文件 ≤ 50MB），系统自动生成 **fileNo**（F 号段）。这个编号是后面创建商品时绑定交付的凭据；文件停用后不可再被新建商品引用，已有商品不受影响。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-03-files.png" width="650px">
</div>

#### 1.3 商品管理 —— 建品上架

先到资产库传好文件，再点「创建商品」分三步走：① 商品信息 —— 选商品类型（电子书 / 实物商品 / 虚拟权益等，类型决定支付后的交付方式）、填名称介绍、设退款策略（支持退款 + N 天 + 自动/审批两种模式）；② SKU 定价 —— 每个 SKU 绑定交付文件（fileNo）、售价、库存；③ 确认发布，右侧面板会实时汇总将要提交的信息。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-05-product-create.png" width="650px">
</div>

列表页支持关键词搜索 + 时间范围快捷查询（今天 / 昨天 / 本周 / 本月），开关一键上架下架，「退款配置」可随时调整，点「详情」查看完整商品信息：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-04-product.png" width="650px">
</div>

#### 1.4 优惠券 —— 营销配置

创建优惠券是「所见即所得」的：左边填表单，右边**实时渲染券面预览**（金额、门槛、有效期、发放进度全部联动）；有效期提供 7 / 30 / 90 天 / 一年快捷档位；发放总量即库存上限。用户在商城领券，下单满足门槛自动抵扣核销。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-07-coupon-create.png" width="650px">
</div>

列表里每张券都能看到发放进度（已发/总量）、剩余张数和核销数，随时「编辑」调整（已发数量不可被总量低于），还能一键「停发 / 恢复发放」：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-06-coupon.png" width="650px">
</div>

#### 1.5 订单管理 —— 发货与跟踪

订单页签自带**数量徽章**（全部 / 待支付 / 已支付 / 已发货 / 已完成 / 已取消 / 已关闭 / 已退款），配合时间范围查询能快速圈出今天的单子。点击买家 ID 可直达这个买家的收货地址；「详情」展示支付渠道、实付金额、收件邮箱、商品清单和交付记录；「补发」用于邮件交付失败时人工重新触发发货。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-08-order.png" width="650px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-09-order-detail.png" width="650px">
</div>

#### 1.6 收货地址

全量买家地址分页管理（默认地址靠前），支持按用户 ID / 收件人 / 电话 / 邮箱模糊搜索。实物商品发货前在这里核对地址，订单管理里点买家也能直达。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-10-address.png" width="650px">
</div>

#### 1.7 售后退款

用户发起的退款单集中在这里：金额、原因、关联订单一目了然。退款策略是建品时定的 ——「自动退款」到点自动处理，「审批退款」则需要管理员在这里审批；渠道退款状态由支付回调推进终态，虚拟商品退款会自动消耗交付（电子书失效）。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-11-aftersale.png" width="650px">
</div>

#### 1.8 支付补单 —— 兜底闭环

回调不可达（比如本地没配内网穿透）或用户支付后回调丢失时，输入订单号点「主动查单补态」：系统向支付渠道核实已成交后自动驱动回调树闭环。配合收银台每 5 秒的主动查单，双重保障「**付了钱，一定发货**」。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-12-payment.png" width="650px">
</div>

#### 1.9 账号管理

运营账号的增删与密码管控。多人合伙运营时在这里新增账号；「密码安全」列会标出仍在使用默认密码的账号，提醒尽快修改。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-admin-13-admins.png" width="650px">
</div>

至此，从上传文件 → 创建商品 → 配置优惠 → 收单发货 → 售后兜底，管理后台的完整运营闭环就介绍完了。下一节我们换个视角，看看用户端商城是怎么逛的。

### 2. 商城服务

管理后台备好了货，这一节换到用户视角，把商城完整逛一遍：**注册登录 → 领券 → 挑商品下单 → 扫码支付 → 收货（邮件交付）→ 订单管理**。商城入口：`http://localhost:8091`。

#### 2.1 商城首页

打开商城就是首页：顶部搜索 + 分类导航（电子书 / 实物商品 / 虚拟权益 / 兑换码 / API 商品），右侧快捷入口直达我的订单、领券中心、收货地址和 AI 客服。所有商品都有「电子书·邮件秒发」这类交付标识和库存角标，点卡片进商品详情。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-10-home.png" width="650px">
</div>

#### 2.2 注册登录

右上角「登录 / 注册」进入登录页，支持两种方式：**GitHub 一键登录**（跳转 GitHub 授权页，首次登录自动创建账号，见环境配置 2.3.3）和**账号密码注册登录**：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-11-login.png" width="650px">
</div>

#### 2.3 领券中心

先领券，下单更划算。「可领取」页签列出当前在发放的优惠券，点「立即领取」券就进了自己账户，下单满足门槛自动抵扣：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-12-coupon.png" width="650px">
</div>

#### 2.4 挑商品，下单

商品详情页选好 SKU（如 PDF 版），点「立即购买」弹出**确认订单**：电子书类商品填收件邮箱（可从地址簿快速选择或新增地址，支付成功后交付邮件就发到这里）、可用优惠券自动列出点选抵扣、选择支付方式，底部实时合计应付金额，提交订单：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-07.png" width="650px">
</div>

> 实物商品这里会换成选择收货地址，发货后订单里可跟踪；下单数量超库存、优惠券不满足门槛都会被自动拦截。

#### 2.5 收银台支付

提交订单进入收银台：展示订单号、应付金额和渠道收款二维码，微信/支付宝「扫一扫」完成支付。支付有 **15 分钟倒计时**，超时订单自动关闭并回补库存；系统每 10 秒主动查询支付结果，若已付款未自动确认，点「我已支付 · 立即确认」手动触发——配合管理后台的支付补单，**付了钱一定发货**。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-08.png" width="650px">
</div>

支付成功即刻发货，绿色面板会提示交付邮件已发到你的邮箱：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-14-pay-success.png" width="650px">
</div>

#### 2.6 收货：交付邮件

虚拟商品支付成功**秒发邮件**，邮件里含商品下载链接（**7 天有效**）和订单号，点「下载商品文件」即取即用；若没收到，检查垃圾箱或到「我的订单」重新获取：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-09.png" width="650px">
</div>

#### 2.7 我的订单

「我的订单」按状态页签管理全部交易：待支付的可以去支付或取消，已发货 / 已完成的点「详情」查看订单进度条（下单 → 支付 → 交付 → 完成）、支付信息和**交付记录**，随时重新获取下载链接：

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-15-orders.png" width="650px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-16-order-detail.png" width="650px">
</div>

#### 2.8 AI 客服与售后

商城内置 AI 客服，登录后可查询订单进度、推荐商品、解答发货与退款问题（需要配置 LLM 服务）。对支持退款的商品，符合策略的订单可直接发起售后，退款流程见管理后台「售后退款」，由运营侧推进终态。

<div align="center">
    <img src="https://bugstack.cn/images/article/project/xfg-sdd-framework/big-mall-10.png" width="650px">
</div>

至此，从逛商城到收货的完整用户链路就通了：**领券 → 下单 → 支付 → 秒发邮件 → 订单随时找回**。整条链路自动化闭环，不需要人工值守，这正是这套商城「个人可用」的核心。

