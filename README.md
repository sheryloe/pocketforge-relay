# PocketForge Relay

> Carry the control plane, not the workstation.

**English** · [한국어](README.ko.md) · [日本語](README.ja.md)

[![CI](https://github.com/sheryloe/pocketforge-relay/actions/workflows/ci.yml/badge.svg)](https://github.com/sheryloe/pocketforge-relay/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/sheryloe/pocketforge-relay)](https://github.com/sheryloe/pocketforge-relay/releases/latest)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
![Node.js 22+](https://img.shields.io/badge/node-%3E%3D22-339933.svg)
![Runtime dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-brightgreen.svg)

**PocketForge Relay is an open-source, self-hosted, mobile-first control plane
that lets developers start, watch, and verify software builds from a phone while
the actual work runs on a local, self-hosted, or cloud runner.** It turns the
loop `change → build → test → artifact → verify` into an auditable chain of
evidence, and it treats AI-generated proposals as untrusted input that must pass
the same allowlists and human approval as everything else.

The phone should command the development loop, not imitate a laptop.

<p align="center">
  <img src="docs/assets/demo.gif" width="300" alt="Demo: PocketForge Relay v0.1.0 at phone size, from language switch to three verified artifacts">
</p>

*A 20-second recording of tag `v0.1.0` in a browser at phone size (390 x 844):
switch language, connect with a token, launch the bundled demo, follow the live
log, and retrieve three artifacts. It is not a physical-phone install; the
Android device loop is still `NOT RUN`.*

[At a glance](#at-a-glance) ·
[Quick start](#quick-start) ·
[How it compares](#how-is-it-different-from-ssh-hosted-workspaces-coding-agents-and-ci) ·
[AI direction](#ai-direction-an-evidence-first-ai-development-loop) ·
[What this project contributes](#what-this-project-contributes-to-open-source) ·
[FAQ](#faq) ·
[Contribute](#contributing)

## At a glance

| Question | Answer |
| --- | --- |
| What is it? | A relay server plus an installable mobile PWA for running and verifying builds remotely |
| Who is it for? | Maintainers and developers who want to start a build, read its logs, and check its artifacts from a phone |
| Where does the work run? | On your own PC, a self-hosted runner, or (opt-in) GitHub Actions; never on the phone |
| What can it build today? | A bundled web demo, plus public GitHub repositories with fixed Node.js, Android Gradle, and CMake presets |
| How is it secured? | Bearer token, allowlisted presets instead of shell input, per-job workspaces, resource limits, secret redaction |
| Does it use AI? | Only a disabled-by-default, proposal-only agent boundary; no AI provider is wired in |
| How is it verified? | 180+ automated tests plus dated records that label every check `PASS`, `FAIL`, or `NOT RUN` |
| Requirements | Node.js 22 or newer and Git; zero runtime npm dependencies |
| UI languages | English, Korean, Japanese |
| Status | Working MVP; [`v0.1.0`](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0) published as a GitHub release on 2026-12-21 |
| License | Apache License 2.0 |

## What problem does PocketForge Relay solve?

Mobile editors, remote shells, hosted workspaces, CI, and coding agents each
solve one part of developing away from a desk. None of them owns the full
evidence loop:

```text
change -> build -> test -> artifact -> verify -> iterate
```

PocketForge Relay coordinates that loop from a phone. It does not replace
Android Studio, VS Code, Termux, Codex, Claude Code, or CI. It connects them
through explicit adapters and bounded runner capabilities, and it records what
was actually executed so a result on a phone screen can be trusted.

## How it works

1. You run the relay on a machine you control and open the PWA on your phone.
2. You pick a source (the bundled demo or a public GitHub repository and ref)
   and an allowlisted build preset.
3. The relay checks out the source into a fresh workspace and runs the preset
   with time, log, and artifact limits.
4. Logs and state changes stream to the phone over Server-Sent Events.
5. Artifacts are snapshotted, hashed with SHA-256, and downloaded through
   authenticated routes, so you can verify exactly what was produced.

```mermaid
flowchart LR
  Phone["Mobile PWA"] -->|"Bearer token + JSON"| Relay["Relay API"]
  Relay --> Local["Local job manager"]
  Relay --> Actions["Actions run manager"]
  Relay --> Device["Device-action runtime"]
  Local --> Runner["Allowlisted preset runner"]
  Actions --> GHA["Allowlisted GitHub Actions"]
  Device --> ADB["Authorized Android device"]
  Runner --> Evidence["Logs + artifacts + status"]
  GHA --> Evidence
  ADB --> Evidence
  Evidence --> Phone
```

Detailed contracts and trust boundaries live in
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md),
[`docs/PROTOCOL.md`](docs/PROTOCOL.md), and
[`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md).

## How is it different from SSH, hosted workspaces, coding agents, and CI?

| Tool category | What it provides | What PocketForge Relay adds |
| --- | --- | --- |
| Remote shell (SSH, Termux) | Raw command access | No arbitrary shell from the client; only allowlisted, bounded presets |
| Hosted workspace | A full remote machine | Runs on hardware you already own; the phone is a controller, not an IDE |
| Coding agent (Codex, Claude Code) | Proposed code changes | A review and evidence path from proposal to build, artifact, and device result |
| CI (GitHub Actions) | Workflow execution | One-shot mobile approval, run tracking, and digest-checked evidence download |

PocketForge Relay is **not** an IDE, a remote desktop, a hosted CI service, or
an autonomous agent with an unrestricted shell.

## Working MVP

The current Node.js MVP includes:

- an installable mobile-first PWA with English, Korean, and Japanese UI;
- bearer-token authentication for API routes;
- bounded waiting, execution, logs, artifacts, and completed-record retention;
- a separate workspace for every job;
- allowlisted build presets instead of arbitrary shell input;
- Server-Sent Events for logs and state changes;
- protocol-v1 request/SSE envelopes, restart-readable job projections, and safe
  finalization of interrupted histories;
- recovered-job log/artifact access plus explicit terminal-job deletion of the
  record, workspace, logs, and artifact snapshots;
- authenticated artifact downloads and a zero-dependency bundled demo;
- relay-owned artifact snapshots and optional dedicated-key HMAC-SHA256 manifests;
- an opt-in digest-pinned, non-root, no-network container boundary for fixed
  preset steps (contract-tested; real daemon execution remains `NOT RUN` here);
- Node.js, Android Gradle, and CMake presets;
- a child-process environment allowlist, defensive secret redaction, and
  asynchronous shutdown that waits for process and artifact finalization;
- an optional, disabled-by-default GitHub Actions adapter with exact target and
  ref allowlists, expiring approval, status/cancel APIs, and bounded ZIP
  evidence downloads with explicit terminal-run deletion; and
- an optional, disabled-by-default Android device-evidence path with reviewed
  APK snapshots, one-shot approval, authenticated evidence downloads, restart
  recovery, and explicit evidence deletion.

The Android PWA review shows the repository and resolved commit when recorded,
plus the APK digest, package/version, and opaque device identity before
approval. Approval secrets remain in browser memory and fixed API routes never
accept ADB commands or filesystem paths.

## Quick start

Requirements: Node.js 22 or newer and Git.

```powershell
$env:POCKETFORGE_TOKEN = "replace-with-a-long-random-token"
npm start
```

Open <http://127.0.0.1:8787>, enter the token, select **Bundled web demo**, and
launch the build loop. The demo returns:

- `dist/index.html`
- `dist/build-report.json`
- `.pocketforge-result/build-summary.json`

To connect from a phone on the same trusted network:

```powershell
$env:POCKETFORGE_TOKEN = "replace-with-a-long-random-token"
$env:HOST = "0.0.0.0"
npm start
```

Then visit `http://<PC-LAN-IP>:8787`. Do not expose the MVP directly to the
public internet.

The Actions and Android integrations stay disabled unless all of their
server-owned configuration is supplied. See
[`docs/GITHUB_ACTIONS.md`](docs/GITHUB_ACTIONS.md),
[`docs/ANDROID_DEVICE_EVIDENCE.md`](docs/ANDROID_DEVICE_EVIDENCE.md), and
[`docs/CONFIGURATION.md`](docs/CONFIGURATION.md).

## Verify

```powershell
npm run check
npm test
```

The repository distinguishes implemented behavior from behavior exercised in a
specific environment. See [the verification record](docs/VERIFICATION.md).

## Current boundaries

The process runner is **not a hardened sandbox**. Only run trusted repositories
until container or micro-VM isolation is implemented.

The automated suite exercises the local orchestration, Actions adapter contract,
Android adapter contract, authenticated APIs, mobile UI contract, and
localization parity with fakes and local fixtures. It does **not** establish:

- hardened isolation for untrusted repositories;
- a real Android SDK/JDK build;
- installation, launch, logcat, crash, or screenshot capture on a physical
  Android device;
- live GitHub Actions cancellation or private-repository access;
- a real project-specific native CMake build;
- multi-user authorization, private-repository access, or safe public-internet
  exposure.

One allowlisted public-repository workflow was dispatched and observed live,
and its log/evidence ZIPs were downloaded and digest-checked through the relay.
Live cancellation remains `NOT RUN`. Real Android SDK/device checks are also
`NOT RUN` and must not be inferred from contract tests.

## AI direction: an evidence-first AI development loop

AI can propose a patch in seconds, but delivering software still requires a
trustworthy chain from human intent to exact source, bounded execution,
artifacts, and runtime evidence. PocketForge Relay aims to make that chain
inspectable and provider-neutral:

```text
human intent -> AI-assisted proposal -> explicit review -> allowlisted adapter
             -> build or device evidence -> human decision -> iterate
```

The current MVP includes a disabled-by-default, provider-neutral proposal
manager, but no production AI provider adapter. It cannot execute commands or
write patches. The implemented proposal-only core and its current `NOT RUN`
provider boundary are documented in
[`docs/AGENT_PROPOSALS.md`](docs/AGENT_PROPOSALS.md).

Rules every future AI-assisted action must keep:

- **No arbitrary shell text** from clients or from AI proposals.
- **Least capability by default**, with explicit approval for Actions dispatch,
  Android installation, and future merge, release, or deploy operations.
- **AI proposals are untrusted input** and pass the same allowlists and review
  gates as human requests.
- **No data leaves by default:** sending source, logs, screenshots, or evidence
  to an external AI provider requires explicit operator opt-in.
- **Honest results:** every outcome is `PASS`, `FAIL`, or `NOT RUN`, never an
  inferred success.
- Relay-managed logs receive defensive secret redaction; repository-produced
  artifacts are trusted-repository output and are not guaranteed secret-free.
  Device evidence requires privacy review before sharing.

## What this project contributes to open source

PocketForge Relay aims to give the ecosystem reusable pieces, not just an app:

| Contribution | What it is | Where |
| --- | --- | --- |
| Provider-neutral adapter protocol | A versioned contract for source, runner, artifact, device, and agent adapters | [`docs/PROTOCOL.md`](docs/PROTOCOL.md) |
| Evidence vocabulary | A strict `PASS` / `FAIL` / `NOT RUN` model that separates executed checks from assumptions | [`docs/VERIFICATION.md`](docs/VERIFICATION.md) |
| AI proposal boundary | A reference design for treating coding-agent output as untrusted, reviewable input | [`docs/AGENT_PROPOSALS.md`](docs/AGENT_PROPOSALS.md) |
| Pilot report format | A dated, path-safe, machine-checkable report for real-world build runs | [`docs/PILOT_PROGRAM.md`](docs/PILOT_PROGRAM.md) |
| Threat model | Trust zones and controls for remotely triggered builds | [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) |

If the project receives AI tooling support, it will be used for maintainer work
whose output is checked by tests and evidence:

- triage issues and turn reproducible evidence into a bounded work proposal;
- classify build and device logs and suggest the next check without silently
  acting on it;
- generate adapter conformance tests for unfamiliar build ecosystems;
- review security-boundary changes and keep translated documentation aligned;
- draft release notes from executed verification instead of inferred success;
  and
- help new contributors find a small, testable path into the project.

The dated evidence behind these goals, and the gaps that remain, are listed in
the [open-source application brief](docs/OPEN_SOURCE_APPLICATION.md).

## Roadmap

- **Now:** v0.1.0 is published; keep every external integration claim tied
  to dated evidence.
- **Next:** collect bounded pilot reports, review external contributions
  quickly, and grow adapter conformance tests.
- **Later:** agent-assisted repair branches, signed user/device pairing,
  provenance, and policy adapters, while install, merge, release, and deploy
  keep explicit human approval.

Progress is measured by reproducible pilot reports, useful downstream adapters,
external contributions, releases, and resolved maintainer issues, not by commit
count or model branding. See [`ROADMAP.md`](ROADMAP.md).

## FAQ

### Can I start a build from my phone without a cloud service?

Yes. Run the relay on your own PC or server and open the PWA from a phone on
the same trusted network. GitHub Actions is an optional adapter, not a
requirement.

### Does the build run on the phone?

No. The phone only sends requests, streams logs, and downloads artifacts. All
execution happens on the relay host or an allowlisted remote runner.

### Which projects can it build?

The bundled demo, and public GitHub repositories through fixed presets:
Node.js tests, Node.js build, Android debug APK (Gradle wrapper), and CMake
release build. Private repositories are not supported yet.

### Does PocketForge Relay run AI coding agents automatically?

No. It has a proposal-only agent boundary that is disabled by default, has no
AI provider connected, and cannot execute commands or write patches. Planned
adapters for tools such as Codex or Claude Code would produce proposals that a
human reviews before any build runs.

### Is it safe to expose to the internet?

No. The MVP is designed for a trusted local network with a long random token.
It is not a hardened sandbox, so only build repositories you trust. See
[`SECURITY.md`](SECURITY.md).

### Has Android device testing been verified on real hardware?

Not yet. The Android path is contract-tested with fakes; physical-device
installation, launch, logs, and screenshots remain `NOT RUN`.

### How can I contribute?

Pick a starter task from [`docs/GOOD_FIRST_ISSUES.md`](docs/GOOD_FIRST_ISSUES.md)
or send a pilot report. Details are in the next section.

## Contributing

Small, reviewable adapters, parsers, examples, tests, security improvements, and
documentation fixes are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and
the [`SECURITY.md`](SECURITY.md) reporting policy before contributing. See
[`docs/LOCALIZATION.md`](docs/LOCALIZATION.md) for translation rules.

Good first contributions include adapter conformance fixtures, failure-parser
tests, accessibility and localization fixes, and sanitized reproducible pilot
reports. The maintainer confirms scope before implementation is promised.
Maintained starter tasks are listed in
[`docs/GOOD_FIRST_ISSUES.md`](docs/GOOD_FIRST_ISSUES.md).

[Propose a bounded first issue](https://github.com/sheryloe/pocketforge-relay/issues/new?template=good-first-issue.yml)
or submit executed evidence through the
[pilot report form](https://github.com/sheryloe/pocketforge-relay/issues/new?template=pilot-report.yml).
If scope is unclear, open the proposal before writing a large patch.

Machine-readable project facts are kept in
[`docs/PROJECT_BRIEF.yaml`](docs/PROJECT_BRIEF.yaml).

## License

Apache License 2.0. See [`LICENSE`](LICENSE).
