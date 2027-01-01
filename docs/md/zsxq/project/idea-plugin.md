---
title: IDEA Plugin 插件开发
lock: no
---

# IDEA Plugin 插件开发

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)
<br/>星球：[https://t.zsxq.com/0eXUe12Vr](https://t.zsxq.com/0eXUe12Vr) - 课程入口

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

## 一、前言

`IDEA Plugin` 日常业务开发中几乎用不到，所以这方面的知识成体系的很少——*怎么开发*、*什么模式*、*哪种技术*、*如何发布*，这些内容几乎是空白，真需要的时候完全不知道如何上手。

所以小傅哥做了一套**成系列的《IDEA Plugin 开发手册》**：4 章 12 节，通过实践案例开发的方式，把 IDEA Plugin 的各项常用技术点逐个串起来。

<div align="center">
    <img src="https://bugstack.cn/images/article/knowledge/knowledge-220123-01.png?raw=true" width="650px">
</div>

- 基本知识点包括：`gradle 工程创建`、`插件发布`、`Swing UI`、`各类窗体`、`菜单配置`、`工程上下文对象`、`向导步骤`、`内容存放`、`配置加载`等；
- 案例驱动，学完就能自己完成一些场景的插件设计和开发。

## 二、案例：vo2dto

一个已经被下载 1000+ 的 IDEA 插件，帮助研发人员快速生成两个对象转换过程中大量的 `x.set(y.get)` 代码。

<div align="center">
    <img src="https://bugstack.cn/images/article/knowledge/knowledge-220123-02.png?raw=true" width="650px">
</div>

- 插件：[https://plugins.jetbrains.com/plugin/18262-vo2dto](https://plugins.jetbrains.com/plugin/18262-vo2dto)
- 源码：[https://github.com/fuzhengwei/vo2dto](https://github.com/fuzhengwei/vo2dto)
- 视频：[https://www.bilibili.com/video/BV13Y411h7fv](https://www.bilibili.com/video/BV13Y411h7fv)

## 三、我能学到什么

- 看得懂：用大量案例串联 IDEA Plugin 插件开发技能；
- 学得会：通过案例实践学习开发技巧；
- 搞得清：不只是实践，还结合真实场景；
- 弄得明：学完就可以自己完成插件设计与开发。

## 四、获取资料

- 课程入口：[https://t.zsxq.com/0eXUe12Vr](https://t.zsxq.com/0eXUe12Vr)
- PDF 下载：[https://t.zsxq.com/ufmQnA2](https://t.zsxq.com/ufmQnA2)（星球用户可直接免费下载）
- 内容包含：《IDEA Plugin 开发手册》PDF 完整版、完整版源码（12 个案例）、IDEA Plugin 专栏讨论群

> 适合：工作 1-3 年、有 IDEA Plugin 开发需求、想拓展业务以外开发技能、希望参与开源贡献的研发人员。
