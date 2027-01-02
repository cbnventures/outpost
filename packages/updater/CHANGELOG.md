# outpost-package-updater

## 1.3.6 - 2027-01-02

No changes.

## 1.3.5 - 2027-01-01

No changes.

## 1.3.4 - 2026-12-26

No changes.

## 1.3.3 - 2026-12-25

No changes.

## 1.3.2 - 2026-12-22

No changes.

## 1.3.1 - 2026-12-17

No changes.

## 1.3.0 - 2026-12-16

### ADDED
- Back up the Docker volumes chosen with Backup volumes on the Containers page or listed in `io.cbnventures.outpost.backup-volumes` before an update; both count. If the update fails, keep a copy of the failed version's volumes and its whole log in `failed-updates/`, with a README that tells what happened step by step, then restore each volume exactly. Host folders (bind mounts) are never backed up, and neither is a volume that another container also mounts: that update stops before any container is touched. If another container starts using a volume during the update, Outpost copies the snapshot back without emptying the volume and asks you to check it. An update is skipped before the container stops when the disk holding Outpost's data folder lacks room for the backup.
- Treat known database images as monitor-only by default in opt-out mode, so they are checked but not updated until `io.cbnventures.outpost.enable=true` is set.

## 1.2.6 - 2026-12-12

### ADDED
- Sanitized Docker healthcheck diagnostics (with ANSI and control sequences stripped and output length capped) logged before rolling back failed container starts, including during self-updates.

## 1.2.5 - 2026-12-12

No changes.

## 1.2.4 - 2026-12-09

No changes.

## 1.2.3 - 2026-11-27

No changes.

## 1.2.2 - 2026-11-21

No changes.

## 1.2.1 - 2026-11-21

### UPDATED
- Tests now report coverage through a `check:coverage` script, which fails when line, function, branch or statement coverage drops below the project minimum, and the README badges now include that coverage.
- Nova 0.49.0, which supplies the coverage thresholds behind `check:coverage` through its `VitestCoverage` toolkit and brings updated ESLint presets and stricter type checks to the workspace's tooling.
- README introduction, which now describes the project with its new long description.

## 1.2.0 - 2026-11-17

No changes.

## 1.1.0 - 2026-11-17

### FIXED
- Updates stop before touching a container when a leftover <name>-outpost-previous from an interrupted swap is in the way, and the result names it so it can be renamed or removed.

## 1.0.4 - 2026-11-06

No changes.

## 1.0.3 - 2026-11-05

No changes.

## 1.0.2 - 2026-11-03

No changes.

## 1.0.1 - 2026-11-03

No changes.

## 1.0.0 - 2026-11-03

### ADDED
- Label-based container selection, monitor-only behavior, dependency ordering, network-namespace safeguards, and self-update ordering.
- Local-image detection, per-cycle private-registry credential reuse, image cleanup, and structured update reports.
- Digest-aware image checks and container recreation that preserves runtime settings, volumes, and networks with automatic rollback.
