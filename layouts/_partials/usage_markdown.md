{{- if eq .Lang "zh" -}}
![Token 用量（2026 年 5 月 6 日–12 月 27 日）：Mac 与工作站合计 623.4 亿 Token，由两台机器的 tokscale 导出合并，并用开源 tokscale 渲染](/token-usage.png)

下图是开源 tokscale 的官方 3D 贡献图，由我的 Mac 与 Windows 工作站两台机器的 tokscale 导出合并而成，覆盖 2026 年 5 月 6 日至 12 月 27 日：合计 **623.4 亿 Token**（Mac 366.3 亿，工作站 257.2 亿，含缓存读取），共 177 个活跃日。多轮工具调用的编程智能体循环会反复复用代码库上下文与对话前缀，因此缓存读取占比最高。统计不含纯云端会话。
{{- else -}}
![Token usage, May 6 – Dec 27, 2026: 62.34B tokens across my Mac and workstation, combined from tokscale exports and rendered with open-source tokscale](/token-usage.png)

This chart is the official 3D contribution graph from open-source tokscale, combining tokscale exports from my Mac and my Windows workstation for May 6 – Dec 27, 2026: **62.34B tokens** across the two machines (Mac 36.63B, workstation 25.72B), including cache reads, over 177 active days. Cache reads dominate because multi-turn agent loops repeatedly reuse the same repository and conversation prefix. Cloud-only sessions are excluded.
{{- end -}}
