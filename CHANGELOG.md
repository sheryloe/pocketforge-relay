# Changelog

## 2026-12-30 - v0.1.2 published

- Tag `v0.1.2` on `068e691` and publish the [GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2)
  after GitHub Actions passed for that exact commit.
- Re-download both source archives and confirm all 118 files match the tag.

## 2026-12-30 - v0.1.2 candidate

- Prepare the `0.1.2` patch: bump every displayed version and the service
  worker cache name, and add [release notes](docs/RELEASE_NOTES_V0.1.2.md).

## 2026-12-30 - Failure reasons on the phone

- Show why a job failed above its log, in English, Korean, and Japanese. The
  relay already returned this diagnostic, but the PWA did not display it.

## 2026-12-30 - Honest step timeouts

- Fail every step that exceeds `STEP_TIMEOUT_MS`. Before this change, a step
  that was still open at the limit counted as successful if its process exited
  with code 0.
- Report `timed out after N ms` and a `*-timeout` diagnostic instead of
  `exit code 1` and `*-unknown`.
- Stop waiting for output held open by a leftover background process, which
  could keep a timed-out or cancelled job running.

## 2026-12-30 - Node.js test and memory diagnostics

- Report `npm-test` when the Node.js test runner summary counts at least one
  failure (external PR #56 by @9jaDevo, issue #52).
- Report `npm-out-of-memory` when Node.js runs out of heap memory (external
  PR #57 by @arry043, issue #54).

## 2026-12-29 - Lockfile and SDK license diagnostics

- Report `npm-lockfile` when `npm ci` finds `package-lock.json` out of sync
  with `package.json` (external PR #48 by @k48561276-a11y, issue #44).
- Report `gradle-sdk-license` when Android SDK licenses have not been accepted
  (external PR #49 by @qianeric-backup, issue #45).
- Give all log rows the same time column width, so messages stay aligned when
  the hour changes width (external PR #50 by @qianeric-backup, issue #46).

## 2026-12-28 - v0.1.1 published

- Tag `v0.1.1` on `73ec039` and publish the [GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1)
  after GitHub Actions passed for that exact commit.
- Re-download both source archives and confirm all 117 files match the tag.
- Open starter issues #44, #45, and #46.

## 2026-12-28 - v0.1.1 candidate

- Prepare the `0.1.1` patch: bump every displayed version and the service
  worker cache name, and add [release notes](docs/RELEASE_NOTES_V0.1.1.md).
- Read the release notes for the current package version in
  `npm run verify:release` instead of a fixed file name.
- Add a test that fails when any displayed version differs from
  `package.json`.

## 2026-12-23 - One-line log timestamps

- Size the console's time column to its content so 12-hour times such as
  `10:34:01 PM` and `오후 10:34:01` stay on one line at phone width
  (external PR #41 by @NeonKern3l, issue #38).
- Record the project's first repeat external contributor.

## 2026-12-21 - Quieter clone logs and a CMake host check

- Silence Git's detached-HEAD advice when a job clones a tag, which removed
  about a dozen advice lines from every tagged-ref job log.
- Record a real `cmake-release` attempt against `jarro2783/cxxopts` `v3.1.1`:
  clone passed, and configure failed because the host's CMake `4.2.0-rc1`
  crashes even outside the relay.

## 2026-12-21 - README demo

- Add a 20-second phone-size recording of tag `v0.1.0` to the top of the
  EN/KO/JA READMEs, ending on a `PASS` / `NOT RUN` evidence card.
- Add a latest-release badge.

## 2026-12-21 - v0.1.0 published

- Tag `v0.1.0` on `5a9c635` and publish the [GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0) after
  GitHub Actions passed for that exact commit.
- Re-download both source archives and confirm the tarball matches
  `git archive v0.1.0` file for file.
- Let the release contract accept a published state that requires a dated
  changelog section and drops the unpublished claim.

## 2026-12-21 - v0.1.0 candidate verification

- Re-verify `main` (`07bdaec`) from a fresh `--no-hardlinks` clone: clean
  install, syntax checks, release contract, 184 tests, bundled-demo artifact
  digests, and a 390 x 844 browser review in English, Korean, and Japanese.
- Raise the quiet metadata text colour so every sampled visible label meets the
  WCAG AA 4.5:1 contrast ratio; the lowest measured ratio was 3.31:1 before
  the change and 5.12:1 after it.
- Confirm the pilot-report and good-first-issue forms render on GitHub.
- Merge two first-time external contributions: legacy `npm ERR!` lines now
  classify as `npm-execution` (#31, closes #26), and Java version mismatches
  classify as the new `gradle-jdk` environment diagnostic (#32, closes #28).

## 2026-12-17 - Answer-engine README and contributor refresh

- Restructure the EN/KO/JA READMEs around a one-sentence definition, an
  at-a-glance fact table, a tool comparison, reusable open-source
  contributions, and question-style FAQ headings.
- Merge the first external pull request (#25), which protects the container and
  live-Actions README claims in all three languages.
- Open four new failure-parser starter issues (#26-#29) after observing their
  current classifier results, and move completed starter tasks to their own list.
- Add a 1280 x 640 social preview image rendered from the hero artwork.

## 2026-09-08 - Release and pilot evidence readiness

- Require pilot reports to record a valid date and bounded runtime description.
- Bound command and artifact evidence, reject unsafe or duplicate artifact
  paths, and require explicit reasons for every `NOT RUN` entry.
- Verify every tracked pilot report in the automated suite.
- Add a `v0.1.0` pre-release metadata contract and enforce it in CI.
- Reconcile the unassigned contributor issue, candidate identity, release
  notes, and open-source application evidence with observed state.

## 2026-09-03 - Human-governed proposal UI

- Add an EN/KO/JA mobile flow for selecting relay-owned evidence, reviewing the
  exact bounded disclosure, explicitly consenting, and rendering structured
  non-executable advice without HTML injection.
- Add explicit terminal-only Actions deletion that removes the owned workspace
  and durable event history together, with an EN/KO/JA irreversible-confirmation UI.
- Route Windows build and Android tool timeout/cancellation through a fixed
  shell-free `taskkill /t /f` process-tree request, retaining direct-child
  TERM/KILL fallback for unavailable platform data.
- Harden the HTTP boundary with strict JSON media types and declared-size
  rejection, source-specific job fields, request correlation, safe static
  `HEAD`/ETag handling, bearer challenges, and explicit health methods.
- Restore keyboard focus after deletion cancellation across local, device, and
  Actions surfaces; expose confirmation expansion state and support Escape.
- Accept standard weak/list/wildcard static validators and add authenticated
  integrity-verifying `HEAD` requests for retained artifacts and evidence.

## 2026-08-26 - Actions evidence finalization

- Keep completed remote runs in `collecting_evidence` until required logs and
  artifacts finish collecting, then publish the true terminal state.
- Publish each retained Actions artifact SHA-256 and re-verify the file before
  download headers, rejecting post-collection changes with HTTP 409.
- Persist bounded public Actions state in the existing append-only event store,
  restore completed runs and artifact downloads after restart, and finalize
  interrupted observations as `needs_attention` without redispatch.
- Add a provider-neutral proposal-only agent core with server-owned evidence
  previews, expiring one-shot consent, bounded concurrency/timeouts, and a
  fail-closed non-executable output schema.

## 2026-08-25 - v0.5 contributor ecosystem foundation

- Publish five bounded starter issues with executable acceptance criteria.
- Strengthen adapter proposals around reuse, fixed contracts, approval points,
  conformance fixtures, and separate live evidence.
- Route suspected vulnerabilities to the private security policy and disable
  unstructured blank issues.
- Link the maintained starter backlog from CONTRIBUTING and every README locale
  without claiming external contributors or adoption.

## 2026-08-25 - v0.3 live hosted evidence

- Add a commit-pinned hosted evidence workflow and exact public-repository
  target catalog.
- Bound artifact-list rechecks after GitHub's observed post-completion
  publication lag without ever retrying dispatch.
- Complete live relay approval, dispatch, polling, log ZIP collection, required
  artifact ZIP collection, and SHA-256 re-download verification in run
  [32813892748](https://github.com/sheryloe/pocketforge-relay/actions/runs/32813892748).
- Keep live cancellation, private repositories, Android SDK, and physical
  devices explicit as `NOT RUN`.

## 2026-08-25 - v0.2 container boundary

- Add an opt-in, digest-pinned container wrapper for fixed preset steps with a
  non-root identity, no network, read-only rootfs, dropped capabilities, and
  bounded CPU, memory, PIDs, and tmpfs.
- Record a clean remote-clone lockfile pilot that passes `npm ci --ignore-scripts`
  and all 145 tests at commit `f19848e`.
- Keep real Docker daemon execution explicit as `NOT RUN`.

## 2026-08-25 - v0.1 lifecycle completion

- Discover completed jobs after a relay restart and retain their bounded logs,
  metadata, artifact manifests, and verified artifact downloads.
- Add an English/Korean/Japanese mobile flow that explicitly deletes one
  terminal job record, workspace, logs, and artifact snapshots together.
- Verify the live mobile flow at 390 x 844 through build, restart recovery, and
  irreversible-delete review without executing the destructive confirmation.

## 2026-08-25 - v0.2 completion candidate

- Finalize valid non-terminal job histories as interrupted during startup.
- Accept protocol-v1 job envelopes and version every job SSE payload.
- Authenticate artifact manifests with an optional dedicated HMAC-SHA256 key.
- Keep container daemon, live Actions, and physical Android evidence explicit
  as `NOT RUN` external gates.

## 2026-08-20

- Added authenticated current-state projection from durable job events.
- The projection is read-only evidence; interrupted process resumption remains `NOT RUN`.

## 2026-08-21

- Added authenticated, explicit deletion for one terminal job event history.
- Running or otherwise non-terminal histories cannot be deleted through this lifecycle API.

## 2026-08-22

- Artifact downloads now use relay-owned, exclusive snapshots created from verified collected bytes.
- Signed manifests and external provenance are still `NOT RUN`.

## 2026-08-23

- Added exclusive schema-versioned artifact manifests bound to repository, ref,
  resolved commit, preset, sizes, media types, and SHA-256 digests.
- These manifests are hashed but not cryptographically signed.

## 2026-08-24

- Local artifact downloads now re-read and hash the stable manifest before
  matching the requested artifact metadata and verifying its bytes.

## 2026-08-25

- Added a strict external Node pilot-report contract and verifier.
- Recorded a clean, commit-pinned `yocto-queue` syntax/FIFO pilot with an
  `index.js` SHA-256. Upstream `npm test` remains explicitly `NOT RUN` because
  the pinned repository has no dependency lockfile.

All notable changes to PocketForge Relay will be recorded in this file.
The project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and intends to use [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
once releases are published.

## [Unreleased]

Nothing yet.

No Git tag or GitHub release is represented by this `Unreleased` section.

## [0.1.2] - 2026-12-30

### Added

- The PWA shows why a job failed, with the fixed diagnostic code.
- `npm-lockfile` diagnostic for out-of-sync lockfiles (#48).
- `gradle-sdk-license` diagnostic for unaccepted Android SDK licenses (#49).
- `npm-out-of-memory` diagnostic for Node.js heap exhaustion (#57).

### Fixed

- Log messages stay aligned when the hour changes width (#50).
- Node.js test runner failures return `npm-test` instead of `npm-unknown`
  (#56).
- A step that exceeds its time limit always fails, with a `*-timeout`
  diagnostic, even if its process exits with code 0.
- Output held open by a background process no longer keeps a timed-out or
  cancelled job running.

## [0.1.1] - 2026-12-28

### Fixed

- Jobs that clone a tag no longer log Git's detached-HEAD advice.
- Log timestamps no longer wrap onto two lines in 12-hour locales (#41).

### Changed

- The service worker cache name follows the release version.

## [0.1.0] - 2026-12-21

### Added

- Authenticated protocol-v1 capability discovery with strict built-in adapter
  descriptors and explicit disabled states.
- Bounded append-only job event logs with authenticated history reads that
  remain available after relay restart.
- Fixed, non-reflective npm, Android Gradle, and CMake failure diagnostics in
  failed job state and build summaries, including a `gradle-jdk` diagnostic
  for Java version mismatches.
- Collection-time SHA-256 digests in local artifact state and authenticated
  download response headers.
- Pre-download identity, metadata, and SHA-256 verification that rejects changed
  local artifacts before response headers are sent.
- Mobile-first installable PWA for starting and observing allowlisted build jobs.
- Bearer-authenticated API, Server-Sent Events, per-job workspaces, and
  authenticated artifact downloads.
- Bounded waiting and completed-job retention with a bundled zero-dependency
  demonstration project.
- Node.js, Android Gradle, and CMake preset definitions.
- Optional, disabled-by-default GitHub Actions dispatch with exact target/ref
  allowlists, expiring one-shot approval, bounded observation, cancellation of
  adapter-owned runs, and authenticated ZIP evidence downloads.
- Optional, disabled-by-default Android device evidence with action-owned APK
  snapshots, exact device binding, one-shot approval, install/launch/log/crash/
  screenshot collection, authenticated evidence downloads, restart recovery,
  and explicit evidence deletion.
- English, Korean, and Japanese PWA catalogs with browser-language selection,
  an explicit selector, offline caching, and locale-only persistence.
- English, Korean, and Japanese README editions with automated structural and
  link-parity checks.
- Architecture, protocol, configuration, threat-model, contribution, and
  verification documentation.

### Fixed

- Legacy `npm ERR!` log lines classify as `npm-execution` instead of
  `npm-unknown`.
- Quiet metadata text (job sources, presets, times, log timestamps, artifact
  digests) now meets the WCAG AA 4.5:1 contrast ratio on every panel surface.

### Security

- Strict validation for repository URLs, Git refs, configuration values, and
  artifact paths.
- Child-process environment allowlisting and defensive log-secret redaction.
- Admission limits, process cancellation, and graceful asynchronous shutdown.
- Windows SDK batch-wrapper metacharacter rejection and fixed-argument process
  invocation without accepting client-supplied commands.
- GitHub credential and signed-download URL redaction, server-owned workspaces,
  exclusive downloads, and cancellation ownership checks.
- Canonically contained APK snapshots outside job workspaces, SHA-256 and signer
  binding, opaque device identifiers, HMAC-authenticated evidence manifests,
  symlink rejection, and verification before every download or deletion.
- Android approval secrets held only in memory and a PWA consent step that
  discloses log, crash, and full-screen capture before device mutation.

### Verification boundary

- The bundled demonstration and automated test suite have local verification
  records in [`docs/VERIFICATION.md`](docs/VERIFICATION.md).
- The Actions and Android core/API/PWA contracts are covered by local automated
  tests, but live GitHub dispatch and real Android execution remain separate
  integration claims.
- External GitHub cloning and one live GitHub Actions dispatch/evidence-download
  path have dated `PASS` records in [`docs/VERIFICATION.md`](docs/VERIFICATION.md).
  Live Actions cancellation and private-repository access remain `NOT RUN`.
- A real Android SDK/JDK build, physical-device installation/launch, runtime log
  or crash capture, and screenshots remain `NOT RUN`.
- The process runner is not a hardened sandbox and is limited to trusted
  repositories and trusted networks.

[Unreleased]: https://github.com/sheryloe/pocketforge-relay/compare/v0.1.2...HEAD
[0.1.2]: https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2
[0.1.1]: https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1
[0.1.0]: https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0
