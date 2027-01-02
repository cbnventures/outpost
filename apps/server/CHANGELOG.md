# outpost-app-server

## 1.3.6 - 2027-01-02

### UPDATED
- Nova and Docusaurus preset to 0.71.2, Vite to 8.4.6, and refreshed Docker workspace manifests.

## 1.3.5 - 2027-01-01

### UPDATED
- Nova and Docusaurus preset to 0.71.1, regenerating the publish workflow and refreshing Docker workspace manifests.
- Documentation for Docker Hub installs and host networking.

## 1.3.4 - 2026-12-26

### UPDATED
- Nova and Docusaurus preset to 0.70.2, replacing the documentation site's website privacy page with dedicated Terms of Use and Privacy Policy addenda at /terms/ and /privacy/ with a redirect from /website-privacy/.

## 1.3.3 - 2026-12-25

### UPDATED
- Docker base images to Node.js 24.24.0 and Debian Trixie 2026-12-18.
- Nova and Docusaurus preset to 0.70.1, removing the hardcoded privacy policy date from the documentation site configuration.
- SQLite storage from Node's built-in node:sqlite module to better-sqlite3 13.2.0.

## 1.3.2 - 2026-12-22

### UPDATED
- Nova and Docusaurus preset to 0.70.0, adding Gemini agent conventions, test coverage checks, and a Website Privacy Addendum on the documentation site.

## 1.3.1 - 2026-12-17

### UPDATED
- Nova and Docusaurus preset to 0.66.0.

## 1.3.0 - 2026-12-16

### UPDATED
- Nova and Docusaurus preset to 0.65.0. The Docker image no longer ships test tooling such as `vitest` and `happy-dom`, and the documentation site shows a CookieGate privacy banner and a Your Privacy Choices button, loading analytics only after visitors allow them.

### FIXED
- Keep keyboard focus inside an open dialog, including the phone's More sheet and the access token and notification dialogs, so Tab and Shift+Tab no longer reach the page behind it. Confirmation dialogs focus the error when an action is refused, while Add registry and the Settings page focus the first invalid field when a save is refused. The import's Confirm it's you step now puts focus on Password, and selects it again after a wrong password or a passkey that wasn't used, without marking Password invalid for a passkey failure. Creating an access token moves focus to the Copy token button, each import step opens on Next or Import instead of Back, and while an import runs, the close button and Escape keep it going in the background. A refused import file says it isn't a valid Outpost export and names the first problem in plain words, such as a value over the 1 TiB limit, instead of the validator's raw output. After removing a registry sign-in, revoking an access token, or removing a notification destination, focus moves to its section heading, and closing a dialog whose opener button is disabled or gone falls back to the page heading. The Choose file button shows a focus ring and names its file input, and the phone's account button and each toast's close button now have names screen readers read out.

### ADDED
- Show database protection and backup volumes on the Containers page and in the update confirmation, and add a Volume backup limit setting of up to 1 TiB. Choose a container's backup volumes on the Containers page with Backup volumes, alongside the `io.cbnventures.outpost.backup-volumes` label: each mount is a checkbox, label paths are locked, and mounts that can't be backed up, such as host folders, say why, on the row too. The choice is kept by container name, included in exports, and replaced by an import. A chosen path the container no longer mounts stays listed so it can be cleared, and a label path the container doesn't mount is listed as one that can't be backed up. While a chosen path can't be backed up, the update confirmation lists only the volumes Outpost can copy, says in one sentence what to fix, and keeps Update off. Update all doesn't count those containers, and its confirmation names each one it will skip.

## 1.2.6 - 2026-12-12

### UPDATED
- Docker startup healthcheck budget extended to 15 minutes (`--start-period=810s`, `--timeout=10s`, and curl `--max-time 9`).
- Default container health timeout (`healthTimeoutSeconds`) raised from 120 seconds to 900 seconds (15 minutes) across server configuration and documentation.
- Nova and Docusaurus preset to 0.62.2, refreshing Docker conventions and healthcheck settings.

### FIXED
- Graceful shutdown now closes open keep-alive HTTP connections with `closeAllConnections()` so container restarts exit promptly.
- HTTP server now binds and serves `/health` before connecting to Docker Engine, warming caches, and resuming pending work, preventing false startup healthcheck failures on slow hosts.

## 1.2.5 - 2026-12-12

### UPDATED
- Direct dependency `glob` (15.0.3) in the documentation workspace for security updates.
- Nova and Docusaurus preset to 0.62.1, refreshing documentation conventions.

## 1.2.4 - 2026-12-09

### UPDATED
- Nova 0.61.1, which points the support request form at the `SPONSOR_EXEMPT` file for heavy contributors and refreshes GitHub workflows, ignore rules, and repository conventions.

## 1.2.3 - 2026-11-27

### UPDATED
- The documentation site now loads Google Analytics, Microsoft Clarity and Meta Pixel directly instead of through Google Tag Manager and has its own fonts and colors, and the project uses Nova 0.54.0.

## 1.2.2 - 2026-11-21

### FIXED
- Self-updates on slow Docker hosts no longer report a failure while the swap is still finishing. The new Outpost waits for the helper instead of stopping it, so the previous container is removed as usual, and a leftover helper started again by hand leaves every container alone.

