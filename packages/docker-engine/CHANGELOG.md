# outpost-package-docker-engine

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
- Calls to copy files out of and into a container, wait for a container to stop, and stream its whole log to a file, keeping the beginning and end when it is too big. The container list now includes each container's mounts.

## 1.2.6 - 2026-12-12

### UPDATED
- Container inspection schema now parses `State.Health.FailingStreak` and `State.Health.Log` entries.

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

No changes.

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
- A validated Docker Engine API client for container, image, network, and lifecycle operations over the local Unix socket.
