{{- if eq .Lang "zh" -}}
![Token 用量（2026 年 5–12 月）：Mac 与工作站合计 1245.4 亿 Token（含缓存），基于本地 Agent 记录实测](/token-usage.png)

下图汇总了 2026 年 5–12 月我的 Mac 与 Windows 工作站上基于本地 Agent 记录实测的 Token 用量：合计 **1245.4 亿 Token（含缓存读取）**，其中 Mac 982.8 亿（去重后的用量历史），工作站 262.6 亿（本地会话记录）；非缓存输入加输出为 **37.8 亿**。多轮工具调用的编程智能体循环会反复复用代码库上下文与对话前缀，因此缓存读取占比最高。统计不含纯云端会话。
{{- else -}}
![Token usage, May – Dec 2026: 124.54B tokens including cache across my Mac and workstation, measured from local agent records](/token-usage.png)

This illustration summarizes token usage measured from local agent records on my Mac and my Windows workstation, May – Dec 2026: **124.54B tokens including cache reads** (Mac 98.28B from deduplicated usage history, workstation 26.26B from local session stores), of which **3.78B** is uncached input plus output. Cache reads dominate because multi-turn agent loops repeatedly reuse the same repository and conversation prefix. Cloud-only sessions are excluded.
{{- end -}}
