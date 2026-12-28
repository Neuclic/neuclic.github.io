{{- if eq .Lang "zh" -}}
![Token 用量（2026 年 5 月 6 日–12 月 27 日）：Mac Magpie 历史快照、Windows 工作站与 Linux 工作环境合计 1,292.8 亿 Token，用开源 tokscale 渲染](/token-usage.png)

此图是 Token 用量贡献图，汇总了我的 Mac Magpie 历史快照、Windows 工作站与 Linux 工作环境的用量，覆盖 2026 年 5 月 6 日至 12 月 27 日：合计 **1,292.8 亿 Token**（其中非缓存 38.7 亿，含缓存读取），共 199 个活跃日，涉及 11 个客户端与 79 个模型。多轮工具调用的编程智能体循环会反复复用代码库上下文与对话前缀，因此缓存读取占比最高。
{{- else -}}
![Token usage, May 6 – Dec 27, 2026: 129.3B tokens across Mac Magpie historical snapshots, Windows workstation, and Linux workspace, rendered with open-source tokscale](/token-usage.png)

This chart combines token usage from my Mac Magpie historical snapshots, my Windows workstation, and my Linux workspace for May 6 – Dec 27, 2026: **129.3B tokens** in total (3.87B uncached), including cache reads, over 199 active days across 11 clients and 79 models. Cache reads dominate because multi-turn agent loops repeatedly reuse the same repository and conversation prefix. Hover any day to see its tokens, uncached share, estimated API cost, and top models.
{{- end -}}
