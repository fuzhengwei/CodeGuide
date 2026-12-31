---
title: WaLi-Skydive
lock: need
---

# 开源 WaLi-Skydive，一句话操作电脑，让计算机操作速度跟上人类的迅捷思维！

作者：小傅哥
<br/>博客：[https://bugstack.cn](https://bugstack.cn)

> 沉淀、分享、成长，让自己和他人都能有所收获！😄

<iframe id="B-Video" src="//player.bilibili.com/player.html?isOutside=true&aid=117866737174358&bvid=BV1Xw2AzhEYD&cid=44872106475&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" width="100%" height="480"> </iframe>

大家好，我是技术UP主小傅哥。

这一年，年初干手机（`豆包手机`、`autoglm-phone`），年尾干电脑（ skydive 的 `Computer-Using Agent`），因为这2个东西是用户持有量最大，也是非常高频使用入口。走在技术一线的小傅哥，每次也都是深度参与的！

<div align="center">
    <img src="https://bugstack.cn/images/article/project/ai-rag-knowledge/ai-rag-knowledge-0-00.png" width="150px">
</div>

个人版的智能手机方案是，`autoglm-phone-9b` 以 ADB 形式 + 无障碍模式（也可以实现手机网关），实现智能控制手机。这个方案是实时录屏去一帧，在定位位点进行无障碍点击。整个操作需要实时传输图片解析，所以操作起来不算快。再加上各大应用厂商的限制，基本手机这块没打进去，只能作为特定场景的应用。比如企业的云上巡检（云测平台），已经个人手机开放开发者模式下的测试验证

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-01.png" width="750px">
</div>

就是这，会话显示的是手机端的实时截屏信息。我可以通过 web 页面，以 AI Agent 方式，控制我的远程手机设备。之后小傅哥拿它操作手机小红书，也拿它去刷汽水音乐🎵的广告，免费拿会员。

但这次更刺激的来了，OpenAI 的 Codex 产品，提供了一种新的玩法 Skydive！

Skydive 是一种全新的计算机交互界面，它能将你的话语化为行动。只需通过语音或文字描述需求，它就会即时采取行动，**其速度是 ChatGPT 现有计算机操作功能的** [**10 倍以上**⁠](https://openai.com/zh-Hans-CN/index/meet-skydive/#a-new-era-of-computing)。你可以通过 macOS 版 ChatGPT 桌面应用使用 Skydive。

经过我的一顿分析吧，Skydive 的实现，最核心的一个点是（提高操作准确度和速度的）；智能体通过 Mac OS AX 控件树，可以准确定位标准控件，完成电脑端操作（微信不让操作，一操作就掉线）。之后再结合全双工语音模型，就可以开发一款你自己的 Skydive 了。如下，是小傅哥做的初版，给你视频验证下；

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-02.png" width="750px">
</div>

这个全双工语音模型，小傅哥使用的是豆包的 Seeduplex，你也可以选择 GPT 的 GPT-Live 1.2，他们都是处理连说带解析，再操作的语音模型。所以你在视频里听到的会感觉就像使用豆包似的。

**wali-skydive**，这套项目的源码是开放的，接下来我会介绍下这套东西，之后把源码一并也提供给你。感谢🙏🏻，能留言、点赞、转发！让更多的开源技术，让有需要的伙伴一起学习到。

>如果你对 Skydive 还不了解，可以看下 openai 官网的资料，从最出处看看它。介绍：[https://openai.com/zh-Hans-CN/index/meet-skydive/](https://openai.com/zh-Hans-CN/index/meet-skydive/)

## 一、怎么使用？

整套东西的源码都开放在 GitHub 上：[https://github.com/fuzhengwei/wali-skydive](https://github.com/fuzhengwei/wali-skydive) —— 点个 Star 🌟，能让更多伙伴看到！

这是款 macOS 原生应用（Apple Silicon，macOS 15+），用 Rust 写的。但你不需要会 Rust，甚至不需要会编程，接下来的每一步，都可以让你的 AI 工具带着你完成。

### 1. 拉取代码

先 Clone 代码到本地：

```sh
git clone https://github.com/fuzhengwei/wali-skydive.git
cd wali-skydive
```

之后就是最有意思的一步：把项目目录丢给 AI 编程工具——WorkBuddy、Codex、WaLiCode 都可以，直接说一句"帮我把这个项目构建启动起来"。它自己会装 Rust 环境、跑 `./scripts/build.sh` 构建、处理首次构建需要联网下载的语音资源，最后把 `dist/WaLi-Skydive.app` 打开给你。整个过程你只负责点头确认 👌🏻

当然，你要是喜欢自己动手，也就三条命令：

```sh
# 构建（首次需联网下载 Vosk / SenseVoice 等语音资源，按 SHA-256 校验后缓存）
./scripts/build.sh

# 安装验证：只有输出 "Installed current build" 才表示新包已安装
codesign --verify --strict --deep dist/WaLi-Skydive.app

open dist/WaLi-Skydive.app
```

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-03.png" width="280px">
</div>
启动后，你会在电脑桌面看到这样一个图标的软件。在正式对话先，要点设置按钮完成配置操作。

> 等整个应用更加稳定以后，小傅哥在发布软件，可以直接下载安装使用。也欢迎小伙伴们 fork 到自己的仓库，做二开发布。

### 2. 应用授予

首次打开应用，先别急着配模型——展开悬浮岛 → 新对话 → 点「试试桌面操作」，点「发送」后观察浮层里"勾选 自动保存 → 点击 预览"依次完成并自动核对。这个练习只驱动应用内置控件，**不需要** API Key、也不需要任何系统权限，是给你预览工作方式用的安全演示。

之后到「设置」→「电脑权限」面板，按提示一键跳转系统设置，授予三项权限：**辅助功能**（读控件树、派发点击）、**麦克风**（语音对话）、**屏幕录制**（截屏 OCR 定位）。授权后应用就具备了操作你电脑的能力，这也是后面所有操作的基础。

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-04.png" width="650px">
</div>

可以一键授权，授权后会提示重启下应用。

### 3. 配置模型

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-05.png" width="750px">
</div>

进入到模型配置页面，要配置内容模型和语音对话模型。语言对话，除了豆包的模型，其实还有一套本地语音，但效果不走模型，质量不高。

#### 3.1 内容模型

「设置」→「内容模型」卡片，填的就是一个标准的 OpenAI 兼容接口，所以谁来干活你自己定：

| 方式 | 说明 |
|---|---|
| 官方 API | DeepSeek、智谱 GLM、OpenAI 任选，填 API Host + Key 即可 |
| 开源模型自部署 | GitHub 上放出权重的 DeepSeek、GLM、Qwen，用 vLLM / Ollama / LM Studio 起个本地网关，比如 `http://127.0.0.1:8777/v1` |
| 拉取模型 | 填好后点「拉取模型」可以直接搜索该接口下的模型列表 |

API Key 写入系统钥匙串，不落明文。配好可以点「测试模型连接」发一条 Hello! 验证链路（可能计费）。

#### 3.2 语言模型

接着配语音：「设置」→「语音对话」卡片选引擎。**本地听写**是默认引擎，免费，只要麦克风权限；想要我视频里那种"连说带解析再操作"的体验，就切到**豆包双工**（Seeduplex 全双工），需要在火山引擎语音控制台开个 API Key——新用户 100 万 token 免费，之后约 ¥0.5/分钟，够你玩很久了。

### 4. 开始对话

一切就绪。点开悬浮岛新对话，用语音或者打字描述需求都行。比如你可以这么说：

| 你说 | WaLi 做 |
|---|---|
| 「打开 excel 做个漂亮的图表」 | 新建带示例数据的工作簿与图表，写后读回核对再打开 |
| 「用 Excel 做折线图，周一 12，周二 18，周三 15」 | 按指定分类和数值生成折线图 |
| 「打开百度搜索 X，之后整理到桌面」 | 浏览器搜索 → 读取网页 → 生成桌面文件 |
| 「打开计算器计算 888*199+4」 | 调起计算器输入算式，并读回显示值核验 |
| 「只指给我看 预览按钮」 | 只标注不点击；随后说「你来点」即可接续执行 |
| 「停止任务」「别读了」 | 执行中途随时打断，始终即时生效 |

注意最后两条：执行过程你是全程可控的——任务在跑的时候可以直接打断，涉及删除、发送、覆盖这类高影响动作，会停下来等你确认，你动了鼠标键盘它也会立刻让位。

>微信这类强风控应用操作会受限（一操作就掉线），其余标准 macOS 应用和网页都可以正常驱动。跑的过程有任何问题，欢迎到仓库提 Issue：[https://github.com/fuzhengwei/wali-skydive/issues](https://github.com/fuzhengwei/wali-skydive/issues)

## 二、实现方案

先给一句话结论，整篇文章的细节都是围绕它展开的：

> **WaLi-Skydive = 自选 LLM 跑本地工具循环 + macOS 辅助功能（AX）控件树为主、截屏 OCR 为回退的感知双轨 + CGEvent 合成点击，每一步执行后读回核验；语音通道可选豆包 Seeduplex 全双工，理解到的诉求汇入同一个工具循环驱动电脑。**

看着挺唬人，其实拆开就三句话：**模型只出主意、本机负责干活、干完必须汇报**。下面一层层剥开看。

### 1. 全景地图

先上整体架构，从上往下看其实就三层：输入层、决策层、执行层，最后再有一条执行结果读回的闭环线：

```mermaid
flowchart TB
    subgraph IN["🎙️ 输入层 · 你说话，它听着"]
        direction LR
        V["豆包 Seeduplex 双工<br/>可选 · 可打断"]
        A["本地听写 + 朗读<br/>默认 · 免费"]
        T["💬 文字对话"]
    end

    E["🚪 统一任务入口<br/>豆包经 execute_desktop_task 委派原话"]

    subgraph BRAIN["🧠 决策层 · LLM 工具循环"]
        L["大模型<br/>DeepSeek / GLM / 开源权重自部署<br/>任意 OpenAI 兼容接口"]
        R["智能体循环 · 最多 40 步<br/>发工具调用 → 等真实回执 → 再决策"]
        L --> R
    end

    subgraph EXEC["🖥️ 执行层 · 本机电脑工具"]
        G["执行约束<br/>窗口绑定 / 审批闸门 / 动作代次"]
        AX["AX 控件树<br/>主路 · 零 token"]
        O["截屏 + Vision OCR<br/>SCStream · 回退"]
        C["CGEvent 合成键鼠"]
        G --> AX
        G --> O
        AX --> C
        O --> C
    end

    IN --> E
    E --> BRAIN
    R -->|"ui_click / ui_scroll / screen_read"| G
    C -->|"执行后读回核验"| R

    classDef input fill:#E8F1FD,stroke:#3B82F6,stroke-width:1.5px,color:#0F172A
    classDef entry fill:#FFF4DC,stroke:#E8A33D,stroke-width:1.5px,color:#0F172A
    classDef brain fill:#F1EAFD,stroke:#8B5CF6,stroke-width:1.5px,color:#0F172A
    classDef guard fill:#FDEAEA,stroke:#EF5350,stroke-width:1.5px,color:#0F172A
    classDef exec fill:#E7F6EC,stroke:#2FA36B,stroke-width:1.5px,color:#0F172A

    class V,A,T input
    class E entry
    class L,R brain
    class G guard
    class AX,O,C exec

    style IN fill:#F5F9FF,stroke:#BFDBFE
    style BRAIN fill:#FAF5FF,stroke:#DDD6FE
    style EXEC fill:#F3FBF6,stroke:#BBE7CC
```

这里面最反直觉、也最影响体验的设计是：**模型从头到尾碰不到你的鼠标和键盘**。它只能发出"点这里、填那个、读一下"这类结构化工具调用，真正动手的是本机的 Rust 执行层；每一步干完，把真实结果读回来喂给模型，它才决定下一步。所以哪怕模型抽风了，最多也是"点了个没用的地方"，不会失控。

### 2. 感知双轨

OpenAI 说 Skydive 比传统电脑操作快 10 倍，秘密就在感知方式上。大多数开源电脑智能体的做法是"截屏 → 把图发给模型 → 模型看图说坐标"，一张图几万 token，又慢又贵还容易点偏。WaLi（也就是 OpenAI Skydive） 的做法是**主路不走图**：

- **主路：AX 控件树**。macOS 给每个标准应用维护一棵无障碍控件树，按钮叫什么、能不能点、当前什么状态，直接读本地结构化数据——不传图、不走网络、零 token 消耗，定位是像素级精确的。这才是"快 10 倍"的根本来源。
- **回退：截屏 + OCR**。遇到自绘界面（网页 canvas、图片里的文字）AX 树上没有可读控件时，用 SCStream 截一帧，交给系统 Vision OCR 定位文字位置，把归一化框换算成全局坐标再操作。

两条路怎么选、点了之后怎么确认，就是下面这轮闭环：

```mermaid
sequenceDiagram
    participant U as 你
    participant L as LLM 工具循环
    participant M as 本机执行层
    participant S as macOS 系统

    U->>L: 「打开计算器算 888*199+4」
    L->>M: 工具调用：打开计算器
    M->>S: AX 定位计算器图标 → CGEvent 点击
    S-->>M: 控件状态回执（已打开 ✅）
    M-->>L: 真实结果回填
    L->>M: 输入算式 → 读回显示值
    M->>S: AX 读取显示屏上的数字
    M-->>L: 显示值 176,716（核验通过）
    L-->>U: 「结果是 176,716」
```

注意倒数第二行：**不是"我认为算完了"，而是把显示屏上的数字读回来对过才算完**。网页读文字优先走浏览器可访问文字（`screen_read`），读不到再回退 OCR；滚动、按键也一样，一次提交后立刻核验后置条件，没有进展就停，绝不同方向反复重试。

### 3. 安全闸门

工具循环给了模型执行力，那安全问题就得由本机兜底。这几条是写死在 Rust 里的硬约束，**不交给模型决定**：

| 闸门 | 规则 |
|---|---|
| 窗口绑定 | 操作前先绑定目标窗口，文档被关掉、同名窗口出现即拒发动作 |
| 审批闸门 | 删除、发送、覆盖这类高影响动作，停在"等待你处理"，你点头才继续 |
| 动作代次 | 你按了停止/接管后，迟到的旧结果一律作废；你动了鼠标键盘，它立刻让位 |
| 未知不重放 | 动作结果不明时先观察核实，绝不盲目重放一次写入 |

另外权限是"用到才申请"：普通聊天不触发系统授权弹窗，只有真的要操作桌面时才检查辅助功能、屏幕录制权限。

### 4. 双工语音（像豆包电话一样）

语音这块是两条独立通道，最后殊途同归到同一个工具循环：

- **本地听写（默认，免费）**：Vosk 实时上屏预览 + Apple / SenseVoice 整句重识别，本地转写完走普通对话入口，回复按句子流式朗读，只吃麦克风权限。
- **豆包双工（可选）**：火山引擎 Seeduplex 端到端语音模型，客户端用 Rust 手写 rustls + WebSocket 直连，20ms 一拍收发 16k 音频流——你说着话它就能听着并抢答，支持随时打断，体验就是"打电话"。它通过函数调用 `execute_desktop_task` 把你的**原话**委派给本机，本机核对函数参数和最终转写后才进工具循环；没有函数调用时，绝不会凭几个关键词就乱执行。

无唤醒词、随叫随到，「停止任务」「别读了」这类打断始终即时生效。

> 开源 wali-skydive 给大家提供一套可实操的设计：感知用系统 AX 和 Vision，执行用系统 CGEvent，决策用你自己的模型，语音你可以全本地。剩下的，就是你自己动手把它跑起来。

---

💐 **如果你感兴趣** AI Agent 智能体的开发，那么这里小傅哥还给你准备了一套 《ToyHarness》 工厂，全程从到0到1，LLM API 协议分析和设计对接，再处理领域层；工具、记忆、上下文压缩，压缩的实现，还引入了 JVM 的垃圾标记清除设计结构，通过责任链 + 工厂设计模式。这套东西，不少伙伴都说一下就学透了！

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/toyharness-02.png" width="750px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-07.png" width="750px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-08.png" width="750px">
</div>

<div align="center">
    <img src="https://bugstack.cn/images/article/ai/wali-skydive-06.png" width="750px">
</div>
