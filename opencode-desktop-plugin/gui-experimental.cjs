// Ono-Sendai for OpenCode Desktop (2.4.5 and later), as a plugin GUI.
// OpenCode Desktop lists the theme in Settings > Appearance > Theme. The app
// runs this file from the plugin's folder (see README.md); it shares only its
// own modules with it, so the theme is written out here and not read from disk.
// The theme is in the app's theme format, https://opencode.ai/desktop-theme.json.
"use strict"

const { Plugin, Style, Theme } = require("@opencode/plugin/gui")

const theme = {
  "$schema": "https://opencode.ai/desktop-theme.json",
  "name": "Ono-Sendai",
  "id": "ono-sendai",
  "light": {
    "palette": {
      "neutral": "#f9f3f0",
      "ink": "#1a0f0e",
      "primary": "#c2160d",
      "accent": "#c2160d",
      "success": "#4c7a33",
      "warning": "#a06f12",
      "error": "#c2160d",
      "info": "#1f7a74",
      "diffAdd": "#6b9a50",
      "diffDelete": "#d9483c"
    },
    "overrides": {
      "syntax-comment": "#7f6c67",
      "syntax-keyword": "#c2160d",
      "syntax-string": "#b5501c",
      "syntax-primitive": "#b03a68",
      "syntax-property": "#1f7a74",
      "syntax-type": "#8c6410",
      "syntax-constant": "#4d62a3",
      "syntax-variable": "#1a0f0e",
      "syntax-object": "#1a0f0e",
      "syntax-operator": "#8c6410",
      "markdown-heading": "#c2160d",
      "markdown-strong": "#0a0303",
      "markdown-code": "#b5501c",
      "markdown-emph": "#8c6410",
      "markdown-block-quote": "#5e4f4b",
      "markdown-list-item": "#c2160d",
      "markdown-list-enumeration": "#5e4f4b",
      "markdown-link-text": "#a90d06",
      "markdown-image-text": "#5e4f4b"
    },
    "v2Overrides": {
      "v2-text-text-code-accent": "#b5501c",
      "v2-state-bg-info": "var(--v2-pink-100)",
      "v2-state-fg-info": "var(--v2-pink-800)",
      "v2-state-border-info": "var(--v2-pink-300)",
      "v2-agent-build-border": "rgba(194, 22, 13, 0.20)",
      "v2-agent-build-background": "rgba(194, 22, 13, 0.05)",
      "v2-background-bg-icon-button-contrast": "#c2160d"
    }
  },
  "dark": {
    "palette": {
      "neutral": "#0a0707",
      "ink": "#e6d9d4",
      "primary": "#e8261b",
      "accent": "#e8261b",
      "success": "#8ab36f",
      "warning": "#e3b24f",
      "error": "#ff5a4c",
      "info": "#5fb0aa",
      "diffAdd": "#8ab36f",
      "diffDelete": "#ff5a4c"
    },
    "overrides": {
      "background-base": "#0a0707",
      "background-weak": "#160e0d",
      "background-strong": "#0a0707",
      "text-strong": "#f7eeea",
      "text-weak": "#b8a8a3",
      "text-interactive-base": "#ff5a4c",
      "text-diff-add-base": "#aed095",
      "text-diff-delete-base": "#ff5a4c",
      "surface-brand-base": "#e8261b",
      "surface-brand-hover": "#ff3b2f",
      "surface-interactive-weak": "#3b1411",
      "surface-interactive-weak-hover": "#4d1a15",
      "icon-interactive-base": "#e8261b",
      "icon-agent-build-base": "#ff5a4c",
      "icon-agent-ask-base": "#a2b2e0",
      "icon-agent-plan-base": "#5fb0aa",
      "icon-agent-docs-base": "#e3b24f",
      "icon-diff-add-base": "#8ab36f",
      "icon-diff-delete-base": "#ff5a4c",
      "icon-diff-modified-base": "#e3b24f",
      "syntax-comment": "#8f7d78",
      "syntax-keyword": "#ff5a4c",
      "syntax-string": "#f6925e",
      "syntax-primitive": "#e68bab",
      "syntax-property": "#5fb0aa",
      "syntax-type": "#f0cd82",
      "syntax-constant": "#a2b2e0",
      "syntax-variable": "#e6d9d4",
      "syntax-object": "#e6d9d4",
      "syntax-operator": "#e3b24f",
      "syntax-success": "#aed095",
      "syntax-warning": "#e3b24f",
      "syntax-critical": "#ff5a4c",
      "syntax-info": "#5fb0aa",
      "syntax-diff-add": "#aed095",
      "syntax-diff-delete": "#ff5a4c",
      "markdown-heading": "#e8261b",
      "markdown-strong": "#f7eeea",
      "markdown-link": "#ff5a4c",
      "markdown-link-text": "#ff5a4c",
      "markdown-code": "#f6925e",
      "markdown-emph": "#f0cd82",
      "markdown-block-quote": "#b8a8a3",
      "markdown-list-item": "#e8261b",
      "markdown-list-enumeration": "#b8a8a3",
      "markdown-image": "#ff5a4c",
      "markdown-image-text": "#b8a8a3"
    },
    "v2Overrides": {
      "v2-text-text-base": "#e6d9d4",
      "v2-text-text-accent": "#ff5a4c",
      "v2-text-text-accent-hover": "#ff7f73",
      "v2-text-text-code-accent": "#f6925e",
      "v2-text-text-code-path": "#f6925e",
      "v2-icon-icon-accent": "#ff5a4c",
      "v2-icon-icon-accent-hover": "#ff7f73",
      "v2-background-bg-accent": "#e8261b",
      "v2-border-border-focus": "#e8261b",
      "v2-state-fg-danger": "#ff5a4c",
      "v2-state-bg-info": "var(--v2-pink-1200)",
      "v2-state-fg-info": "#8fd0ca",
      "v2-state-border-info": "var(--v2-pink-900)",
      "v2-agent-plan-solid": "#8fd0ca",
      "v2-agent-plan-border": "rgba(95, 176, 170, 0.20)",
      "v2-agent-plan-background": "rgba(95, 176, 170, 0.05)",
      "v2-agent-build-solid": "#ff5a4c",
      "v2-agent-build-border": "rgba(232, 38, 27, 0.20)",
      "v2-agent-build-background": "rgba(232, 38, 27, 0.05)",
      "v2-agent-explore-solid": "#f0cd82",
      "v2-agent-explore-border": "rgba(227, 178, 79, 0.20)",
      "v2-agent-explore-background": "rgba(227, 178, 79, 0.05)",
      "v2-agent-review-solid": "#aed095",
      "v2-agent-writer-solid": "#e68bab",
      "v2-background-bg-icon-button-contrast": "#e8261b"
    }
  }
}

// Since 2.4.5 the app colours markdown headings and list bullets as plain text
// in every theme, with no token for them; this puts back the theme's red, only
// while Ono-Sendai is the chosen theme (the app sets data-theme to
// "<plugin>:<theme id>").
const style = `
html[data-theme$=":${theme.id}"] [data-component=markdown] :is(h1, h2, h3, h4, h5) {
  color: var(--markdown-heading);
}
html[data-theme$=":${theme.id}"] [data-component=markdown] ul > li::marker {
  color: var(--markdown-list-item);
}
`

module.exports = Plugin.define({
  setup(ctx) {
    ctx.add(Theme, theme)
    ctx.add(Style, style)
  },
})
