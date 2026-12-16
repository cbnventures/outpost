# VISION.md

<!--
VISION.md records the durable product intent behind the repository. Describe why the project
exists, what it should become, and the boundaries that should continue to guide it. Current
repository mechanics, commands, and implementation rules belong in PROJECT_RULES.md.

Keep the top-level sections below in this order. If important vision material does not fit any
canonical section, add a descriptive third-level heading under "Additional Vision Notes" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifests or configuration when relevant.

Follow the "Vision and Project Rules" section of conventions/nova.md: write no counts, leave
history and shipped roadmap items to git and the changelog, and keep this guide comment under any
section that has no content yet instead of writing filler.
-->

## Purpose

### Origin

Outpost was built by CBN Ventures as a maintained, security-conscious replacement for Watchtower, using the same Nova monorepo and s6-overlay image layout as the other CBN Ventures Docker images.

### Problem Statement

Self-hosters run dozens of containers that need to stay on current images for security fixes and features. Watchtower became the default answer, but it is no longer actively maintained, runs as root, and its recreate logic has known gaps: anonymous volumes can come back empty, environment defaults from the old image get frozen into the new container, and a broken update leaves the service down with no automatic recovery. Updating by hand does not scale, and full orchestrators are overkill for a single Docker host.

### Target Audience

- **Homelab and single-host operators** — People running Compose stacks on a NAS, mini PC, or VPS who want images kept current without babysitting them.
- **Former Watchtower users** — People who want a drop-in style replacement with labels, schedules, notifications, an HTTP API, and metrics.
- **Cautious operators** — People who want to be told about new images (monitor-only) or update only opted-in containers, with automatic rollback when an update fails.

### Value Proposition

Outpost watches registries on a schedule and recreates containers on new images with their original configuration, volumes, and networks intact. If the new container stops or reports unhealthy, Outpost rolls back to the previous container and image; for Docker volumes chosen on the dashboard or with a label, it saves a copy of the failed version's data and log, then restores the volumes exactly as they were. Known database images default to monitor-only in opt-out mode. It runs as a non-root s6-overlay appliance and needs only the Docker socket and a volume for its data.

## Product Direction

### Principles

<!-- List the durable product beliefs and trade-offs that should guide future decisions. -->

### Scope

Outpost targets a single Docker host through the local socket. It updates its own container too, last in each check: a short-lived helper container swaps it and puts the old one back if the new one fails.

### Explicit Non-Goals

- **Swarm services, Kubernetes, and remote multi-host fleets** — Out of scope; Outpost manages one Docker host through its local socket.

## Product Design

### Core Capabilities

Each cycle checks containers one at a time in dependency order, compares the registry digest before pulling, and records one result per container in a report that feeds notifications, the status endpoint, and Prometheus metrics. A check cycle only asks registries for new digests; an update cycle also pulls and recreates. An image that was rolled back is held until a newer one appears.

### User Experience

A Compose file describes the Outpost container. Everything else (update behavior such as the schedule, label mode, monitor-only mode, cleanup, and replacement timing, plus the account, access tokens, notification destinations, and private registry sign-ins) is set up on the dashboard.

### Domain Model

<!-- Define the durable entities, relationships, states, or concepts that shape the product. Use a diagram or table when it improves clarity. -->

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                                       | Alternatives                                                    |
|--------------------------------------------------------------------|-----------------------------------------------------------------|
| Automatic rollback when the new container stops or turns unhealthy | Watchtower leaves a failed update in place                      |
| Reattaches anonymous volumes and drops stale image defaults        | Naive recreation loses anonymous volume data or freezes old env |
| Runs as a non-root user that only joins the Docker socket's group  | Updaters commonly run as root                                   |
| Registry digest check before pulling                               | Pull-and-compare downloads every image on every run             |
| Updates Compose dependencies before their dependents               | Updates run in arbitrary order                                  |
| Actively maintained, typed, tested TypeScript                      | Unmaintained or loosely tested scripts                          |

## Risks and Future

### Risks

- Docker credential helpers (`credsStore`) and `config.json` aren't read; private registry sign-ins are added on the dashboard's Settings page.
- Containers sharing another container's network namespace (`network_mode: container:…`) are skipped.
- Some registries rate-limit anonymous digest lookups; credentials raise those limits.

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Keep every container current, and roll back when an update breaks.

### Elevator Pitch

Outpost is a self-hosted container updater for Docker and a modern Watchtower replacement. On a schedule you choose, it checks each container's registry for a newer image, pulls it, and recreates the container with the same settings, volumes, and networks. If the new container fails to start or turns unhealthy, Outpost restores the old one automatically. Opt containers in or out with labels, run in monitor-only mode, get notifications in ntfy, Telegram, Discord, email, and more, and trigger or scrape it through a small HTTP API.

### Key Features

- **Safe recreation** — Keeps env, labels, ports, volumes (including anonymous ones), and every network attachment.
- **Automatic container rollback** — Restores the previous container and image when the new one stops or reports unhealthy. Docker volumes chosen with **Backup volumes** on the dashboard or `io.cbnventures.outpost.backup-volumes` are copied first, so a failed update keeps a copy of its data and the volumes come back exactly as they were.
- **Database protection** — Known database and stateful images default to monitor-only in opt-out mode unless explicitly opted in.
- **Digest-first checks** — Asks the registry before pulling, so up-to-date containers cost one HEAD request.
- **Label control** — Opt-out (update everything) or opt-in mode, plus per-container monitor-only.
- **Dependency order** — Compose `depends_on` services are updated before the services that need them.
- **Notifications** — Alerts in ntfy, ntfy-reverse-proxy, Telegram, Discord, Slack, Gotify, Pushover, Matrix, email, Apprise, or a webhook when containers are updated, new images are found, or an update fails.
- **Web dashboard** — See every container's status, run a check for everything or one container, and browse the last 50 checks.
- **HTTP API and metrics** — Trigger updates, read the last report, and scrape Prometheus metrics with a bearer token.
- **Non-root appliance** — s6-overlay image on Debian slim; runs as PUID/PGID.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term          | Definition                                                                                                                                             |
|---------------|--------------------------------------------------------------------------------------------------------------------------------------------------------|
| Cycle         | One pass over the selected containers, started by the schedule, the API, or the dashboard, producing one report.                                       |
| Check         | A cycle that only compares registry digests; it never pulls or changes Docker state.                                                                   |
| Update        | A cycle that pulls new images and recreates containers.                                                                                                |
| Report        | The per-container results of a cycle: updated, available, held, up-to-date, skipped, rolled-back, kept-unhealthy, or failed.                           |
| Label mode    | `opt-out` updates every container unless labeled off; `opt-in` updates only containers labeled on.                                                     |
| Monitor-only  | Report available updates without recreating containers, globally or per container. In opt-out mode, known database images are monitor-only by default. |
| Remote digest | The manifest digest the registry reports for an image tag, compared with the digest of the running image.                                              |
| Recreation    | Stopping a container, starting an identical one on the new image, and removing the old one once the new is up.                                         |
| Rollback      | Removing a failed replacement and restarting the previous container and image under the original name, plus restoring chosen Docker volumes exactly.   |
| Held          | An image that was rolled back; Outpost skips it until a newer image appears or an update runs with rollback disabled.                                  |
| Settle period | How long a container without a healthcheck must keep running before an update counts as successful.                                                    |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
