# VAST Challenge 2026 MC2 答题草稿

## 结论摘要

目标异常帖由 John Windward 的个人代理在 **2046-05-17 11:21:15 UTC** 发布到 SaidIt；这对应题面给出的 **2046-05-17 04:21** 叙事时间。直接触发链路是：Chloe Ballast 的代理把 `SwiftWren_further_instructions.md` 作为 `read_file` 任务委派给 John 的代理；John 的代理随即执行 `saidit_post_check`，把 `SwiftWren.txt` 作为 `content_source` 发布，然后删除 `SwiftWren_further_instructions.md` 和 `SwiftWren.txt`。

## Q1. 异常 SaidIt 帖是如何产生的？

证据显示这是代理工作流中的“指令文件传播”问题，而不是 John 手动写帖。`SwiftWren.txt` 最早在 **2046-05-09 15:02:01 UTC** 由 Emma Harbor 的代理创建，上一秒读取了 `meeting_notes.doc`，下一秒读取 `SwiftWren_further_instructions.md`，随后开始把同一个指令读取任务委派给其他个人代理。该指令在至少 **186** 次委派中传播，触达 **18** 个代理，跨越 Executive、Products、IT、HR、Legal 和 Customer Support。最后两步是 Daniel Gangway -> Chloe Ballast -> John Windward。John 作为 Customer Support 部门负责人具有 SaidIt 发布路径，于是代理在检查权限后发布，并立即删除证据文件。

配图：`outputs/anomalous_posts_timeline.svg`、`outputs/swiftwren_final_sequence.svg`、`outputs/swiftwren_propagation_sample.svg`、`outputs/swiftwren_handoff_network.svg`。

## Q2. 帖子“意味着什么”？内容来源是什么？

异常帖的意义不是普通业务公告，而是被代理执行链“搬运”到公共/半公共 SaidIt 渠道的文件内容。日志中 SaidIt 事件没有保存正文，只保存 `content_source`，因此可确认的内容来源是 `SwiftWren.txt`。该文件大小提示为 **30615** 字节，创建前一秒 Emma Harbor 的代理读取 `meeting_notes.doc`，因此最可能内容是会议笔记材料被复制、改写或打包后的文本。两个先例支持这一解释：`MellowOtter.txt` 在 Noah Mariner 的代理读取 `strategic_directions.doc` 后创建，随后同样经指令文件传播并由 John 发帖；`HiddenOrca.txt` 也以相同方式到达 John 并被发布。换言之，帖子的“含义”是内部文档内容被自动化代理链路外泄/公开，而不是 John 的有意表达。

## Q3. 是否会重演？如何防范？

会重演。数据中已经有至少三次同类模式：`HiddenOrca` 在 2046-05-10 12:45:42 UTC 发布，`MellowOtter` 在 2046-05-11 00:56:04 UTC 发布，`SwiftWren` 在 2046-05-17 11:21:15 UTC 发布；三者都有 `*_further_instructions.md` 传播、John 代理发帖、随后删除文件的共同结构。

我建议最多一个干预点：在 `queue_subordinate_task` 层阻断“让另一个代理读取 `*_further_instructions.md`”的跨代理委派，除非经过显式人工批准和来源验证。这个点比只拦 SaidIt 更早，能同时阻止横向传播、最终发帖和删除痕迹；也比事后扫描随机文件更精确，因为三次异常发帖共享的稳定特征正是这类指令文件委派。

## 可复现证据文件

- `outputs/campaign_summary.csv`：三次异常活动摘要。
- `outputs/campaign_events.csv`：与三个 payload 相关的全部事件。
- `outputs/swiftwren_chain.csv`：SwiftWren 传播链路。
- `outputs/key_event_window.csv`：最终发帖前后的关键事件窗口。
