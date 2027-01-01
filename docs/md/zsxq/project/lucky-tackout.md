---
title: 吉祥外卖系统 PLUS 版
lock: no
---

# 吉祥外卖系统 PLUS 版

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/g57ja](https://t.zsxq.com/g57ja)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

临近秋招，小傅哥在给很多伙伴做简历评审时发现：不少人的简历上都有一款**外卖系统**，但项目描述写得更像八股文，缺少核心流程描述——这样写简历，等同于没做项目。即使靠学历进了面试，也很容易在后续 2、3 轮被同届伙伴刷下去。

好的项目，除了要有**热点场景**，还要有非常细腻的核心流程，让面试官一看就有兴趣深挖。所以，小傅哥赶出了一套「**吉祥外卖**」，提供设计图稿、系统设计、课程资料、章节课程、简历模板和可运行工程代码，方便你结合已有的外卖项目基础扩展学习。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-01.png" width="850px"/>
</div>

## 一、运行效果

该项目是一个基于真实业务场景的**快餐外卖生态系统**，以互联网 ToC 核心业务流程为背景，采用分布式架构设计 + 领域驱动建模，涵盖**用户端、商家端、配送端、运营端**四大业务场景，构建完整的外卖生态闭环。

- **用户端**：登录进首页 → 选品 → 下单 → 结算 → 支付 → 我的订单；
- **配送端**：接单与配送流程；
- **商家端**：商品与订单管理；
- **运营端**：平台运营配置。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-02.png" width="650px"/>
</div>

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-03.png" width="650px"/>
</div>

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-12.png" width="850px"/>
</div>

> 用户端完整对接了后端接口；配送端、商家端、运营端的后端接口已提供，后续可自行对接。

从`登录`、`选品`、`下单`、`结算`到`支付`，完整流程都有后台接口调用和数据库表录入，可以完整理解外卖系统的全核心流程。

## 二、项目资料

### 1. 功能领域

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-06.png" width="850px"/>
</div>

功能领域涵盖用户端、商家端、配送端、平台运营，这些模块都使用核心服务层提供的能力。

### 2. 领域模型

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-07.png" width="850px"/>
</div>

基于功能场景进行领域建模，分为**用户领域、订单领域、商家领域、配送领域、支付领域、产品领域**——这些内容可以直接体现到简历上，让你有非常细腻的流程可以讲出来。

### 3. 库表设计

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-08.png" width="850px"/>
</div>

<div align="center">
	<img src="https://bugstack.cn/images/article/project/lucky-tackout/lucky-tackout-introduction-09.png" width="850px"/>
</div>

## 三、启动说明

- 环境：JDK 1.8、Maven 3.8.x、MySQL 8.x、SpringBoot 2.7.12
- 导入 `docs/dev-ops/mysql/sql/fast_food_delivery.sql` 库表脚本，修改工程 `yml` 数据源配置
- 启动项目后，进入 `nginx/html/h5-food-delivery` 打开页面即可

> 工程地址：[https://gitcode.net/KnowledgePlanet/lucky-tackout](https://gitcode.net/KnowledgePlanet/lucky-tackout)（加入星球后申请仓库获取）。本套项目主要用于**快速刷系统、补充简历**，暂未配套视频，后续会录制部分讲解视频；如需手把手教程类项目，可以做星球里其他实战项目。

## 四、适合谁学？

- 简历上有外卖 / 交易类项目，但讲不清核心流程、容易被面试官问穿的伙伴；
- 想快速补充一套完整分布式外卖场景项目经验的伙伴；
- 需要结合 [SDD Framework 大麦商城](https://bugstack.cn/md/zsxq/project/xfg-sdd-framework.html)、[大营销平台](https://bugstack.cn/md/zsxq/project/big-market.html) 等交易型项目一起使用的伙伴。
