# Version History

## Future Versions

- Features (suggestions welcome)

## Upcoming Changes

- Fix the containers table clipping its right-hand columns in narrow windows: the table now scrolls horizontally, and the actions menu and compose group headers stay in view while it scrolls #55
- Truncate long image names with a tooltip, and keep names, statuses and port mappings on one line #55
- Hide the ID column when the containers table is narrow #55
- Update dependencies and fix the npm and cargo audit advisories; Tauri goes from 2.11 to 2.13 #56
- Add a workflow that checks each pull request for a new entry in `CHANGES.md`

## Current Version

- 0.2.0 (2026-10-11): First public release

- Containers dashboard with compose project grouping, bulk actions and live status
- Container detail with streaming logs (search and timestamps), an interactive terminal, live CPU, memory and network charts, an inspect JSON tree and environment variables
- Images, volumes and networks: list, filter (dangling, orphan), inspect connected containers and bulk delete
- Cleanup: granular prune of containers, images, volumes, networks and build cache, with a disk usage breakdown
- Settings: Docker socket path, refresh intervals, dark, light or system theme, log buffer size and minimize to tray
- Packaged as AppImage, .deb and .rpm; the AppImage is signed and supports self-updates #28 #29
- Apply the saved Docker socket path at startup #29

## Past Versions

-