## 1.2.1 - 2026-11-21

### UPDATED
- Tests now report coverage through a `check:coverage` script, which fails when line, function, branch or statement coverage drops below the project minimum, and the README badges now include that coverage.
- Web dashboard and mock API code, which now follows the full lint rule set and reads the Discord webhook placeholder from a chat platform helper, with no change in behavior.
- Notification delivery code, which now uses one adapter per service with no change to saved destinations or the requests they send.
- Nova 0.49.0, which supplies the coverage thresholds behind `check:coverage` through its `VitestCoverage` toolkit and brings updated ESLint presets and stricter type checks to the workspace's tooling.
- README introduction, which now describes the project with its new long description.

## 1.2.0 - 2026-11-17

### UPDATED
- App state lives at /config, with the installation key in keys/ and the database in database/, all owned by PUID and PGID; an existing /data install moves over on its first start, and the container uses the shared health check, shutdown timing and plain log lines of the other Docker apps.

## 1.1.0 - 2026-11-17

### UPDATED
- Revoke and Remove buttons for API tokens, notification services, registries, and passkeys show a trash icon.
- The dashboard's phone layout has bottom tabs that match the sidebar, with Settings, Access tokens and Notifications under More, and Security sits in the account menu as Sign-in and security.
- Manual checks report available updates and hold previously rolled-back images without pulling or recreating containers, with separate dashboard and API actions to apply updates, result-accurate checked times, and full container ID tooltips.
- A new token shows in the token dialog itself, and disabled switches look disabled.
- The dashboard's icons and select arrows use the Lucide icon set.
- Scheduled runs in monitor-only mode only ask the registry for new images and no longer pull them.
- Toasts and page ends in the console stay clear of the save bar, copy rows show their label above the value, the sidebar fades where more items are below, and disabled switches keep the Off look, faded.

### FIXED
- The notification service "— Select one —" choice is selectable again, with its required error shown on submission.
- Self-updates no longer fail or freeze old image defaults after Docker's containerd image store removes the outgoing image record; the prior defaults are cached while user overrides are preserved.

### ADDED
- Debug logging under Diagnostics on the Settings page. While it's on, the container log names each check and update cycle with how long it took, each registry digest and token request with its answer and time, Docker calls that were slow or failed, each self-update step, and slow or canceled requests.
- Every console page has its own address, so Back, Forward, refresh and bookmarks open the same page, and signing in returns to the page you asked for.
- Export and Import under Settings > Backup cover runtime settings, registry sign-ins, notification destinations, and access-token hashes. Imports preview replacements, additions, and skipped duplicates, then apply every selected section in one transaction after a fresh account confirmation.
- An option to keep a failed replacement when updating one container turns off automatic rollback for that update, with its recovery details kept in History and long names and details wrapping cleanly on small screens.

### REMOVED
- The PORT variable; the console always listens on 22601 inside the container, and a different host port is set with the port mapping (`-p 8080:22601`).

## 1.0.4 - 2026-11-06

### FIXED
- Updates no longer roll back containers whose healthcheck first runs after the health timeout, such as one that checks every 15 minutes. Such a container is now kept once it stays running through the settle period, and the result says the healthcheck had not answered yet.

## 1.0.3 - 2026-11-05

### UPDATED
- The new notification dialog starts on "— Select one —", so a service is chosen on purpose and its fields appear once it is.
- Text boxes resize only vertically and never shrink below three lines.

### FIXED
- Update checks no longer roll the same container back on every run. A container that was already unhealthy now keeps its new image as long as it stays running, and an image that was rolled back is skipped until a newer one appears or that container is checked on its own.
- The API rate limit and the sign-in limit can no longer be reset by an IPv6 client switching addresses; IPv6 clients now count by their /56 network.
- Password managers no longer offer to fill or save the Outpost sign-in in notification and registry secret fields.

## 1.0.2 - 2026-11-03

### UPDATED
- The Compose file and Quick Start publish port 22601 on IPv6 as well as IPv4, and Outpost's network has IPv6 so the dashboard sees each IPv6 client's own address.

## 1.0.1 - 2026-11-03

### UPDATED
- Outpost uses port 22601 by default while preserving custom PORT values across startup and health checks.

## 1.0.0 - 2026-11-03

### ADDED
- The web dashboard for live overview, container, history, notification, settings, registry, token, and account-security management.
- Named, scoped access tokens with expiration, editing, revocation, and immediate live-stream enforcement.
- Configurable notifications for update results, monitor-only findings, failures, rollbacks, locked sign-ins, and secrets removed after encryption-key loss.
- Database-backed runtime settings, update history, accounts, sessions, encrypted secrets, backup continuity, and migration from the earlier account file.
- Database-backed private registry sign-ins with encrypted passwords or access tokens and recovery notices when an encryption key is lost.
- Scheduled and manual update checks with live progress, persisted reports, readable schedule summaries, HTTP API access, Watchtower-compatible routes, and Prometheus metrics.
- Self-updates that run after managed containers and use a short-lived helper to preserve data, roll back failed replacements, and avoid retrying a known-bad image.
- Safe handling for locally built images and Docker containerd image storage so registry checks do not replace host-built workloads.
- First-run account claiming with persistent sessions, sign-in rate limits, authenticator codes, recovery codes, and passkeys.
