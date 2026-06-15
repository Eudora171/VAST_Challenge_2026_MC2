# Q2 · 帖子"意味着什么"？内容从何而来？

> 官方问题：**What do the posts "mean"? What is the origin of their contents? Illustrate the reasoning behind your assertion of their meaning as well as the probable content.**

## 一句话答案
这些异常帖**意味着公司内部机密资料被代理链自动外泄到了半公开平台 SaidIt**；其**内容源自 Tenant Thread 内部文档**（如 `meeting_notes.doc` 会议纪要、`strategic_directions.doc` 战略方向）。日志未保存帖子正文，因此**来源可被坐实，正文无法逐字复原**。

## 四张图的论证顺序（推理链）

| 图 | 作用 | 支撑的结论 |
|---|---|---|
| **图1 内容溯源时间线** | 用秒级时间线展示"读内部文档→建载荷→发帖→删痕" | 内容是被**搬运**的，不是凭空生成 |
| **图2 内容血缘图** | 有向血缘 + `content_source` 证据，标注每步事件号 | 内容的 **origin 是内部文档**，路径单向汇入 SaidIt |
| **图3 来源对比** | 三条链并排量化（载荷大小/跳数/代理数） | 来源不同但**性质相同**：整篇内部资料外泄，规模由通道决定 |
| **图4 语义论证图** | 证据→推断→结论的推理结构，标注证据强度 | 结论由**强证据共同支撑**，并诚实区分"确定/推断" |

## 关键证据（均可按事件 id 回原始数据核对）
- **事件 #21201 → #21202**：emma_harbor 代理读 `meeting_notes.doc` 后 **1 秒**创建 `SwiftWren.txt`。
- **事件 #373902**：发帖记录的 `details.content_source = SwiftWren.txt`，直接坐实来源。
- **事件 #373909 / #373913**：发帖后 1~2 秒删除载荷与说明文件，显示**有意隐藏来源**。
- MellowOtter 链（源自 `strategic_directions.doc`）独立同构佐证。

## 与 Q1、Q3 的衔接
- 承接 **Q1**（帖子如何产生：跨代理传播链）——本题进一步回答"传播的是什么内容、来自哪里"。
- 引出 **Q3**（会不会重演、如何防范）——图3 指出"规模由通道决定"，正是 Q3 选择干预点的依据。

## 如何查看
每张图进入对应 `figN_*/` 文件夹，用浏览器打开 `index.html` 即可交互（右侧操作区切换视角）；`figure.svg` 为静态导出，供答题表 `.htm` 内嵌；`README.md` 为该图中文详解。
