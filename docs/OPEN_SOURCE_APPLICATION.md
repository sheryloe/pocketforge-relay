# Open-source Program Application Brief

PocketForge Relay is an open-source, mobile-first control plane that lets maintainers start, observe, and verify build jobs from a phone while execution occurs on local, self-hosted, or cloud runners. Its long-term goal is a provider-neutral protocol connecting mobile clients, coding agents, isolated runners, artifacts, and real-device feedback.

AI support would be used to triage issues, reproduce failures, generate adapter conformance tests, review security-boundary changes, classify build logs, check documentation parity, draft release notes from verified changes, and help contributors navigate unfamiliar build ecosystems.

Before submitting an application, attach observed and dated evidence such as releases, downloads, active opt-in relay instances, external contributors, downstream adapters, merged PRs, resolved maintainer issues, security response history, and a demo of request → build → artifact → device verification. Never present projected metrics as observed metrics.

## Observed evidence

| Date | Evidence | Observed result | Source |
| --- | --- | --- | --- |
| 2026-08-13 | First merged feature PR | PR #1 was merged to `main` as commit `df32cf4` | [PR #1](https://github.com/sheryloe/pocketforge-relay/pull/1), [commit](https://github.com/sheryloe/pocketforge-relay/commit/df32cf4357437f90f0f9fac2969d58e8fc40fa36) |
| 2026-08-13 | GitHub-hosted CI | Dependency install, syntax checks, and the test job completed successfully | [Actions run 31662358775](https://github.com/sheryloe/pocketforge-relay/actions/runs/31662358775) |
| 2026-08-13 | Local automated verification | 111 tests passed and 0 failed on the merged candidate | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-13 | Mobile-browser demonstration | EN/KO/JA switching, zero horizontal overflow, zero console errors, and three bundled-demo artifacts at 390 x 844 | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-14 | v0.2 foundation candidate | Syntax checks passed; 122 tests passed and 0 failed with adapter-contract, durable-history, and failure-diagnostic coverage | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-18 | Local artifact integrity candidate | Syntax checks passed; 123 tests passed and 0 failed with collection-time SHA-256 and authenticated download-header coverage | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-19 | Local artifact download verification | Syntax checks passed; 124 tests passed and 0 failed with pre-download identity, metadata, and SHA-256 checks | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-25 | Trust-foundation integration | PR #3 merged 18 focused commits after GitHub Actions passed; local regression passed 133 tests with immutable snapshots, manifests, and an observed pinned external pilot | [PR #3](https://github.com/sheryloe/pocketforge-relay/pull/3), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-25 | v0.2 completion candidate | Syntax checks and 139 tests passed locally with forced-restart finalization, protocol-v1 envelopes, and optional dedicated-key HMAC-SHA256 manifests | [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-25 | Live hosted-runner integration | The relay's one-shot approval dispatched and observed a real allowlisted workflow, collected two ZIPs, and reverified the required evidence SHA-256 | [Actions run 32813892748](https://github.com/sheryloe/pocketforge-relay/actions/runs/32813892748), [PR #8](https://github.com/sheryloe/pocketforge-relay/pull/8), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-25 | Contributor entry paths | Five bounded starter issues were published with executable acceptance criteria; adapter and first-issue forms require reuse, scope, trust, and verification evidence | [Issues #10-#14](GOOD_FIRST_ISSUES.md), [`CONTRIBUTING.md`](../CONTRIBUTING.md) |
| 2026-08-26 | Actions finalization and restart recovery | PRs #16 and #17 passed GitHub Actions and merged; local regression passed 156 tests with pre-download tamper rejection, durable completed runs, and interrupted-run finalization without redispatch | [PR #16](https://github.com/sheryloe/pocketforge-relay/pull/16), [PR #17](https://github.com/sheryloe/pocketforge-relay/pull/17), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-08-31 | v0.1 candidate publication | PRs #19 and #20 merged; a clean remote clone passed dependency install, syntax checks, 164 tests, a real bundled-demo run, and three artifact digest checks | [PR #19](https://github.com/sheryloe/pocketforge-relay/pull/19), [PR #20](https://github.com/sheryloe/pocketforge-relay/pull/20), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-09-04 | HTTP, process, and deletion hardening | PRs #23 and #24 merged strict request/static contracts, Windows process-tree handling, accessible destructive confirmations, and body-free artifact verification; the merged baseline passed 182 tests | [PR #23](https://github.com/sheryloe/pocketforge-relay/pull/23), [PR #24](https://github.com/sheryloe/pocketforge-relay/pull/24), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-09-08 | Release and pilot evidence readiness | A fresh local no-hardlinks clone passed dependency installation, syntax checks, the `v0.1.0` metadata contract, and 184 tests; pilot reports now require dated, bounded, path-safe, explicit evidence | [`RELEASE_CHECKLIST.md`](RELEASE_CHECKLIST.md), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-09-04 | First external pull request | An external contributor opened PR #25 for starter issue #13, adding EN/KO/JA semantic markers for the container and live-Actions claims; on 2026-12-14 a local trial merge onto `main` had no conflicts and `npm run check` plus 184 tests passed | [PR #25](https://github.com/sheryloe/pocketforge-relay/pull/25), [issue #13](https://github.com/sheryloe/pocketforge-relay/issues/13) |
| 2026-12-14 | First external contribution merged | PR #25 was merged to `main` as `e465914`; GitHub Actions CI passed on the merge commit | [PR #25](https://github.com/sheryloe/pocketforge-relay/pull/25), [Actions run 49224478206](https://github.com/sheryloe/pocketforge-relay/actions/runs/49224478206) |
| 2026-12-17 | Contributor entry paths refreshed | All earlier starter issues were closed, so four new failure-parser starter issues were opened from observed classifier results | [Issues #26-#29](GOOD_FIRST_ISSUES.md) |
| 2026-12-21 | Second and third external contributors merged | Two first-time contributors fixed starter issues #26 and #28 in PRs #31 and #32. Each passed GitHub Actions after workflow approval and a local combined run of 184 tests; they merged as `0e0bcab` and `9fd2ed7` | [PR #31](https://github.com/sheryloe/pocketforge-relay/pull/31), [PR #32](https://github.com/sheryloe/pocketforge-relay/pull/32), [Actions run 50742757616](https://github.com/sheryloe/pocketforge-relay/actions/runs/50742757616) |
| 2026-12-21 | v0.1.0 candidate re-verified | A fresh clone of `07bdaec` passed installation, syntax checks, the release contract, 184 tests, a real bundled-demo run with three digest matches, and a 390 x 844 EN/KO/JA browser review; one contrast defect was found and fixed in PR #33 | [PR #33](https://github.com/sheryloe/pocketforge-relay/pull/33), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-21 | First GitHub release | `v0.1.0` was tagged on `5a9c635` after GitHub Actions passed for that commit, published as a GitHub release, and its source archives were re-downloaded and matched the tagged tree | [Release v0.1.0](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-23 | First repeat external contributor | The author of PR #32 fixed starter issue #38 in PR #41, the fourth merged external pull request. GitHub Actions, 186 local tests, and a 390 x 844 EN/KO/JA review passed; it merged as `3949195` | [PR #41](https://github.com/sheryloe/pocketforge-relay/pull/41), [Actions run 51201820279](https://github.com/sheryloe/pocketforge-relay/actions/runs/51201820279), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-28 | Second GitHub release | `v0.1.1` was tagged on `73ec039` after GitHub Actions passed for that commit. The candidate relay cloned its own GitHub branch and passed 187 tests, and both published archives matched the tag | [Release v0.1.1](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-29 | Three external pull requests in one day | Two new contributors fixed starter issues #44, #45, and #46 in PRs #48, #49, and #50 within a day of the issues opening. Each passed GitHub Actions after review and workflow approval, and 191 tests passed on the combined tree | [PR #48](https://github.com/sheryloe/pocketforge-relay/pull/48), [PR #49](https://github.com/sheryloe/pocketforge-relay/pull/49), [PR #50](https://github.com/sheryloe/pocketforge-relay/pull/50), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-30 | Two more external pull requests | Two new contributors fixed starter issues #52 and #54 in PRs #56 and #57 after scope was confirmed on each issue. The maintainer resolved a test-file conflict between them, and 194 tests passed on the merged tree | [PR #56](https://github.com/sheryloe/pocketforge-relay/pull/56), [PR #57](https://github.com/sheryloe/pocketforge-relay/pull/57), [`VERIFICATION.md`](VERIFICATION.md) |
| 2026-12-30 | Third GitHub release | `v0.1.2` was tagged on `068e691` after GitHub Actions passed for that commit. It fixes a timeout that could be recorded as success, shows failure reasons in the PWA, and includes five external pull requests. Both published archives matched the tag | [Release v0.1.2](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2), [`VERIFICATION.md`](VERIFICATION.md) |

These entries show repository maintenance and local/browser verification. They
do not establish downloads, active installations, sustained external
contribution, or physical-device operation.

## Current gaps

- `v0.1.0`, `v0.1.1`, and `v0.1.2` are the only GitHub releases; no download history or
  active opt-in relay count has been observed yet.
- Seven external contributors have merged nine pull requests (PRs #25, #31,
  #32, #41, #48, #49, #50, #56, and #57), all on bounded starter issues. One of them
  returned after an earlier merge. No externally proposed feature or
  downstream adapter has been observed yet.
- A dependency-free pinned external Node.js syntax/FIFO pilot passed; its
  upstream dependency-based `npm test` remains `NOT RUN` because that revision
  has no lockfile.
- Physical Android installation, launch, logs, crash capture, and screenshots
  remain `NOT RUN`.
- Live GitHub Actions cancellation and private-repository access remain
  `NOT RUN`; public-repository dispatch, polling, log ZIP, and artifact ZIP
  collection passed once through the relay.

## Next 30-day outcomes

These are goals, not observed metrics:

1. Complete one trusted public Node.js pilot from a pinned commit and clean
   checkout, recording commands, exit codes, artifact digests, and a sanitized
   `PASS`, `FAIL`, or `NOT RUN` report.
2. Publish v0.1 only after the release checklist records every applicable gate
   and limitation.
3. Open bounded contribution paths and seek at least one independently authored
   issue, fixture, documentation fix, or adapter proposal.
4. Keep the Android pilot slot closed until SDK/JDK and physical-device evidence
   is actually executed and recorded.
