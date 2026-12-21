# Release Readiness Checklist

This checklist gated the first GitHub release. `v0.1.0` was published on
2026-12-21 as an annotated tag on `5a9c635` and a
[GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0). A version field alone is not a Git tag
or published GitHub release.

## Status vocabulary

- `PASS`: executed for the candidate commit and the expected result was
  observed.
- `FAIL`: executed for the candidate commit and the expected result was not
  observed.
- `NOT RUN`: not executed for the candidate commit; include the reason.

Candidate checklist updated: 2026-12-21. Commands, immutable SHAs, run links,
and artifact digests are recorded in [`VERIFICATION.md`](VERIFICATION.md).

## 1. Candidate identity and repository state

- [x] Record candidate version: PASS (`0.1.0`)
- [x] Record full candidate commit SHA: PASS. The code candidate is
  `9fd2ed713d827084c9aad89778616595479e4270` (184 tests locally;
  [Actions run 50742757616](https://github.com/sheryloe/pocketforge-relay/actions/runs/50742757616)).
  The tag targets the documentation-only merge commit that follows it, after
  its own GitHub Actions run passes.
- [x] Confirm the working tree is clean: PASS
- [x] Confirm the readiness branch base and `origin/main` agree: PASS
  (`07bdaec560f8e362c51f1038e5844c0cae0711a6` on 2026-12-21)
- [x] Review every candidate diff for secrets and unrelated files: PASS
- [x] Confirm version, changelog, tag, and release title will agree: PASS
  (`0.1.0`, intended `v0.1.0`; changelog remains `Unreleased` until approval)

## 2. Automated and local verification

- [x] Clean dependency installation: PASS
- [x] `npm run check`: PASS
- [x] `npm test`: PASS (184 passed, 0 failed in a fresh local no-hardlinks clone
  of `main` commit `07bdaec` on 2026-12-21, and 184 passed again on `9fd2ed7`
  after the external diagnostic fixes merged)
- [x] `npm run verify:release`: PASS (`v0.1.0` metadata and unpublished
  boundaries agree)
- [x] Bundled demo from stopped server to downloaded artifact: PASS
- [x] Invalid configuration exits before startup: PASS
- [x] Graceful shutdown with active and queued work: PASS (automated contract)
- [x] Focused GitHub Actions core, HTTP, and PWA tests: PASS
- [x] Focused Android adapter, runtime, HTTP, recovery, deletion, and PWA tests:
  PASS
- [x] English/Korean/Japanese catalog and README parity tests: PASS
- [x] Final `git diff --check`: PASS

For each item, record the command, exit code, timestamp, environment, and
evidence path or URL in [`VERIFICATION.md`](VERIFICATION.md).

## 3. Security and operating boundary

- [x] No arbitrary user text becomes a shell command: PASS
- [x] Child-process environment allowlist test passes: PASS
- [x] Token and defensive secret-redaction tests pass: PASS
- [x] Queue, timeout, workspace, log, and artifact limits pass: PASS
- [x] Artifact path traversal and symlink checks pass: PASS
- [x] Actions approvals are single-use and cancellation is adapter-owned: PASS
- [x] Actions credential, signed URL, workspace, and absolute-path omission tests
  pass: PASS
- [x] Android configuration is disabled by default and rejects partial or weak
  secret configuration: PASS
- [x] Android APK snapshot, exact device binding, and one-shot approval tests
  pass: PASS
- [x] Android action-store recovery rejects linked, escaping, unexpected, or
  tampered entries: PASS
- [x] Android evidence downloads re-verify HMAC/digests and explicit deletion
  rejects unsafe paths: PASS
- [x] Approval secrets are absent from public state, DOM, URLs, logs, and browser
  storage: PASS
- [x] `SECURITY.md`, threat model, configuration, and README warnings agree: PASS
- [x] Release notes state that the runner is not a hardened sandbox: PASS
- [x] Release notes restrict use to trusted repositories and networks: PASS

## 4. User and contributor experience

- [x] Quick start works from a clean checkout: PASS
- [x] PWA layout is inspected in an in-app Chromium browser: PASS (390 x 844,
  idle, connected, and with restored and newly launched demo jobs)
- [x] English, Korean, and Japanese UI states are inspected at mobile width with
  no horizontal overflow: PASS (document and viewport width both 390 px; no
  element outside the viewport in any locale)
- [x] Locale selection persists across refresh while approval secrets do not:
  PASS (the selected locale survived a reload; `localStorage` held only
  `pocketforge.locale` and `sessionStorage` held only the tab-scoped bearer
  token. Approval flows were disabled, so approval-secret absence relies on the
  automated contract.)
- [x] Android privacy disclosure and explicit evidence-deletion confirmation are
  reviewed in every supported language: PASS (automated contract)
- [x] Keyboard, focus, labels, contrast, and touch targets are reviewed: PASS
  after one fix. Tab order reached the first eight controls with a visible
  outline or focus ring; no unlabeled input or nameless button was found; icon
  buttons carry accessible names. Quiet metadata text measured 3.31:1 and was
  raised to at least 5.12:1 across all sampled visible text. The language
  segment buttons (38 px) and job refresh button (34 px) meet the WCAG 2.2 AA
  24 px target minimum but not the 44 px recommendation.
- [x] Contribution and security-reporting links resolve: PASS
- [x] Pilot and good-first-issue forms render in GitHub: PASS (all four forms
  appear in the template chooser; the pilot and good-first-issue forms render
  their required fields. Nothing was submitted.)
- [x] Repository description has no typo and describes the control-plane scope:
  PASS
- [x] Topics, license, homepage, and issue settings are reviewed: PASS

## 5. GitHub release evidence

- [x] GitHub Actions run for the candidate commit concludes successfully: PASS
- [x] Workflow URL and immutable candidate SHA are recorded: PASS
- [x] Release notes are derived from the `Unreleased` changelog entries: PASS
- [x] License and known limitations appear in the release notes: PASS
- [x] Annotated tag and GitHub release are created only after all blocking gates
  pass: PASS (tag object `fab033c`, target `5a9c635`, after
  [Actions run 50743766825](https://github.com/sheryloe/pocketforge-relay/actions/runs/50743766825))
- [x] Published assets are downloaded again and their digests checked: PASS
  (source tarball `0010370703006648...`, zip `3e53308118753554...`; the tarball
  matches `git archive v0.1.0` file for file)

Do not create a tag or GitHub release while this checklist is being drafted.
Those are explicit external writes and belong to the final, approved release
step.

## 6. Integration claims kept separate

These checks are not required to describe the v0.1 orchestration spine, but
their status must be prominent. They cannot be inferred from unit tests.

- [x] External GitHub repository cloned end to end: PASS
- [x] Live GitHub Actions dispatch and conclusion polling: PASS
- [x] Artifact downloaded from the identified workflow run: PASS
- [ ] Real Android Gradle build with SDK/JDK: `NOT RUN`
- [ ] Physical Android device authorized and identified: `NOT RUN`
- [ ] APK installed and launched on that device: `NOT RUN`
- [ ] Runtime logs or crash result captured and sanitized: `NOT RUN`
- [ ] Screenshot captured with participant consent: `NOT RUN`
- [ ] Real project-specific CMake build: `NOT RUN`

Until an item passes, release notes and demonstrations must say `NOT RUN`, not
"supported", "integrated", or "verified".

## 7. Pilot launch

- [ ] Open no more than the three slots defined in
  [`PILOT_PROGRAM.md`](PILOT_PROGRAM.md): `NOT RUN`
- [ ] Confirm the participant has accepted the trust and privacy boundaries:
  `NOT RUN`
- [ ] Confirm public evidence contains no secrets or private paths: `NOT RUN`
- [ ] Measure actual acknowledgement and triage times separately from response
  targets: `NOT RUN`
- [ ] Link every accepted report to a decision, commit, or follow-up issue:
  `NOT RUN`

## Release decision

Release only when all blocking sections 1-5 are `PASS` or have a documented,
reviewed exception. Section 6 may remain `NOT RUN` for the initial orchestration
release, but every such limitation must be stated. The Android segment in
[`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) remains prohibited until all relevant device
checks in section 6 are `PASS`.
