# PROJECT_RULES.md

<!--
PROJECT_RULES.md records the repository's current, enforceable operating contract. Describe what
exists and how contributors work with it today. Product aspirations, future capabilities, and
unresolved product decisions belong in VISION.md.

Keep the top-level sections below in this order. If an enforceable repository rule does not fit a
canonical section, add a descriptive third-level heading under "Additional Project Rules" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to the authoritative manifest or configuration instead.

Follow the "Vision and Project Rules" section of conventions/nova.md: describe the present only,
write no counts, do not restate rules owned by CLAUDE.md, AGENTS.md, or conventions/*.md, and
keep this guide comment under any section that has no content yet instead of writing filler.
-->

## Project Identity

### Name and Description

- **Project name:** Outpost
- **Description:** A modern Watchtower replacement that updates Docker containers and rolls back failed starts.
- **Primary languages:** TypeScript
- **Frameworks / runtimes:** Node.js (Express API, croner scheduler, `better-sqlite3`), React and Vite dashboard, s6-overlay on a Debian slim image (base images pinned in `packages/docker/manifest.json`), Docusaurus documentation

### Repository URL

- **URL:** https://github.com/cbnventures/outpost

## Repository Structure

### Repository Layout

```text
outpost/
├── .changelog/            — Pending Nova changelog entries
├── .github/               — Nova-generated workflows and issue templates
├── apps/
│   ├── docs/              — Docusaurus documentation site
│   └── server/            — Dashboard, HTTP API, and scheduler (the container's main process)
├── assets/                — Repository assets
├── packages/
│   ├── docker/            — s6-overlay image definition (manifest.json) and its Nova-generated files
│   ├── docker-engine/     — Typed Docker Engine API client over the unix socket
│   ├── registry/          — Image references, registry credentials, remote digests
│   └── updater/           — Selection, recreation, rollback, and the update cycle
├── scripts/               — Install-time scripts (link-nova)
├── tests/                 — Root tooling tests
├── Dockerfile             — Nova-generated image build (from packages/docker/manifest.json)
├── compose.yml            — Nova-generated example deployment (from packages/docker/manifest.json)
├── nova.config.json       — Nova project and workspace configuration
└── package.json           — Private monorepo coordinator
```

### Source Structure

Every TypeScript workspace uses the same layout:

```
<workspace>/src/
├── index.ts    — Entry point or barrel export
├── <module>.ts — Implementation
├── tests/      — Tests, in folders that mirror the source folders
└── types/      — Named types in folders that mirror the source folders; types/tests/ holds the test types
```

- `apps/server/src/` — Server entry, configuration, scheduler, history, and self-update hand-off.
  - `lib/` — SQLite state, authentication, passkeys, TOTP, backups, logging, and notification delivery.
  - `lib/notifiers/` — One adapter per third-party notification service.
  - `routes/` — Dashboard API, sign-in and security, tokens, registries, notifications, backups, and the Watchtower-style `/v1` API and `/metrics`.
  - `web/` — React dashboard; `web/styles/` holds its stylesheets.
- `apps/server/docker/` — Process start script run by the image's s6 service.
- `apps/docs/` — `docs/` (getting started, features, reference), `blog/`, `src/` (pages, tests, types), and `static/`.
- `packages/docker/` — `manifest.json` is edited by hand; `rootfs/` and `workspace-manifests/` are regenerated from it.

### Key Files

| File                                   | Purpose                                                 | When to modify                                              |
|----------------------------------------|---------------------------------------------------------|-------------------------------------------------------------|
| `packages/updater/src/run.ts`          | Update cycle and per-container decision                 | Changing how updates are detected or applied                |
| `packages/updater/src/plan.ts`         | Container recreation body                               | Changing what is carried over to the new container          |
| `packages/updater/src/recreate.ts`     | Swap and rollback                                       | Changing the recreate or health-wait sequence               |
| `packages/updater/src/backup.ts`       | Volume backup rules, sweep, and failed-update pruning   | Changing volume backup rules or copy retention              |
| `packages/updater/src/select.ts`       | Label rules and dependency order                        | Changing which containers are considered                    |
| `packages/registry/src/digest.ts`      | Registry digest lookup and auth                         | Supporting new registry auth flows                          |
| `packages/docker-engine/src/engine.ts` | Docker Engine API calls                                 | Adding Engine endpoints                                     |
| `apps/server/src/config.ts`            | Environment variables and default update behavior       | Adding or changing settings                                 |
| `apps/server/src/app.ts`               | HTTP app, limits, and route wiring                      | Adding middleware or route modules                          |
| `apps/server/src/routes/`              | API, sign-in, dashboard, and metrics                    | Adding or changing endpoints or metrics                     |
| `apps/server/src/lib/state.ts`         | SQLite account, sessions, tokens, settings, and secrets | Changing what the server stores                             |
| `apps/server/src/lib/notifiers/`       | Third-party notification adapters                       | Changing service delivery or validation                     |
| `apps/server/src/web/`                 | Dashboard (React + Vite)                                | Changing the dashboard UI                                   |
| `apps/server/src/self-update.ts`       | Self-update helper and hand-off                         | Changing how Outpost updates itself                         |
| `apps/server/docker/start-server.sh`   | Drops to PUID/PGID and joins the socket's group         | Changing how the server process starts                      |
| `packages/docker/manifest.json`        | s6 services, base images, and Compose settings          | Changing services, health, image, or the example deployment |

## Build and Tooling

### Prerequisites

| Tool    | Version source                       | Purpose                        |
|---------|--------------------------------------|--------------------------------|
| Node.js | Root `package.json` `engines`        | Runtime, build, and tests      |
| npm     | Root `package.json` `packageManager` | Package manager                |
| Docker  | Engine with Buildx                   | Building and running the image |

### Commands

| Command                                       | What it does                                                                                  |
|-----------------------------------------------|-----------------------------------------------------------------------------------------------|
| `npm run dev`                                 | Run workspace development processes (server with watch, Vite dashboard, docs)                 |
| `npm run prod`                                | Run the built server and serve the built docs                                                 |
| `npm run check`                               | Lint, type-check, and test every workspace; `outpost-tool-docker` runs `docker build --check` |
| `npm run build`                               | Build every workspace; `outpost-tool-docker` builds the image with Docker Compose             |
| `npm run deploy`                              | Run each workspace's `deploy` script                                                          |
| `npm run deploy:container`                    | Build and start the image with Docker Compose                                                 |
| `npm run clean`                               | Remove build output                                                                           |
| `npm run changelog`                           | Record or release Nova changelog entries                                                      |
| `npm run recipes`                             | Run the enabled Nova recipes                                                                  |
| `npm run mock --workspace outpost-app-server` | Run the dashboard against a mock API                                                          |
| `npm run i18n --workspace outpost-docs`       | Sync and check docs translations                                                              |

### Environment Variables

Update behavior (the schedule, label mode, monitor-only mode, cleanup, and replacement timing) and private registry sign-ins are saved in SQLite and changed on the dashboard's **Settings** page, not through environment variables. `apps/server/src/config.ts` holds the behavior defaults.

| Variable                                                          | Required | Sensitive | Purpose                                                                          |
|-------------------------------------------------------------------|----------|-----------|----------------------------------------------------------------------------------|
| `DOCKER_HOST`                                                     | No       | No        | Docker Engine socket or TCP address; defaults to the mounted unix socket         |
| `OUTPOST_DATA_DIRECTORY`                                          | No       | No        | Data directory for the database, keys, and history; defaults to `/config`        |
| `PUID` / `PGID`                                                   | No       | No        | User and group the server runs as in the image                                   |
| `TZ`                                                              | No       | No        | Time zone for the schedule; defaults to UTC in the image                         |
| `NOVA_DATABASE_DIRECTORY` / `NOVA_INSTALLATION_KEY_FILE`          | No       | No        | Database and installation-key paths; the image sets them from the data directory |
| `HOSTNAME`                                                        | No       | No        | Set by Docker; identifies Outpost's own container                                |
| `OUTPOST_SELF_UPDATE_CONTAINER` / `OUTPOST_SELF_UPDATE_REFERENCE` | No       | No        | Set by Outpost on its self-update helper container only                          |
| `OUTPOST_IMAGE`                                                   | No       | No        | Image used by `compose.yml`; defaults to `cbnventures/outpost:latest`            |
| `NODE_ENV` / `LOG_LEVEL` / `LOG_TIME`                             | No       | No        | Node.js mode and Nova log settings (see `.env.sample`)                           |

## Workspace Rules

### Workspace Inventory

Workspaces are declared in `nova.config.json` under `workspaces`.

| Workspace                       | Path                     | Role    | Policy    | Responsibility                                   |
|---------------------------------|--------------------------|---------|-----------|--------------------------------------------------|
| `outpost-project`               | `./`                     | project | freezable | Monorepo coordinator                             |
| `outpost-docs`                  | `apps/docs`              | docs    | freezable | Documentation site                               |
| `outpost-app-server`            | `apps/server`            | app     | trackable | Server, dashboard, and scheduler                 |
| `outpost-package-docker-engine` | `packages/docker-engine` | package | trackable | Docker Engine API client                         |
| `outpost-package-registry`      | `packages/registry`      | package | trackable | Registry references, credentials, and digests    |
| `outpost-package-updater`       | `packages/updater`       | package | trackable | Update cycle, recreation, and rollback           |
| `outpost-tool-docker`           | `packages/docker`        | tool    | freezable | Image definition, Docker check, and Docker build |

### Versioning and Release Model

Trackable workspaces share one version (`settings.lockStepVersioning`) and follow `settings.versionStrategy` in `nova.config.json`. Freezable workspaces are not versioned. Changelog sections follow `settings.changelog.workspaceOrder`.

### Manifest and Configuration Rules

- Change the image, s6 services, health check, base images, and the example Compose deployment in `packages/docker/manifest.json`, then regenerate with `nova recipe docker sync-image`.
- `packages/docker/generated-files.json` lists the files that recipe owns under `packages/docker/`.

### Naming Conventions

| Entity           | Convention                                                                                            | Example                         |
|------------------|-------------------------------------------------------------------------------------------------------|---------------------------------|
| Workspace names  | `outpost-<role>-<name>` for apps, packages, and tools; `outpost-project` and `outpost-docs` otherwise | `outpost-package-updater`       |
| Environment vars | `OUTPOST_` + UPPER_SNAKE                                                                              | `OUTPOST_DATA_DIRECTORY`        |
| Container labels | `io.cbnventures.outpost.<name>`                                                                       | `io.cbnventures.outpost.enable` |

### Do / Don't

**Do:**
- Keep Docker, registry, and update logic in their packages; `apps/server` wires them together and owns notifications, which share their design with the other Docker apps.
- Keep every third-party notification API behind its project-owned adapter in `apps/server/src/lib/notifiers/`.
- Inject I/O (engine, fetch, clock, sleep) into the updater so every decision is unit-testable without Docker.
- Roll back on any failure after the old container has been stopped, unless the update was explicitly run with rollback disabled.

**Don't:**
- Don't remove volumes when removing containers.
- Don't swap Outpost's own container from inside it; the self-update helper container does that.
- Don't let notification failures affect an update cycle.

## Architecture and Data

### Architecture

```
Cron schedule ──────────┐
POST /v1/update ────────┤
Dashboard check/update ─┴─> Scheduler (one cycle at a time)
                             |
                             v
                       runUpdateCycle
  list containers -> select (labels) -> sort (depends_on, then Outpost last)
       |
       v  for each container
  inspect -> pinned to a digest or ID?           -> skipped
          -> shares another container's network? -> skipped
          -> auto-remove or locally built?       -> skipped
          -> registry digest == running digest?  -> up-to-date
          -> image rolled back before?           -> held
          -> check cycle, or monitor-only?       -> available
          -> pull -> same image ID?              -> up-to-date
          -> recreate (check backup volumes, stop, snapshot backup volumes,
                       rename, create, connect, start, wait healthy)
                -> success: remove old (+ old image if cleanup) -> updated
                -> failure: copy failed volumes + full log to failed-updates/,
                   remove new, restore volumes exactly, restore old -> rolled-back
                -> failure, rollback disabled: keep both        -> kept-unhealthy
          -> Outpost itself (last): a helper container runs the same recreate,
             and the Outpost running afterwards records the result
       |
       v
  report -> notifications (the destinations on the Notifications page), /v1/status, /metrics
```

### Data Flow and Ownership

1. **Schedule or API** — The scheduler starts a cycle unless one is already running.
2. **Select** — Running containers are filtered by label mode and ordered by Compose dependencies.
3. **Check** — The registry digest (or a pull and image ID comparison) decides whether an update exists.
4. **Recreate** — The container is swapped with rollback on failure. Outpost's own container is checked last and swapped by a short-lived helper container, so the swap survives Outpost stopping.
5. **Report** — Results are stored for the API and metrics and sent to notification targets.

The data directory (`OUTPOST_DATA_DIRECTORY`) holds all persistent state: the SQLite database (account, sessions, tokens, settings, the Backup volumes setting by container name, notification targets, registry sign-ins, rejected images), the installation key, the update history (last 50 checks), the image-config cache, the self-update hand-off file, `volume-backups/` (volume snapshots staged during an update, removed afterwards or by the startup sweep unless marked `PRESERVED.txt`), and `failed-updates/` (copies of a failed update's backed-up volumes and logs, kept until deleted, newest 3 per container).

### Error Strategy

| Layer         | Strategy                                                                                  |
|---------------|-------------------------------------------------------------------------------------------|
| Config        | Invalid environment values stop startup with a readable message.                          |
| Engine client | Non-2xx responses throw with the daemon's error message.                                  |
| Registry      | Unreachable registries fall back to pull-and-compare; a missing image is a local build.   |
| Recreation    | Any failure after stopping triggers rollback; rollback failures are reported as `failed`. |
| Self-update   | An image that rolled back or never started is skipped until a newer one appears.          |
| Cycle         | One container's failure is recorded and the cycle continues.                              |
| Notifications | Failures are collected and never thrown.                                                  |

## Project Guardrails

### Security, Privacy, and Secrets

- Don't run the server process as root; grant access through the socket's group instead. `apps/server/docker/start-server.sh` drops to PUID/PGID and adds the socket's group.
- Notification secrets, registry passwords, and authenticator secrets are encrypted in SQLite with the installation key in the data directory; never store them in plain text.
- Access tokens carry scopes (`metrics:read`, `status:read`, `updates:run`); every `/v1` and `/metrics` route requires the matching scope.

### Platform and Domain Rules

<!-- Record rules imposed by the project's platforms or domain. Use fourth-level subsections here when different platforms need separate rules. -->

- **Failed-update log** — `container.log` in a failed-update folder is the replacement's whole log (stdout and stderr, Docker timestamps) up to the failure decision, streamed to disk, never buffered in memory. It shares the volume backup limit with the volume copies, which are saved first; a longer log keeps its beginning and end with a "… N bytes omitted …" line between. A log that can't be read is noted in the README and never fails the rollback.
- **Failed-update timeline** — The README has a "What happened, step by step" section: every step from stopping the old container, each health check poll, the failure decision, and the capture, through the restore and restarting the old container, each with its UTC time.
- **Shared-volume re-check** — Right before a restore helper empties a volume, Outpost lists the containers again, leaving out only these exact container IDs: the old container, the failed replacement, Outpost's own running container (the self-update helper when Outpost updates itself), and the restore helpers this restore created. Labels and names are never trusted for this, since an image can copy them. A volume another container now mounts, or one it can't check, is never emptied: its snapshot is restored over the current contents with the needs-check message, and the timeline names it.
- **Free-space pre-flight** — Before a volume snapshot and before a failed-update copy, Outpost checks free space on the disk holding the target folder (`readFreeDiskBytes`) against the whole volume backup limit plus 10% or 1 GiB, whichever is larger (`freeSpaceNeeded`). Too little before the snapshot skips the update without stopping the container; too little before the copy saves no volume copies and falls back to the merge restore with the needs-check message. A disk that fills mid-stream (`ENOSPC`) is a snapshot or copy failure, with the partial file removed, never a crash. An unreadable free-space value is logged and the backup goes ahead.

### Compatibility

- The image is published for `linux/amd64` and `linux/arm64` (see `.github/workflows/nova-publish-project.yml`).
- Keep the database readable by the previous release; a self-update that rolls back starts the old Outpost on it.

## Testing and Verification

### Test Strategy

<!-- Describe what is tested at each layer and which behaviors require regression coverage. -->

### Required Verification

Image changes must pass the root `npm run build`, which builds the image through `outpost-tool-docker`. Coverage must meet `settings.coverage.minimum` in `nova.config.json`.

## Documentation and Ownership

### Documentation Structure

- **Framework:** Docusaurus with `@cbnventures/docusaurus-preset-nova`
- **Source directory:** `apps/docs/` — `docs/` holds getting-started, features, and reference pages; `blog/` holds release posts.
- **Published:** The `documentation` artifact is deployed to Cloudflare Pages by the publish workflow.

### Ownership and Maintenance

- Nova-generated, never hand-edited: `Dockerfile`, `compose.yml`, and the files listed in `packages/docker/generated-files.json` (from `packages/docker/manifest.json` via `nova recipe docker sync-image`); `README.md` files (`nova generate must-haves read-me`); `.env.sample` (`nova generate must-haves dotenv`); `.github/workflows/` (`nova generate github workflows`); workspace `CHANGELOG.md` files (`nova utility changelog`).
- Edited directly: workspace source, `packages/docker/manifest.json`, `VISION.md`, and `PROJECT_RULES.md`.
- When a shared console file changes, apply the same change in the sibling apps (see Shared Console Foundation).

## Publishing and Deployment

### Release Process

<!-- Describe only the release steps unique to this repository, without embedding a release number or a mutable tool version. The general release flow lives in conventions/nova.md; commit, tag, push, publish, and deployment remain user decisions. -->

### CI/CD Workflows

| Workflow file                                       | Trigger                                           | What it does                                                                                                  |
|-----------------------------------------------------|---------------------------------------------------|---------------------------------------------------------------------------------------------------------------|
| `nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue opened or closed, comment created or edited | Apply GitHub Sponsors-based support policy                                                                    |
| `nova-lock-inactive-issues-lock-inactive.yml`       | Weekly cron or manual                             | Lock inactive issues and pull requests                                                                        |
| `nova-publish-project.yml`                          | Release published, or manual (dry run by default) | Push `linux/amd64` and `linux/arm64` images to Docker Hub and GHCR, build and deploy docs to Cloudflare Pages |

### Environments

| Environment   | URL / Identifier                             | Purpose                                      |
|---------------|----------------------------------------------|----------------------------------------------|
| Docker Hub    | https://hub.docker.com/r/cbnventures/outpost | Published image                              |
| GHCR          | ghcr.io/cbnventures/outpost                  | Published image (mirror)                     |
| Documentation | https://outpost.cbnventures.io/              | Public documentation site (Cloudflare Pages) |

## Additional Project Rules

### Shared Console Foundation

The console's shell, navigation, primitives, dialogs, sign-in and security views (including
passkeys and TOTP), API tokens, notifications, formatting, toasts, theme, and shared stylesheets
are copies shared by cbnventures/outpost, mrjackyliang/pfsense-actions,
mrjackyliang/transmission-vpn, and mrjackyliang/discord-stonker-bot. Change shared behavior in
all four repositories together.
