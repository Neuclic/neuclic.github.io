# {{ .Title }}
{{ with .Description }}
> {{ . }}
{{ end }}
- Author: Mengran Hua (花梦燃 / Neuclic)
- URL: {{ .Permalink }}
{{- if not .Date.IsZero }}
- Date: {{ .Date.Format "2006-01-02" }}
{{- end }}
- Language: {{ .Lang }}
{{- if .IsTranslated }}
{{- range $t := .Translations }}
{{- with $t.OutputFormats.Get "Markdown" }}
- Translation ({{ $t.Lang }}): {{ .Permalink }}
{{- end }}
{{- end }}
{{- end }}
- Site index: {{ "llms.txt" | absURL }}

{{ $usageMd := partial "usage_markdown.md" . -}}
{{ $body := .RawContent | replaceRE `\{\{<\s*(usage-chart|tokscale)\s*>\}\}` $usageMd -}}
{{ $body | strings.TrimSpace }}
