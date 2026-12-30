# PocketForge Relay v0.1.2: Clearer Failures

Published as Git tag `v0.1.2` on 2026-12-30 ([GitHub release](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.2)).

PocketForge Relay v0.1.2 is a patch release about failed jobs. It fixes a case
where a step that ran past its time limit could be recorded as succeeded, and
the phone now shows why a job failed. There are no configuration changes, and
job data written by earlier versions stays readable.

## Fixed

- A step that exceeds `STEP_TIMEOUT_MS` always fails. Before this release, a
  step that was still open at the limit counted as successful if its process
  exited with code 0 (#59).
- A timed-out step reports `timed out after N ms` instead of `exit code 1`
  (#59).
- Output held open by a leftover background process no longer keeps a timed-out
  or cancelled job running (#59).
- A failing Node.js test runner returns `npm-test` instead of `npm-unknown`
  (#52, fixed by @9jaDevo in #56).
- Log messages stay aligned when the hour changes width (#46, fixed by
  @qianeric-backup in #50).

## Added

- The PWA shows why a job failed above its log, in English, Korean, and
  Japanese, with the fixed diagnostic code (#60).
- `npm-lockfile` for a `package-lock.json` that is out of sync (#44, added by
  @k48561276-a11y in #48).
- `gradle-sdk-license` for Android SDK licenses that are not accepted (#45,
  added by @qianeric-backup in #49).
- `npm-out-of-memory` for Node.js heap exhaustion (#54, added by @arry043 in
  #57).
- `npm-timeout`, `gradle-timeout`, `cmake-timeout`, and `runner-timeout` for
  steps that exceed the time limit (#59).

## Upgrade

Pull the new version and restart the relay. If the PWA is already open on your
phone, reload it once. If you read `failure.code` from the API, some failures
that used to return an `*-unknown` or `*-execution` code now return one of the
codes above.

## Executed evidence

- 200 automated tests, syntax checks, and the release-metadata contract: `PASS`
- a real relay job stopped at a short time limit ended as failed with
  `npm-timeout`: `PASS`
- the candidate relay cloned its own GitHub branch and ran the test suite
  through the `npm-test` preset: `PASS`
- job history and artifacts written before this version stay readable: `PASS`
- 390 x 844 review of failure reasons in English, Korean, and Japanese: `PASS`

## Known limitations

The earlier limitations still apply:

- The process runner is not a hardened sandbox. Use only trusted repositories
  and trusted networks.
- On Linux and macOS, a detached background process can keep running after its
  job ends.
- Real Docker daemon execution, live GitHub Actions cancellation,
  private-repository access, Android SDK/JDK builds, physical-device runs, and
  the external AI provider path are `NOT RUN`.
- A real project-specific CMake build is `NOT RUN` as a `PASS` claim.

## License

Apache License 2.0. See [`LICENSE`](../LICENSE).

Commands and evidence are recorded in [`VERIFICATION.md`](VERIFICATION.md).
