---
title: 钓鱼佬 - 网页游戏项目
lock: no
---

# 钓鱼佬 - 网页游戏项目

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>项目：[https://t.zsxq.com/g57ja](https://t.zsxq.com/g57ja)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

大家好，我是技术UP主小傅哥。

哈哈哈，不是干项目，就是在干项目的路上。除了全程视频手把手带着做的项目，小傅哥也陆续更新了大厂 PRD 资料、市面热门的外卖项目。这次又带来一个轻量级的 **SpringBoot + Redis 网页游戏项目**：🎮 🐟 **钓鱼佬**。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-05.png" width="950px"/>
</div>

在互联网应用场景中，京东、淘宝、拼多多等经常会有游戏化玩法，如集卡、浇水、养动物——通过这些场景增强用户粘性、提高转化率。游戏化场景背后，还是一套套的营销玩法，最终把券、积分、物品发放给用户。

小傅哥的社群按照互联网公司级别的项目组来规划，为了让项目之间形成立体化分层关系和流程闭环，除了视频项目，又增加了 PRD 文档、吉祥外卖、以及这次这个娱乐项目。**你在这里，几乎等同于在一线互联网大厂做了一次实习。**

## 一、运行效果

项目是一个轻量的网页游戏应用，提供 **Java、Python 两个版本**，数据使用 **Redis** 存储。以娱乐化方式学习 Redis 相关技术，同时可以与星球的[大营销平台](https://bugstack.cn/md/zsxq/project/big-market.html)（积分、兑换、返利、抽奖）对接使用。

### 1. 登录

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-01.png" width="350px"/>
</div>

### 2. 画鱼

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-02.png" width="350px"/>
</div>

### 3. 鱼塘

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-03.png" width="950px"/>
</div>

- 鱼塘页面可以看到所有登录用户投放的鱼，还可以钓鱼🎣，甚至把别人的鱼钓进自己的鱼篓；
- 钓鱼需要消耗积分，签到可以获得积分；
- 页面里还有话术和救赎时间（上班摸鱼等于救赎自己！）；
- 后端只有一层架构，适合自己动手扩展功能，也可以结合 AI 工具辅助开发。

### 4. 居民

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-04.png" width="350px"/>
</div>

## 二、项目结构

- 代码地址：[https://gitcode.net/KnowledgePlanet/xfg-fish-pond](https://gitcode.net/KnowledgePlanet/xfg-fish-pond)（加入星球后申请仓库获取）
- 提供前端代码、SpringBoot 服务端代码，以及一个 Python 版本代码；
- 启动：在 `xfg-fish-pond-app` 的 `resources/application-dev.yml` 配置 Redis 链接信息，启动后打开页面即可；部署到云服务器可用 Docker 构建镜像。

<div align="center">
	<img src="https://bugstack.cn/images/article/project/xfg-fish-pond/xfg-fish-pond-introduction-06.png" width="350px"/>
</div>

## 三、能学到的 Redis 技术

整套项目的数据存储全部基于 Redis 实现，可以学到很多 Redis 应用技巧：

- 用户会话管理（Hash + Set，过期时间）；
- 积分系统与签到记录、积分变动流水；
- 鱼类数据管理（Hash 存属性、Set 维护列表）；
- 钓鱼系统、鱼篓管理（字符串拼接的轻量结构）；
- 投票 / 喜欢统计（计数器）；
- 系统监控与 Redis 健康检查。

> 还可以把本项目当作积木：对接大营销的积分、兑换、返利、抽奖，对接[小型支付商城](https://bugstack.cn/md/zsxq/project/s-pay-mall.html)做“买卖鱼”的交易，或者把 AI 场景接进来。
