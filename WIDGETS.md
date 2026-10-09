# Widget Index (offline reference)

A single-page, offline index of every widget available in this fork — no need to build/browse the [docs site](https://gethomepage.dev/widgets/) to look one up. Each row links to the full Markdown doc for that widget under [`docs/widgets/`](docs/widgets/), which is readable directly in this repo (GitHub, your editor, `cat`, etc.) and contains the full YAML config reference and examples.

This file is generated from the `title`/`description` frontmatter of every file in `docs/widgets/services/` and `docs/widgets/info/`, so it stays close to what actually ships. If you add or rename a widget doc, regenerate this table (see [Regenerating](#regenerating) below).

## Custom widgets added in this fork

These widget types were added on top of upstream `gethomepage/homepage` to support custom/self-hosted APIs, multi-page dashboards, and free-text notes. Config type to use in `services.yaml` is in **bold**.

| Widget | Type | What it does | Docs |
| --- | --- | --- | --- |
| **Custom API** | `customapi` | Fetch and display data from any self-hosted/third-party API, with field mapping, formatting and block/list/dynamic-list display modes. *(Already present upstream — not new to this fork, but listed here since it covers "widget customizável para buscar informações de qualquer API".)* | [docs/widgets/services/customapi.md](docs/widgets/services/customapi.md) |
| **API Button** | `apibutton` | A clickable widget that calls any API endpoint with any HTTP method (GET/POST/PUT/PATCH/DELETE), optional confirmation dialog, and shows the resulting HTTP status code (green success / red failure). | [docs/widgets/services/apibutton.md](docs/widgets/services/apibutton.md) |
| **Multi iFrame** | `multiiframe` | A single iframe with a row of tab buttons above it; clicking a tab swaps the iframe's `src`, so you can flip between several pages without leaving the dashboard. | [docs/widgets/services/multiiframe.md](docs/widgets/services/multiiframe.md) |
| **Notepad** | `notepad` | A plain, selectable block of static multi-line text — for notes, snippets, passwords, connection strings, etc. that you want to select and copy. | [docs/widgets/services/notepad.md](docs/widgets/services/notepad.md) |

## Service Widgets (163)

| Widget | Description | Docs |
| --- | --- | --- |
| Adguard Home | Adguard Home Widget Configuration | [docs/widgets/services/adguard-home.md](docs/widgets/services/adguard-home.md) |
| APC UPS Monitoring | Lightweight monitoring widget for APC UPSs using apcupsd daemon | [docs/widgets/services/apcups.md](docs/widgets/services/apcups.md) |
| API Button | A clickable widget that calls any API endpoint and shows the resulting HTTP status | [docs/widgets/services/apibutton.md](docs/widgets/services/apibutton.md) |
| Arcane | Arcane Widget Configuration | [docs/widgets/services/arcane.md](docs/widgets/services/arcane.md) |
| ArgoCD | ArgoCD Widget Configuration | [docs/widgets/services/argocd.md](docs/widgets/services/argocd.md) |
| Atsumeru | Atsumeru Widget Configuration | [docs/widgets/services/atsumeru.md](docs/widgets/services/atsumeru.md) |
| Audiobookshelf | Audiobookshelf Widget Configuration | [docs/widgets/services/audiobookshelf.md](docs/widgets/services/audiobookshelf.md) |
| Authentik | Authentik Widget Configuration | [docs/widgets/services/authentik.md](docs/widgets/services/authentik.md) |
| Autobrr | Autobrr Widget Configuration | [docs/widgets/services/autobrr.md](docs/widgets/services/autobrr.md) |
| Azure DevOps | Azure DevOps Widget Configuration | [docs/widgets/services/azuredevops.md](docs/widgets/services/azuredevops.md) |
| Backrest | Backrest Widget Configuration | [docs/widgets/services/backrest.md](docs/widgets/services/backrest.md) |
| Bazarr | Bazarr Widget Configuration | [docs/widgets/services/bazarr.md](docs/widgets/services/bazarr.md) |
| Beszel | Beszel Widget Configuration | [docs/widgets/services/beszel.md](docs/widgets/services/beszel.md) |
| Booklore | Booklore Widget Configuration | [docs/widgets/services/booklore.md](docs/widgets/services/booklore.md) |
| Caddy | Caddy Widget Configuration | [docs/widgets/services/caddy.md](docs/widgets/services/caddy.md) |
| Calendar | Calendar widget | [docs/widgets/services/calendar.md](docs/widgets/services/calendar.md) |
| Calibre-web | Calibre-web Widget Configuration | [docs/widgets/services/calibre-web.md](docs/widgets/services/calibre-web.md) |
| Changedetection.io | Changedetection.io Widget Configuration | [docs/widgets/services/changedetectionio.md](docs/widgets/services/changedetectionio.md) |
| Channels DVR Server | Channels DVR Server Widget Configuration | [docs/widgets/services/channelsdvrserver.md](docs/widgets/services/channelsdvrserver.md) |
| Checkmk | Checkmk Widget Configuration | [docs/widgets/services/checkmk.md](docs/widgets/services/checkmk.md) |
| Cloudflare Tunnels | Cloudflare Tunnels Widget Configuration | [docs/widgets/services/cloudflared.md](docs/widgets/services/cloudflared.md) |
| Coin Market Cap | Coin Market Cap Widget Configuration | [docs/widgets/services/coin-market-cap.md](docs/widgets/services/coin-market-cap.md) |
| Crowdsec | Crowdsec Widget Configuration | [docs/widgets/services/crowdsec.md](docs/widgets/services/crowdsec.md) |
| Custom API | Custom Widget Configuration from the API | [docs/widgets/services/customapi.md](docs/widgets/services/customapi.md) |
| Deluge | Deluge Widget Configuration | [docs/widgets/services/deluge.md](docs/widgets/services/deluge.md) |
| DeveLanCacheUI | DeveLanCacheUI Widget Configuration | [docs/widgets/services/develancacheui.md](docs/widgets/services/develancacheui.md) |
| Dispatcharr | Dispatcharr Widget Configuration | [docs/widgets/services/dispatcharr.md](docs/widgets/services/dispatcharr.md) |
| Dockhand | Dockhand Widget Configuration | [docs/widgets/services/dockhand.md](docs/widgets/services/dockhand.md) |
| Duplicati | Duplicati Widget Configuration | [docs/widgets/services/duplicati.md](docs/widgets/services/duplicati.md) |
| Emby | Emby Widget Configuration | [docs/widgets/services/emby.md](docs/widgets/services/emby.md) |
| ESPHome | ESPHome Widget Configuration | [docs/widgets/services/esphome.md](docs/widgets/services/esphome.md) |
| EVCC | EVCC Widget Configuration | [docs/widgets/services/evcc.md](docs/widgets/services/evcc.md) |
| Filebrowser | Filebrowser Widget Configuration | [docs/widgets/services/filebrowser.md](docs/widgets/services/filebrowser.md) |
| Fileflows | Fileflows Widget Configuration | [docs/widgets/services/fileflows.md](docs/widgets/services/fileflows.md) |
| Firefly III | Firefly III Widget Configuration | [docs/widgets/services/firefly.md](docs/widgets/services/firefly.md) |
| Flood | Flood Widget Configuration | [docs/widgets/services/flood.md](docs/widgets/services/flood.md) |
| FreshRSS | FreshRSS Widget Configuration | [docs/widgets/services/freshrss.md](docs/widgets/services/freshrss.md) |
| Frigate | Frigate Widget Configuration | [docs/widgets/services/frigate.md](docs/widgets/services/frigate.md) |
| FRITZ!Box | FRITZ!Box Widget Configuration | [docs/widgets/services/fritzbox.md](docs/widgets/services/fritzbox.md) |
| GameDig | GameDig Widget Configuration | [docs/widgets/services/gamedig.md](docs/widgets/services/gamedig.md) |
| Gatus | Gatus Widget Configuration | [docs/widgets/services/gatus.md](docs/widgets/services/gatus.md) |
| Ghostfolio | Ghostfolio Widget Configuration | [docs/widgets/services/ghostfolio.md](docs/widgets/services/ghostfolio.md) |
| Gitea | Gitea Widget Configuration | [docs/widgets/services/gitea.md](docs/widgets/services/gitea.md) |
| Gitlab | Gitlab Widget Configuration | [docs/widgets/services/gitlab.md](docs/widgets/services/gitlab.md) |
| Glances | Glances Widget Configuration | [docs/widgets/services/glances.md](docs/widgets/services/glances.md) |
| Gluetun | Gluetun Widget Configuration | [docs/widgets/services/gluetun.md](docs/widgets/services/gluetun.md) |
| Gotify | Gotify Widget Configuration | [docs/widgets/services/gotify.md](docs/widgets/services/gotify.md) |
| Grafana | Grafana Widget Configuration | [docs/widgets/services/grafana.md](docs/widgets/services/grafana.md) |
| HDHomerun | HDHomerun Widget Configuration | [docs/widgets/services/hdhomerun.md](docs/widgets/services/hdhomerun.md) |
| Headscale | Headscale Widget Configuration | [docs/widgets/services/headscale.md](docs/widgets/services/headscale.md) |
| Health checks | Health checks Widget Configuration | [docs/widgets/services/healthchecks.md](docs/widgets/services/healthchecks.md) |
| Home Assistant | Home Assistant Widget Configuration | [docs/widgets/services/homeassistant.md](docs/widgets/services/homeassistant.md) |
| Homebox | Homebox Widget Configuration | [docs/widgets/services/homebox.md](docs/widgets/services/homebox.md) |
| Homebridge | Homebridge | [docs/widgets/services/homebridge.md](docs/widgets/services/homebridge.md) |
| iFrame | Add a custom iFrame Widget | [docs/widgets/services/iframe.md](docs/widgets/services/iframe.md) |
| Immich | Immich Widget Configuration | [docs/widgets/services/immich.md](docs/widgets/services/immich.md) |
| Jackett | Jackett Widget Configuration | [docs/widgets/services/jackett.md](docs/widgets/services/jackett.md) |
| JDownloader | JDownloader Widget Configuration | [docs/widgets/services/jdownloader.md](docs/widgets/services/jdownloader.md) |
| Jellyfin | Jellyfin Widget Configuration | [docs/widgets/services/jellyfin.md](docs/widgets/services/jellyfin.md) |
| Jellystat | Jellystat Widget Configuration | [docs/widgets/services/jellystat.md](docs/widgets/services/jellystat.md) |
| Karakeep | Karakeep Widget Configuration | [docs/widgets/services/karakeep.md](docs/widgets/services/karakeep.md) |
| Kavita | Kavita Widget Configuration | [docs/widgets/services/kavita.md](docs/widgets/services/kavita.md) |
| Komga | Komga Widget Configuration | [docs/widgets/services/komga.md](docs/widgets/services/komga.md) |
| Komodo | Komodo Widget Configuration | [docs/widgets/services/komodo.md](docs/widgets/services/komodo.md) |
| Kopia | Kopia Widget Configuration | [docs/widgets/services/kopia.md](docs/widgets/services/kopia.md) |
| Lidarr | Lidarr Widget Configuration | [docs/widgets/services/lidarr.md](docs/widgets/services/lidarr.md) |
| Linkwarden | Linkwarden Widget Configuration | [docs/widgets/services/linkwarden.md](docs/widgets/services/linkwarden.md) |
| LubeLogger | LubeLogger Widget Configuration | [docs/widgets/services/lubelogger.md](docs/widgets/services/lubelogger.md) |
| Mailcow | Mailcow Widget Configuration | [docs/widgets/services/mailcow.md](docs/widgets/services/mailcow.md) |
| Maintainerr | Maintainerr Widget Configuration | [docs/widgets/services/maintainerr.md](docs/widgets/services/maintainerr.md) |
| Mastodon | Mastodon Widget Configuration | [docs/widgets/services/mastodon.md](docs/widgets/services/mastodon.md) |
| Mealie | Mealie Widget Configuration | [docs/widgets/services/mealie.md](docs/widgets/services/mealie.md) |
| Medusa | Medusa Widget Configuration | [docs/widgets/services/medusa.md](docs/widgets/services/medusa.md) |
| Mikrotik | Mikrotik Widget Configuration | [docs/widgets/services/mikrotik.md](docs/widgets/services/mikrotik.md) |
| Minecraft | Minecraft Widget Configuration | [docs/widgets/services/minecraft.md](docs/widgets/services/minecraft.md) |
| Miniflux | Miniflux Widget Configuration | [docs/widgets/services/miniflux.md](docs/widgets/services/miniflux.md) |
| MJPEG | MJPEG Stream Widget Configuration | [docs/widgets/services/mjpeg.md](docs/widgets/services/mjpeg.md) |
| Moonraker (Klipper) | Moonraker (Klipper) Widget Configuration | [docs/widgets/services/moonraker.md](docs/widgets/services/moonraker.md) |
| Multi iFrame | A tabbed iFrame widget that can switch between multiple pages | [docs/widgets/services/multiiframe.md](docs/widgets/services/multiiframe.md) |
| Mylar3 | Mylar3 Widget Configuration | [docs/widgets/services/mylar.md](docs/widgets/services/mylar.md) |
| MySpeed | MySpeed Widget Configuration | [docs/widgets/services/myspeed.md](docs/widgets/services/myspeed.md) |
| Navidrome | Navidrome Widget Configuration | [docs/widgets/services/navidrome.md](docs/widgets/services/navidrome.md) |
| NetAlertX | NetAlertX (formerly PiAlert) Widget Configuration | [docs/widgets/services/netalertx.md](docs/widgets/services/netalertx.md) |
| Netdata | Netdata Widget Configuration | [docs/widgets/services/netdata.md](docs/widgets/services/netdata.md) |
| Nextcloud | Nextcloud Widget Configuration | [docs/widgets/services/nextcloud.md](docs/widgets/services/nextcloud.md) |
| NextDNS | NextDNS Widget Configuration | [docs/widgets/services/nextdns.md](docs/widgets/services/nextdns.md) |
| Nginx Proxy Manager | Nginx Proxy Manager Widget Configuration | [docs/widgets/services/nginx-proxy-manager.md](docs/widgets/services/nginx-proxy-manager.md) |
| Notepad | A plain, selectable multi-line text widget | [docs/widgets/services/notepad.md](docs/widgets/services/notepad.md) |
| ntfy | ntfy Widget Configuration | [docs/widgets/services/ntfy.md](docs/widgets/services/ntfy.md) |
| NZBget | NZBget Widget Configuration | [docs/widgets/services/nzbget.md](docs/widgets/services/nzbget.md) |
| OctoPrint | OctoPrintWidget Configuration | [docs/widgets/services/octoprint.md](docs/widgets/services/octoprint.md) |
| Omada | Omada Widget Configuration | [docs/widgets/services/omada.md](docs/widgets/services/omada.md) |
| Ombi | Ombi Widget Configuration | [docs/widgets/services/ombi.md](docs/widgets/services/ombi.md) |
| OpenDTU | OpenDTU Widget | [docs/widgets/services/opendtu.md](docs/widgets/services/opendtu.md) |
| OpenMediaVault | OpenMediaVault Widget Configuration | [docs/widgets/services/openmediavault.md](docs/widgets/services/openmediavault.md) |
| OpenWRT | OpenWRT widget configuration | [docs/widgets/services/openwrt.md](docs/widgets/services/openwrt.md) |
| OPNSense | OPNSense Widget Configuration | [docs/widgets/services/opnsense.md](docs/widgets/services/opnsense.md) |
| Pangolin | Pangolin Widget Configuration | [docs/widgets/services/pangolin.md](docs/widgets/services/pangolin.md) |
| Paperless-ngx | Paperless-ngx Widget Configuration | [docs/widgets/services/paperlessngx.md](docs/widgets/services/paperlessngx.md) |
| PeaNUT | PeaNUT Widget Configuration | [docs/widgets/services/peanut.md](docs/widgets/services/peanut.md) |
| pfSense | pfSense Widget Configuration | [docs/widgets/services/pfsense.md](docs/widgets/services/pfsense.md) |
| PhotoPrism | PhotoPrism Widget Configuration | [docs/widgets/services/photoprism.md](docs/widgets/services/photoprism.md) |
| PiHole | PiHole Widget Configuration | [docs/widgets/services/pihole.md](docs/widgets/services/pihole.md) |
| Plant-it | Plant-it Widget Configuration | [docs/widgets/services/plantit.md](docs/widgets/services/plantit.md) |
| Plex | Plex Widget Configuration | [docs/widgets/services/plex.md](docs/widgets/services/plex.md) |
| Portainer | Portainer Widget Configuration | [docs/widgets/services/portainer.md](docs/widgets/services/portainer.md) |
| Prometheus | Prometheus Widget Configuration | [docs/widgets/services/prometheus.md](docs/widgets/services/prometheus.md) |
| Prometheus Metric | Prometheus Metric Widget Configuration | [docs/widgets/services/prometheusmetric.md](docs/widgets/services/prometheusmetric.md) |
| Prowlarr | Prowlarr Widget Configuration | [docs/widgets/services/prowlarr.md](docs/widgets/services/prowlarr.md) |
| Proxmox | Proxmox Widget Configuration | [docs/widgets/services/proxmox.md](docs/widgets/services/proxmox.md) |
| Proxmox Backup Server | Proxmox Backup Server Widget Configuration | [docs/widgets/services/proxmoxbackupserver.md](docs/widgets/services/proxmoxbackupserver.md) |
| Pterodactyl | Pterodactyl Widget Configuration | [docs/widgets/services/pterodactyl.md](docs/widgets/services/pterodactyl.md) |
| Pulse | Pulse Widget Configuration | [docs/widgets/services/pulse.md](docs/widgets/services/pulse.md) |
| Pyload | Pyload Widget Configuration | [docs/widgets/services/pyload.md](docs/widgets/services/pyload.md) |
| qBittorrent | qBittorrent Widget Configuration | [docs/widgets/services/qbittorrent.md](docs/widgets/services/qbittorrent.md) |
| QNAP | QNAP Widget Configuration | [docs/widgets/services/qnap.md](docs/widgets/services/qnap.md) |
| Radarr | Radarr Widget Configuration | [docs/widgets/services/radarr.md](docs/widgets/services/radarr.md) |
| Readarr | Readarr Widget Configuration | [docs/widgets/services/readarr.md](docs/widgets/services/readarr.md) |
| Romm | Romm Widget Configuration | [docs/widgets/services/romm.md](docs/widgets/services/romm.md) |
| ruTorrent | ruTorrent Widget Configuration | [docs/widgets/services/rutorrent.md](docs/widgets/services/rutorrent.md) |
| SABnzbd | SABnzbd Widget Configuration | [docs/widgets/services/sabnzbd.md](docs/widgets/services/sabnzbd.md) |
| Scrutiny | Scrutiny Widget Configuration | [docs/widgets/services/scrutiny.md](docs/widgets/services/scrutiny.md) |
| Seerr Widget | Seerr Widget Configuration | [docs/widgets/services/seerr.md](docs/widgets/services/seerr.md) |
| Slskd | Slskd Widget Configuration | [docs/widgets/services/slskd.md](docs/widgets/services/slskd.md) |
| Sonarr | Sonarr Widget Configuration | [docs/widgets/services/sonarr.md](docs/widgets/services/sonarr.md) |
| SparkyFitness | SparkyFitness Widget Configuration | [docs/widgets/services/sparkyfitness.md](docs/widgets/services/sparkyfitness.md) |
| Speedtest Tracker | Speedtest Tracker Widget Configuration | [docs/widgets/services/speedtest-tracker.md](docs/widgets/services/speedtest-tracker.md) |
| Spoolman | Spoolman Widget Configuration | [docs/widgets/services/spoolman.md](docs/widgets/services/spoolman.md) |
| Sportarr | Sportarr Widget Configuration | [docs/widgets/services/sportarr.md](docs/widgets/services/sportarr.md) |
| Stash | Stash Widget Configuration | [docs/widgets/services/stash.md](docs/widgets/services/stash.md) |
| Stocks | Stocks Service Widget Configuration | [docs/widgets/services/stocks.md](docs/widgets/services/stocks.md) |
| Suwayomi | Suwayomi Widget Configuration | [docs/widgets/services/suwayomi.md](docs/widgets/services/suwayomi.md) |
| SWAG Dashboard | SWAG Dashboard Widget Configuration | [docs/widgets/services/swagdashboard.md](docs/widgets/services/swagdashboard.md) |
| Syncthing | Syncthing Widget Configuration | [docs/widgets/services/syncthing.md](docs/widgets/services/syncthing.md) |
| Syncthing Relay Server | Syncthing Relay Server Widget Configuration | [docs/widgets/services/syncthing-relay-server.md](docs/widgets/services/syncthing-relay-server.md) |
| Synology Disk Station | Synology Disk Station Widget Configuration | [docs/widgets/services/diskstation.md](docs/widgets/services/diskstation.md) |
| Synology Download Station | Synology Download Station Widget Configuration | [docs/widgets/services/downloadstation.md](docs/widgets/services/downloadstation.md) |
| Tailscale | Tailscale Widget Configuration | [docs/widgets/services/tailscale.md](docs/widgets/services/tailscale.md) |
| Tandoor | Tandoor Widget Configuration | [docs/widgets/services/tandoor.md](docs/widgets/services/tandoor.md) |
| Tautulli (Plex) | Tautulli Widget Configuration | [docs/widgets/services/plex-tautulli.md](docs/widgets/services/plex-tautulli.md) |
| Tdarr | Tdarr Widget Configuration | [docs/widgets/services/tdarr.md](docs/widgets/services/tdarr.md) |
| Technitium DNS Server | Technitium DNS Server Widget Configuration | [docs/widgets/services/technitium.md](docs/widgets/services/technitium.md) |
| Tracearr | Tracearr Widget Configuration | [docs/widgets/services/tracearr.md](docs/widgets/services/tracearr.md) |
| Traefik | Traefik Widget Configuration | [docs/widgets/services/traefik.md](docs/widgets/services/traefik.md) |
| Transmission | Transmission Widget Configuration | [docs/widgets/services/transmission.md](docs/widgets/services/transmission.md) |
| Trilium | Trilium Widget Configuration | [docs/widgets/services/trilium.md](docs/widgets/services/trilium.md) |
| TrueNas | TrueNas Scale Widget Configuration | [docs/widgets/services/truenas.md](docs/widgets/services/truenas.md) |
| Tube Archivist | Tube Archivist Widget Configuration | [docs/widgets/services/tubearchivist.md](docs/widgets/services/tubearchivist.md) |
| Unifi Controller | Unifi Controller Widget Configuration | [docs/widgets/services/unifi-controller.md](docs/widgets/services/unifi-controller.md) |
| UniFi Drive | UniFi Drive Widget Configuration | [docs/widgets/services/unifi-drive.md](docs/widgets/services/unifi-drive.md) |
| Unmanic | Unmanic Widget Configuration | [docs/widgets/services/unmanic.md](docs/widgets/services/unmanic.md) |
| Unraid | Unraid Widget Configuration | [docs/widgets/services/unraid.md](docs/widgets/services/unraid.md) |
| Uptime Kuma | Uptime Kuma Widget Configuration | [docs/widgets/services/uptime-kuma.md](docs/widgets/services/uptime-kuma.md) |
| UptimeRobot | UptimeRobot Widget Configuration | [docs/widgets/services/uptimerobot.md](docs/widgets/services/uptimerobot.md) |
| UrBackup | UrBackup Widget Configuration | [docs/widgets/services/urbackup.md](docs/widgets/services/urbackup.md) |
| Vikunja | Vikunja Widget Configuration | [docs/widgets/services/vikunja.md](docs/widgets/services/vikunja.md) |
| Wallos | Wallos Widget Configuration | [docs/widgets/services/wallos.md](docs/widgets/services/wallos.md) |
| Watchtower | Watchtower Widget Configuration | [docs/widgets/services/watchtower.md](docs/widgets/services/watchtower.md) |
| Wg-Easy | Wg-Easy Widget Configuration | [docs/widgets/services/wgeasy.md](docs/widgets/services/wgeasy.md) |
| What's Up Docker | What's Up Docker Widget Configuration | [docs/widgets/services/whatsupdocker.md](docs/widgets/services/whatsupdocker.md) |
| Xteve | Xteve Widget Configuration | [docs/widgets/services/xteve.md](docs/widgets/services/xteve.md) |
| Your Spotify | Your Spotify Widget Configuration | [docs/widgets/services/yourspotify.md](docs/widgets/services/yourspotify.md) |
| Zabbix | Zabbix Widget Configuration | [docs/widgets/services/zabbix.md](docs/widgets/services/zabbix.md) |

## Info Widgets (12)

Info widgets go in `widgets.yaml` (header bar), not `services.yaml`.

| Widget | Description | Docs |
| --- | --- | --- |
| Date & Time | Date & Time Information Widget Configuration | [docs/widgets/info/datetime.md](docs/widgets/info/datetime.md) |
| Glances | Glances Information Widget Configuration | [docs/widgets/info/glances.md](docs/widgets/info/glances.md) |
| Greeting | Greeting Information Widget Configuration | [docs/widgets/info/greeting.md](docs/widgets/info/greeting.md) |
| Kubernetes | Kubernetes Information Widget Configuration | [docs/widgets/info/kubernetes.md](docs/widgets/info/kubernetes.md) |
| Logo | Logo Information Widget Configuration | [docs/widgets/info/logo.md](docs/widgets/info/logo.md) |
| Longhorn | Longhorn Storage Widget Configuration | [docs/widgets/info/longhorn.md](docs/widgets/info/longhorn.md) |
| Open-Meteo | Open-Meteo Information Widget Configuration | [docs/widgets/info/openmeteo.md](docs/widgets/info/openmeteo.md) |
| OpenWeatherMap | OpenWeatherMap Information Widget Configuration | [docs/widgets/info/openweathermap.md](docs/widgets/info/openweathermap.md) |
| Resources | Resources Information Widget Configuration | [docs/widgets/info/resources.md](docs/widgets/info/resources.md) |
| Search | Search Information Widget Configuration | [docs/widgets/info/search.md](docs/widgets/info/search.md) |
| Stocks | Stocks Information Widget Configuration | [docs/widgets/info/stocks.md](docs/widgets/info/stocks.md) |
| Unifi Controller | Unifi Controller Information Widget Configuration | [docs/widgets/info/unifi_controller.md](docs/widgets/info/unifi_controller.md) |

## Regenerating

This table is generated by reading the `title`/`description` frontmatter of every file in `docs/widgets/services/*.md` and `docs/widgets/info/*.md`. If widgets are added, removed or renamed, regenerate it with a short script that:

1. Globs `docs/widgets/services/*.md` and `docs/widgets/info/*.md` (skipping `index.md`).
2. Parses the `---title: ... description: ... ---` frontmatter of each file.
3. Sorts alphabetically by title and re-emits the tables above.
