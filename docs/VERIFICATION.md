# MVP Verification Record

Artifact manifests are deterministic JSON evidence with SHA-256 integrity and
optional dedicated-key HMAC-SHA256 authentication. HMAC proves possession of
the configured relay key, not public-key signer identity or external provenance.

Initial record: 2026-08-13

Latest automated rerun: 2026-12-21

Latest publication: `v0.1.0` on 2026-12-21

## Ten-unit release-readiness batch

Tested source commit:
`c050451dd9e5a36fc0e9b916d06f39cdb42774d0`

The committed readiness branch ran:

```powershell
npm.cmd run check
npm.cmd run verify:release
npm.cmd run verify:pilot -- docs/pilot-reports/2026-08-25-pocketforge-lockfile.json
npm.cmd run verify:pilot -- docs/pilot-reports/2026-08-25-yocto-queue.json
npm.cmd test
git diff --check
```

- Syntax checks: PASS
- Pre-release metadata agreement for `v0.1.0`: PASS
- Both tracked pilot-report contracts: PASS
- Automated tests: 184 passed, 0 failed
- Clean working tree before this evidence-only record: PASS
- Fresh no-hardlinks local clone at readiness commit `26208a4c`: dependency
  installation, syntax checks, release contract, 184 tests, and clean status
  passed
- Public branch push, GitHub Actions for this batch, PR review, merge, remote
  clean clone, annotated tag, GitHub pre-release, and asset re-download:
  `NOT RUN` pending separate external actions and approvals

## v0.1.0 candidate rerun on 2026-12-21

