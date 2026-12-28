# {{ .Title }}
{{ with .Params.subtitle }}
> {{ . }}
{{ end }}
{{- with .Params.locationLine }}
{{ . }}
{{ end }}
- URL: {{ .Permalink }}
- Language: {{ .Lang }}
- Site index: {{ "llms.txt" | absURL }}
- GitHub: https://github.com/Neuclic
- Notes (Personal LLM Wiki): https://neuclic.github.io/personal-llm-wiki/

{{ $usageMd := partial "usage_markdown.md" . -}}{{ .RawContent | replaceRE `\{\{<\s*(usage-chart|tokscale)\s*>\}\}` $usageMd | strings.TrimSpace }}

## {{ if eq .Lang "zh" }}近期文章{{ else }}Recent Writing{{ end }}

{{- $writing := where site.RegularPages "Section" "writing" }}
{{- range $writing }}
{{- $mdURL := .Permalink }}
{{- with .OutputFormats.Get "Markdown" }}{{- $mdURL = .Permalink }}{{- end }}
- [{{ .Title }}]({{ $mdURL }}) ({{ .Date.Format "2006-01-02" }}){{ with .Description }}: {{ . }}{{ end }}
{{- end }}
