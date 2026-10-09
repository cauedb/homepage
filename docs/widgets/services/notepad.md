---
title: Notepad
description: A plain, selectable multi-line text widget
---

A simple widget for showing a block of static, multi-line text that you can select and copy — handy for pinning notes, snippets, connection strings, or anything else you'd otherwise paste into a text editor.

Unlike a bare service entry (name/description only, with no `href`), this widget's text is not wrapped in the `select-none` title styling homepage uses elsewhere, so the text can be selected and copied normally.

## Basic Example

```yaml
widget:
  type: notepad
  text: |
    root password: hunter2
    backup server: 10.0.0.5
```

## Full Example

```yaml
widget:
  type: notepad
  text: |
    Multi-line notes go here.
    Every line is preserved exactly as written.
  wrap: false # optional, default true. Set to false to keep long lines on one line (horizontal scroll) instead of wrapping
  classes: h-32 sm:h-32 md:h-32 lg:h-32 xl:h-32 2xl:h-40 # optional, use tailwind height classes, see https://tailwindcss.com/docs/height
```

`text` is rendered verbatim (no markdown/HTML processing) in a monospace, selectable block. Use the YAML block scalar (`|`) to preserve line breaks exactly as typed.
