---
title: Multi iFrame
description: A tabbed iFrame widget that can switch between multiple pages
---

A single iFrame widget with a row of tab buttons above it. Clicking a tab swaps the iFrame's `src` to that tab's URL, so you can flip between several pages without leaving the homepage dashboard or opening new browser tabs.

See the [iFrame widget](iframe.md) and the [MDN docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) for more details about the underlying iframe options, which behave the same way here.

!!! warning

    As with the regular iFrame widget, requests made via multiIframe are **not proxied** — they are made directly from the browser to each tab's `src`.

## Basic Example

```yaml
widget:
  type: multiiframe
  tabs:
    - name: Dashboard
      src: https://grafana.example.com/d/mydashboard
    - name: Logs
      src: https://logs.example.com
```

## Full Example

```yaml
widget:
  type: multiiframe
  tabs:
    - name: Dashboard
      src: https://grafana.example.com/d/mydashboard
    - name: Logs
      src: https://logs.example.com
    - name: Status
      src: https://status.example.com
  defaultTab: 0 # optional, index of the tab shown initially, default 0
  classes: h-60 sm:h-60 md:h-60 lg:h-60 xl:h-60 2xl:h-72 # optional, use tailwind height classes, see https://tailwindcss.com/docs/height
  referrerPolicy: same-origin # optional, no default
  allowPolicy: autoplay; fullscreen; gamepad # optional, no default
  allowFullscreen: false # optional, default: true
  loadingStrategy: eager # optional, default: eager
  allowScrolling: no # optional, default: yes
  refreshInterval: 2000 # optional, no default. Reloads the currently active tab
```

Each entry in `tabs` requires `name` (used as the button label and iframe title) and `src` (the URL to load when that tab is selected). At least one tab with a `src` must be configured.
