# {{ .Title }}
{{ with .Description }}
> {{ . }}
{{ end }}
- URL: {{ .Permalink }}
- Language: {{ .Lang }}
- Site index: {{ "llms.txt" | absURL }}
{{ with .RawContent }}
{{ . | strings.TrimSpace }}
{{ end }}
{{- $pages := union .RegularPages .Sections }}
{{- if gt (len $pages) 0 }}
{{- range $pages }}
{{- $mdURL := .Permalink }}
{{- with .OutputFormats.Get "Markdown" }}{{- $mdURL = .Permalink }}{{- end }}
- [{{ .Title }}]({{ $mdURL }}){{ if not .Date.IsZero }} ({{ .Date.Format "2006-01-02" }}){{ end }}{{ with .Description }}: {{ . }}{{ end }}
{{- end }}
{{- end }}
