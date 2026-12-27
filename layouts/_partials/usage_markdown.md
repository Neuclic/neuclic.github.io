{{- if eq .Lang "zh" -}}
**统计口径**：单台 Mac 本地会话日志（2026-05-06 至 2026-12-27，共 91 个活跃日），由 T3 Code 统计；不包含 Windows 台式机及纯云端会话，仅为单机下限；总数包含缓存读取。

#### 按模型提供方分布（总 Token，含缓存读取）

| 提供方 | 总 Token（含缓存读取） | 占比 |
| --- | ---: | ---: |
| Codex (OpenAI) | 28,480,867,151 (~28.5B) | 55.6% |
| Antigravity (Gemini 系列模型) | 15,019,929,614 (~15.0B) | 29.3% |
| Claude | 7,163,745,464 (~7.2B) | 14.0% |
| Grok | 550,668,915 (~0.55B) | 1.1% |
| **合计** | **51,215,211,144 (~51.2B)** | **100.0%** |

#### 按 Token 类型拆解

| 类型 | Token 数量 | 占比 |
| --- | ---: | ---: |
| 缓存读取（Cached input / cache reads） | 49,325,515,653 (~49.3B) | 96.3% |
| 非缓存输入（Uncached input） | 1,627,844,659 (~1.63B) | 3.2% |
| 输出（Output，含约 68M / 67,618,402 推理 Token） | 172,454,871 (~172M) | 0.34% |
| 缓存写入（Cache creation） | 89,395,961 (~89M) | 0.17% |
{{- else -}}
**Scope**: Local session logs on one Mac (May 6 – Dec 27, 2026; 91 distinct active days), counted by T3 Code. Excludes Windows PC and cloud-only usage (treat as a single-machine lower bound). Totals include cache reads.

#### By Provider (Total Tokens, incl. Cache Reads)

| Provider | Total Tokens (incl. cache reads) | Share |
| --- | ---: | ---: |
| Codex (OpenAI) | 28,480,867,151 (~28.5B) | 55.6% |
| Antigravity (Gemini models) | 15,019,929,614 (~15.0B) | 29.3% |
| Claude | 7,163,745,464 (~7.2B) | 14.0% |
| Grok | 550,668,915 (~0.55B) | 1.1% |
| **Total** | **51,215,211,144 (~51.2B)** | **100.0%** |

#### Breakdown by Token Type

| Category | Tokens | Share |
| --- | ---: | ---: |
| Cached input (cache reads) | 49,325,515,653 (~49.3B) | 96.3% |
| Uncached input | 1,627,844,659 (~1.63B) | 3.2% |
| Output (incl. 67,618,402 / ~68M reasoning) | 172,454,871 (~172M) | 0.34% |
| Cache creation | 89,395,961 (~89M) | 0.17% |
{{- end -}}