Tested source commit:
`07bdaec560f8e362c51f1038e5844c0cae0711a6` (`main` after PR #30)

Environment: Windows 11, Node.js v24.15.0.

The commit was cloned with `--no-hardlinks` into a new temporary directory:

```powershell
npm ci --ignore-scripts
npm run check
npm run verify:release
npm test
git diff --check
```

- Clean dependency installation: PASS (0 vulnerabilities)
- Syntax checks: PASS
- Release contract: PASS (`v0.1.0`)
- Automated tests: 184 passed, 0 failed
- `git diff --check` and clean status after verification: PASS

The clean clone then started the real server from a stopped state. Health
returned 200, an unauthenticated job list returned 401, and protocol-v1 job
`5c316542-91bd-4679-abc7-c0b201b7be38` succeeded with exit code 0. Every
authenticated download returned 200 and its manifest digest, `X-Artifact-SHA256`
header, and downloaded-file SHA-256 matched:

- `build-summary.json`:
  `d565e29196d142e5f705efec26c261f8ef32fc670d884ef463f474db75e8f586`
- `build-report.json`:
  `4a76d01bb117f96e51e2235b6c481c540da4136fc498e8f24fc557d75d820136`
- `index.html`:
  `ea5a345a753193de032169b4ec3a1d6620233e326c17d2fa873818454d4034ff`

A second demo job launched from the PWA also succeeded.

Browser review at 390 x 844 in an in-app Chromium browser:

- English, Korean, and Japanese: document width 390 px, no element outside the
  viewport, idle and with job history: PASS
- Locale persisted across reload; `localStorage` held only `pocketforge.locale`;
  `sessionStorage` held only the tab-scoped bearer token; the token never
  appeared in the URL: PASS
- Keyboard: the first eight tab stops showed a visible outline or focus ring:
  PASS
- Labels: 0 unlabeled inputs, 0 nameless buttons, 0 images without `alt`: PASS
- Text contrast over 109 visible text elements per locale: `FAIL` at first
  (23 quiet metadata elements at 3.31-3.91:1). After `--quiet` changed from
  `#65738e` to `#8693ae` and log timestamps and the empty console hint used it,
  the minimum became 5.12:1 in every locale: PASS
- Touch targets: language segments 38 px and job refresh 34 px, above the
  WCAG 2.2 AA 24 px minimum and below the 44 px recommendation

GitHub issue forms were opened while signed in as the maintainer. The chooser
lists the adapter, bug, good-first-issue, and pilot forms, and the pilot and
good-first-issue forms rendered their required fields. Nothing was submitted.

After PR #33 and the two external diagnostic fixes (PRs #31 and #32) merged,
`main` at `9fd2ed713d827084c9aad89778616595479e4270` passed `npm run check`,
the release contract, and 184 tests locally, and GitHub Actions run
[50742757616](https://github.com/sheryloe/pocketforge-relay/actions/runs/50742757616)
passed for that exact commit.

## v0.1.2 publication on 2026-12-30

- Tag target: `068e69159674f74c04765cf2c227498574efeab0` (PR #61 merge). Its
  tree is identical to the tested PR head `06d0e2d`, and GitHub Actions run
  [52657674802](https://github.com/sheryloe/pocketforge-relay/actions/runs/52657674802)
  passed for that exact commit before tagging.
- Annotated tag object: `c08e8eff5c3260efe375fa7bae0a3ad24eed0b1e`
- GitHub release: [https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2), not a draft and not a pre-release.
- Re-downloaded source archives:
  - `v0.1.2.tar.gz`, 2438351 bytes:
    `46313eb15a9a0bd5a5141c5689a590e958106a8fbfaeda59756d41a1632376e3`
  - `v0.1.2.zip`, 2499744 bytes:
    `16ab5298884bce2999c0de8a4c969dea0dfb818baf4e70760085ea2882115426`
- Both extracted archives and `git -c core.autocrlf=false archive v0.1.2` were
  identical across all 118 files.

## v0.1.2 candidate self-pilot on 2026-12-30

Relays running the `0.1.2` candidate `2a963d7921e5207f7e408924f9cc8e1eabe29afd`
on Windows cloned that same commit from the public GitHub branch
`release/v0.1.2`. This is a self-pilot, not an independent external pilot.

- `npm run check`, `npm run verify:release` (`v0.1.2` candidate), and the local
  test suite: PASS (199 passed, 1 Linux-only test skipped)
- `npm-test` preset, job `57c18809-38d0-43e4-9ce5-00ca9b7815a0`: PASS. The
  resolved commit matched, and the same 199 tests passed inside the job
  workspace.
- `npm-test` preset with `STEP_TIMEOUT_MS=6000`, job
  `fa32de78-c6b9-4e71-a121-e62be63ea41e`: failed as expected with
  `Run tests timed out after 6000 ms.` and `npm-timeout`.
- `npm-build` preset, job `381a6448-322f-4085-98ae-5c95949fc4c8`: failed as
  expected, because this repository has no build script.
- `build-summary.json` re-download digests for all three jobs: PASS
- Job history written before the version bump: PASS. Six older jobs were
  listed and restored, and all of their artifacts matched their digests.
- `/api/health` reports `0.1.2`: PASS
- Tag and GitHub release: not created

## Step timeouts and failure reasons on 2026-12-30

- Local relay job with `STEP_TIMEOUT_MS=6000`: PASS. An `npm-test` job for tag
  `v0.1.1` was stopped at the limit, ended as `failed` with
  `Run tests timed out after 6000 ms.` and `npm-timeout`, and kept both in its
  history. No relay or test process was left running on the Windows host.
- A step that exits with code 0 while a background process holds its output:
  PASS. It now fails as a timeout; before the change it counted as successful.
- PWA at 390 x 844 in English, Korean, and Japanese: PASS. A live failing
  `npm-build` job and earlier failed jobs showed a reason and code, succeeded
  jobs showed none, and there was no horizontal overflow.
- An installed PWA on a physical phone is `NOT RUN`.

## External PRs #56 and #57 on 2026-12-30

The diffs were read before workflow approval, and GitHub Actions passed for
each head commit. Both PRs added tests at the same place, so `main` was merged
into the #57 branch and both sets of tests were kept. Actions passed again for
that commit (`aebd6bbed7f95ed513cf0b5a9d9ee11a41c50f9e`), and
[Actions run 52643906119](https://github.com/sheryloe/pocketforge-relay/actions/runs/52643906119) passed for the merged
`main` commit `bb635678c49c126d7022632fbf8c78d21ed26743`.

- `npm run check`, `npm run verify:release`, and 194 tests on Windows: PASS
- PR #56: PASS. The log of a real failing `node --test` run was classified as
  `npm-test`; it returned `npm-unknown` before the change.
- PR #57: PASS. Node.js was run out of memory with a 24 MB heap limit, exited
  with code 134, and its log was classified as `npm-out-of-memory`.

Both logs were captured outside the relay and passed to the classifier. A full
relay job that fails this way is `NOT RUN`.

## External PRs #48, #49, and #50 on 2026-12-29

The diffs were read before workflow approval. GitHub Actions then passed for
each head commit, and the three were trial-merged locally on Windows. The
merged `main` commit `49bf1625f25f1ec97542ae4e3220feb249ce9d25` has the same
tree, and [Actions run 52456060862](https://github.com/sheryloe/pocketforge-relay/actions/runs/52456060862) passed for it.

- `npm run check`, `npm run verify:release`, and 191 tests on the combined
  tree: PASS
- PR #48: PASS. A real `npm ci` run against a deliberately out-of-sync lockfile
  exited with code 1, and its log was classified as `npm-lockfile`. Dependency,
  missing-script, and test failures kept their earlier codes.
- PR #49: PASS on sample log lines. The SDK location, JDK, and dependency
  samples kept their earlier codes. A real Gradle license failure is
  `NOT RUN`, because this host has no Android SDK.
- PR #50 at 390 x 844: PASS. Messages started at the same x position for
  9:59:59, 10:00:00, and 22:34:01 in English, Korean, and Japanese, in the
  default monospace font, Consolas, and Courier New. Times stayed on one line
  with no horizontal overflow.

## v0.1.1 publication on 2026-12-28

- Tag target: `73ec039f08157f3d184aacba05f354a1078f891f` (PR #43 merge). Its
  tree is identical to the tested PR head `a4e68ea`, and GitHub Actions run
  [52222451819](https://github.com/sheryloe/pocketforge-relay/actions/runs/52222451819)
  passed for that exact commit before tagging.
- Annotated tag object: `bb62a701ebb20f80b407f82c0ce333d575f9f50d`
- GitHub release: [https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.1), not a draft and not a pre-release.
- Re-downloaded source archives:
  - `v0.1.1.tar.gz`, 2431172 bytes:
    `f4a9dd26ada70b5da5b643b158ce067b2c1c77c0b106872618069cd8a7f5ba79`
  - `v0.1.1.zip`, 2491287 bytes:
    `cd19d09ad1b1c9a32771869f1cd68a3f65c18f8c3448da50b6f9086ae2224854`
- The extracted tarball and `git -c core.autocrlf=false archive v0.1.1` were
  identical across all 117 files, and the zip held the same 117 files.

## v0.1.1 candidate self-pilot on 2026-12-28

A relay running the `0.1.1` candidate `49b769eb09848127d80474932661e27ca6d3552b`
on Windows with Node.js cloned that same commit from the public GitHub branch
`release/v0.1.1`. This is a self-pilot, not an independent external pilot.

- `npm run check`, `npm run verify:release` (`v0.1.1` candidate), and 187 local
  tests: PASS
- `npm-test` preset, job `7b8aaf67-a147-4169-b62e-75f8e57d433c`: PASS. The
  resolved commit matched, `npm ci` and 187 of 187 tests passed inside the job
  workspace, and the log contained no detached-HEAD advice.
- `npm-build` preset, job `d64ca092-aca6-4084-b5f1-09ed8060a68c`: failed as
  expected, because this repository has no build script. The relay reported
  `Missing script: "build"` in the log, exit code 1, and `npm-execution`.
- `build-summary.json` re-download digests for both jobs: PASS
  (`4e9e5bc08fe91a69460dfc8bc135da1a2eca769ec1d60bf8b23f7b1e25eff569` and
  `3eb716aab7861e9a6a75eda444d955716ba57436d576d9d75b8a01c68a425849`)
- Job history written before the version bump: PASS. Two older jobs were
  listed and restored, and all four of their artifacts matched their digests.
- PWA and `/api/health` report `0.1.1`: PASS
- Tag and GitHub release: not created at the time of this run

## Log timestamp review on 2026-12-23

External PR #41 was checked out at `5fa4711` and served by a local relay on
Windows. The review filled the visible console with rows in the app's own DOM
structure, using 22:34:01 and 09:34:01 formatted for each locale and including
a 400-character unbroken message.

- `npm run check`, `npm run verify:release`, and 186 tests: PASS
- 390 x 844 with the previous column rule: `FAIL`. Times wrapped onto two
  lines in English and Korean, and stayed on one line in Japanese.
- 390 x 844 with PR #41: PASS. Times stayed on one line in English, Korean,
  and Japanese, in both the default monospace font and Consolas, with no
  horizontal overflow in the console or page.
- 1280 px wide with PR #41, default font: PASS in all three languages.
- Physical phone browser: `NOT RUN`

## Real CMake build attempt on 2026-12-21

A fresh clone of `main` at `637b2d35b981fbfd890e37b392c4581a1ac5a73d` ran the
relay with `CMAKE_GENERATOR=MinGW Makefiles` and submitted one protocol-v1
`cmake-release` job for the public repository `jarro2783/cxxopts` at tag
`v3.1.1` (resolved commit `eb787304d67ec22f7c3a184ee8b4c481d04357fd`).

- Clone and commit resolution: PASS
- Configure step: `FAIL`. `cmake` exited with `3221226505` (`0xC0000409`)
  before printing any output, and the relay classified it as `cmake-unknown`.
- The relay is not the cause. The same configure command crashed identically
  when run directly from PowerShell with the full user environment, with the
  `MinGW Makefiles`, `Ninja`, and default generators. The host's CMake is the
  pre-release `4.2.0-rc1`.
- The failed job still returned its `build-summary.json`, and its download
  digest matched.

A real project-specific CMake build therefore remains `NOT RUN` as a `PASS`
claim. It needs a host with a stable CMake release.

## README demo recording on 2026-12-21

`docs/assets/demo.gif` (390 x 844, 20.2 s, 2,091,309 bytes) was recorded from a
fresh `--no-hardlinks` clone of tag `v0.1.0`
(`5a9c635b505c9ab9a3ed2b62e93557e35a2ff297`).

- Preflight on that clone: `npm ci --ignore-scripts` (0 vulnerabilities),
  `npm run check`, `npm run verify:release`, and 184 tests: PASS
- The relay started with a fresh random token and an empty data directory on
  `127.0.0.1`. Headless Microsoft Edge with English UI fonts emulated a
  390 x 844 mobile viewport over the Chrome DevTools Protocol and captured each
  frame; the GIF was assembled from those frames without editing their content.
- Recorded job `488984c1` went from running to `succeeded` and returned
  `build-summary.json`, `build-report.json`, and `index.html`.
- After recording, the URL contained no token, `localStorage` held only
  `pocketforge.locale`, `sessionStorage` held only the tab-scoped token, and
  the token never appeared in page markup; the token field shows only masked
  characters.
- Tap circles and the closing evidence card were drawn onto the frames. The
  card states `PWA → bundled demo → artifacts: PASS` and
  `Android device loop: NOT RUN`, following [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md).

This proves the local browser flow at phone size. It does not prove an
installed phone PWA, cross-device LAN access, or any Android device step.

## v0.1.0 publication on 2026-12-21

- Tag target: `5a9c635b505c9ab9a3ed2b62e93557e35a2ff297` (PR #34 merge, docs
  only). GitHub Actions run
  [50743766825](https://github.com/sheryloe/pocketforge-relay/actions/runs/50743766825)
  passed for that exact commit before tagging.
- Annotated tag object: `fab033c01c2e156aea63e65c540db5406b042f29`
- GitHub release: [https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0), not a draft and not a pre-release.
- Re-downloaded source archives:
  - `v0.1.0.tar.gz`, 346181 bytes:
    `0010370703006648365fc082e95266054b53b2cf50943b0cf63d9572d3a551dc`
  - `v0.1.0.zip`, 402834 bytes:
    `3e53308118753554721550e668a6a1732a0d9fd4042054887e4708639c7aaeb8`
- The extracted tarball and `git -c core.autocrlf=false archive v0.1.0` were
  identical across all 115 files (`diff -r` exit 0). The zip comment records
  commit `5a9c635`.

GitHub generates these archives on request, so their bytes may change later
even though the tagged tree does not. Verify the tree, not only the archive
digest.

## v0.1.0 pre-release candidate rerun

Tested source commit:
`26194daa9a2024da5c1962429ecb5dc93eb8bbab`

The commit was cloned with `--no-hardlinks` into a new temporary directory and
verified without reusing the working tree:

```powershell
npm ci --ignore-scripts
npm run check
npm test
git diff --check
```

- Clean dependency installation: PASS (1 package audited, 0 vulnerabilities)
- Syntax checks: PASS
- Automated tests: 164 passed, 0 failed
- Clean checkout status after verification: PASS
- Focused README/PWA accessibility, lifecycle, and localization contracts:
  18 passed, 0 failed
- Actual 390 x 844 browser rerun for this candidate: `NOT RUN`
- Candidate GitHub Actions CI: PASS
  ([PR-head run 33344000191](https://github.com/sheryloe/pocketforge-relay/actions/runs/33344000191),
  [merged-main run 33344072357](https://github.com/sheryloe/pocketforge-relay/actions/runs/33344072357))
- Candidate PR and merge: PASS
  ([PR #19](https://github.com/sheryloe/pocketforge-relay/pull/19), merge commit
  `3f690bd5208b1c8e8f123c11748b0277eb68fd70`)
- GitHub repository metadata review: PASS after correcting the description,
  publishing the documented topics, and setting the README homepage. Apache-2.0,
  public visibility, issues, and `main` as the default branch were re-read.

The clean checkout also ran the server from a stopped state and submitted one
protocol-v1 bundled-demo job. Health returned 200, an unauthenticated job list
returned 401, and job `a655709c-f287-40b4-82cb-9616bfab089c` succeeded with
exit code 0. Every authenticated download returned 200 and its manifest,
`X-Artifact-SHA256` header, and downloaded-file SHA-256 matched:

- `.pocketforge-result/build-summary.json`:
  `dd37771b13c6903d62263160fe364c9ce56d92d99a3f963817bf0d494470ff44`
- `dist/build-report.json`:
  `ff5e014dcaff61844182ce57ba1865edd36bc8e79e658a6376343dffeda90d80`
- `dist/index.html`:
  `2d3b09b6d76d0646a8d0709ace8c3c1fe2a86efa333e83ac9f8d5391fa8a15ac`

## Merged-main publication verification

The merged GitHub `main` commit
`3f690bd5208b1c8e8f123c11748b0277eb68fd70` was cloned from the public remote
into a new directory on 2026-08-31. The clone passed `npm ci --ignore-scripts`
with 0 reported vulnerabilities, `npm run check`, all 164 tests, `git diff
--check`, and clean status.

GitHub Actions run
[33344072357](https://github.com/sheryloe/pocketforge-relay/actions/runs/33344072357)
also completed successfully for that exact merge SHA after the `main` push.

The clean clone then started the real server and submitted one protocol-v1
bundled-demo job. Health returned 200, an unauthenticated job list returned 401,
and job `ae143432-4b5c-4d84-88a7-8928eadac9e8` succeeded with exit code 0.
Every download returned 200 and its manifest, `X-Artifact-SHA256` header, and
downloaded-file SHA-256 matched:

- `.pocketforge-result/build-summary.json`:
  `9e05a1b881edbff0f7d6bdccd321b3b444b6af368fb6b01182d56bd371451a49`
- `dist/build-report.json`:
  `d5f5c856061ca6a94b9eae027279104f8add06c6a603bbeab8173e791915d689`
- `dist/index.html`:
  `c6bf4b93ed267ccaa4d537003f0c217312c95616d9505076356a893497a21b89`

The candidate browser rerun, release tag, GitHub pre-release, and published
asset re-download remain `NOT RUN`.

## Environment

- Node.js: v24.15.0
- npm: 11.12.1
- Git: 2.50.1.windows.1

## Commands

```bash
npm run check
npm test
```

## Result

- Syntax checks: PASS
- Automated tests: 182 passed, 0 failed
- Restart-readable mobile job discovery and recovered artifact download: PASS
- Terminal full-data deletion contract and confirmation UI: PASS
- Destructive deletion click during real-browser inspection: `NOT RUN`
  (confirmation contract was exercised by automated manager/HTTP tests)
- Forced-restart interrupted-history finalization: PASS
- Protocol-v1 request and SSE envelope compatibility: PASS
- Signed and unsigned artifact-manifest verification: PASS
- Docker daemon integration: `NOT RUN` (CLI installed; daemon unavailable)
- Digest-pinned container configuration and fixed-argument boundary tests: PASS
- Non-root, no-network, read-only-rootfs, dropped-capability, no-new-privileges,
  CPU, memory, PID, and tmpfs argument contract: PASS
- Clean remote clone at `f19848e4f9153fc2bc681a6e0c497898b5ddf237`,
  `npm ci --ignore-scripts`, and 145-test upstream self-pilot: PASS
- Focused GitHub Actions core and HTTP integration suite: 31 passed, 0 failed
- Live allowlisted GitHub Actions dispatch and conclusion polling: PASS
  ([run 32813892748](https://github.com/sheryloe/pocketforge-relay/actions/runs/32813892748))
- Live run-log ZIP and required `relay-evidence` ZIP collection: PASS
- Relay evidence re-download SHA-256: PASS
  (`9c0a259c9245689c1548bcd4bb2d41ff525f1dea51510db3a6abc464f6f3eb98`)
- Live GitHub Actions cancellation: `NOT RUN`
- Focused hardening regression suite: 20 of 20 repeated runs passed
- Bundled demo process execution: PASS
- Demo artifact collection: PASS
- HTTP health endpoint: PASS
- Bearer-token rejection and acceptance: PASS
- Repository URL validation: PASS
- Git ref validation: PASS
- Preset source compatibility: PASS
- npm lockfile enforcement: PASS
- Canonical artifact relative paths on Windows: PASS
- Configuration defaults and supported boundaries: PASS
- Malformed and out-of-range configuration rejection: PASS
- Weak user-supplied token rejection: PASS
- Child-process environment allowlist and ambient-secret exclusion: PASS
- Fixed shell-free Windows process-tree termination invocation: PASS
- Failed Windows process-tree helper fallback: PASS
- Real Android SDK/Java grandchild termination: `NOT RUN`
- HTTP JSON media-type and early declared-size rejection: PASS
- Job-field allowlist and demo source-control rejection: PASS
- Static `HEAD`, ETag revalidation, request correlation, bearer challenge, and
  health method contracts: PASS
- Deletion cancellation focus return, ARIA expansion state, and Escape path:
  PASS
- Weak/list/wildcard ETag matching and body-free artifact integrity checks:
  PASS
- Exact relay-token and defensive secret-pattern log redaction: PASS
- Waiting-queue capacity rejection: PASS
- HTTP admission-control status propagation: PASS
- Completed-job retention without active-job or artifact-file deletion: PASS
- Active-child cancellation and asynchronous shutdown completion: PASS
- HTTP test cleanup waits for job finalization: PASS
- Invalid explicit configuration exits before server startup: PASS
- GitHub Actions disabled-by-default and paired configuration validation: PASS
- Authenticated Actions target, approval, run, cancellation, and artifact routes: PASS
- Actions server-owned workspace and public secret/path omission: PASS
- Actions active-run capacity, cancellation, and abort-and-wait shutdown: PASS
- Actions terminal-result deferral until evidence finalization: PASS
- Actions artifact download digest header and pre-header tamper rejection: PASS
- Terminal-only Actions workspace/history deletion and EN/KO/JA confirmation UI: PASS
- Restart-readable Actions state and retained artifact path reconstruction: PASS
- Interrupted Actions restart finalization without redispatch: PASS
- Android device integration disabled-by-default and all-or-none configuration: PASS
- Android tool paths and independent 32-byte secret validation: PASS
- Succeeded-job and APK-only server-side artifact resolution: PASS
- Android public/private device identity separation and exact binding drift checks: PASS
- Action-owned APK snapshot containment, stability, digest, metadata, and signer binding: PASS
- Five-minute one-shot Android approval and physical-device alias mutex: PASS
- Fixed install, package/base-APK, launch epoch, PID/UID, and foreground checks: PASS
- Bounded logcat, crash, and screenshot collection with fail-closed parsing: PASS
- HMAC evidence manifest, retained-file digest verification, and tamper rejection: PASS
- Authenticated device list, prepare, approve, status, evidence, and deletion routes: PASS
- Action-store startup recovery, abandoned-snapshot cleanup, and symlink rejection: PASS
- Android approval-token omission from public state, DOM, and browser storage: PASS
- Android evidence consent, retention disclosure, and explicit deletion PWA flow: PASS
- English/Korean/Japanese catalog key parity and referenced-key coverage: PASS
- Locale-only persistence and offline locale-bundle coverage: PASS
- English/Korean/Japanese README structural and link parity: PASS
- English/Korean/Japanese AI-direction, implementation-boundary, data-consent,
  Actions, and Android claim parity: PASS
- Relative Markdown links in the maintained READMEs and roadmap: PASS
- Five live good-first-issue links and bounded proposal-form contracts: PASS
- External contributor or downstream adapter participation: `NOT RUN`
- Protocol-v1 adapter descriptors and authenticated capability discovery: PASS
- Bounded append-only job history and restart-readable audit events: PASS
- Fixed, non-reflective npm, Gradle, and CMake failure diagnostics: PASS
- Proposal-only provider-neutral adapter and bounded evidence preview: PASS
- Expiring explicit consent, single use, timeout, and structured-output rejection: PASS
- EN/KO/JA mobile proposal preview, consent, and text-only result contract: PASS
- Live external AI provider and model output: `NOT RUN`
- Authenticated proposal-agent status, preview, and approval HTTP contract: PASS
- Disabled-by-default proposal routes and capability state: PASS
- Collection-time local artifact SHA-256 and download digest header: PASS
- Changed local artifact rejection before download response headers: PASS
- Current Android-integrated PWA at 390 x 844 in the Codex in-app browser: PASS
- Bundled demo followed by relay restart and recovered mobile job rendering at
  390 x 844: PASS
- Recovered-job deletion review visible at 390 x 844: PASS
- English/Korean/Japanese live locale switching at 390 x 844: PASS
- English/Korean/Japanese horizontal overflow at 390 x 844: PASS (0 overflowing locales)
- Browser console errors during connection, bundled demo, and locale switching: PASS (0 errors)

## Verified demo outputs

- `dist/index.html`
- `dist/build-report.json`
- `.pocketforge-result/build-summary.json`

## Boundary

The test suite verifies the MVP orchestration path and defensive input checks. A live local server health request also returned `ok: true`. It does not certify the process runner as a hardened sandbox. The trusted-repository warning remains applicable.

Android tests use injected fake `adb`, `apkanalyzer`, and `apksigner` responses
plus temporary local files. They exercise the core, runtime, authenticated HTTP
surface, recovery/deletion paths, and PWA contract without installing Android
tools or mutating a real device. GitHub Actions tests use fake HTTP responses and
temporary local workspaces; they do not contact GitHub.

## Implemented but not exercised in this environment

- End-to-end cloning of an external GitHub repository over the network
- A real Android Gradle build with Android SDK/JDK toolchains
- A real CMake project build with project-specific native toolchains
- Cross-device LAN access from a physical phone
- Live GitHub Actions cancellation and private-repository access
- Real `adb`, `apkanalyzer`, and `apksigner` process execution
- Physical-device discovery and authorization
- APK installation and launch on a physical device
- Physical-device package/digest/PID/UID/foreground verification
- Physical-device logcat, crash, or screenshot collection
- Private-repository access with a least-privilege GitHub credential

These paths require external repositories, credentials, toolchains, or devices
and are **NOT RUN**. They are not represented as verified by the automated test
suite, even where the corresponding adapter, API, and PWA contracts are
implemented.
