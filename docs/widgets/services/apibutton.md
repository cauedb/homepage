---
title: API Button
description: A clickable widget that calls any API endpoint and shows the resulting HTTP status
---

A clickable widget for triggering a custom self-hosted or third party API call, e.g. restarting a service, kicking off a job, or hitting a webhook. On click, it calls the configured `url` (via the homepage proxy, so the target never sees your browser directly) using the configured `method`, and displays the resulting HTTP status code.

!!! warning

    Unlike most homepage widgets, this widget makes write/trigger calls rather than only reading data. Only point it at endpoints you trust and intend to trigger from your dashboard.

## Basic Example

```yaml
widget:
  type: apibutton
  url: http://custom.api.host.or.ip:port/path/to/action
  method: POST # optional, defaults to GET
  label: Restart Service # optional, defaults to a generic "Trigger" label
```

## Full Example

```yaml
widget:
  type: apibutton
  url: http://custom.api.host.or.ip:port/path/to/action
  method: POST # optional, e.g. GET, POST, PUT, PATCH, DELETE. Defaults to GET
  label: Restart Service # optional
  confirm: true # optional, ask for confirmation before calling. Defaults to false
  confirmText: Restart the service now? # optional, custom confirmation prompt
  resetAfter: 5000 # optional - in milliseconds, how long to show the result before resetting. Defaults to 5000
  username: username # auth - optional
  password: password # auth - optional
  headers: # optional
    X-API-Token: token
  requestBody: # optional, can be string or object
    action: restart
```

## Status Display

After the button is clicked, the widget shows:

- A pulsing "Calling..." state while the request is in flight.
- The HTTP status code returned by the target (in green for `2xx`/`3xx`, red for `4xx`/`5xx`).
- A generic failed state if the request could not be completed at all (e.g. DNS/connection failure).

The status resets back to idle after `resetAfter` milliseconds.

## Custom Headers and Request Body

`headers` and `requestBody` behave the same way as they do for the [Custom API](customapi.md) widget: `headers` is passed through as-is, and `requestBody` (string or object) is sent as the request body. Don't forget to set your `Content-Type` header if you're sending a body.
