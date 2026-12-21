# Good First Issues

These are real, bounded backlog items rather than placeholder contribution
counts. Claim one by commenting with the smallest intended change and the checks
you can run. A maintainer confirms scope before implementation begins.

## Open starter tasks

Opened on 2026-12-17 and assigned on 2026-12-21. Each one adds or fixes a single rule in
[`src/failure-parsers.mjs`](../src/failure-parsers.mjs) with test cases in
`test/failure-parsers.test.mjs`. The current results were observed by running
the classifier on the example log lines in each issue.

| Issue | Small outcome | Primary evidence |
| --- | --- | --- |
| [#27](https://github.com/sheryloe/pocketforge-relay/issues/27) | Add an `npm-missing-script` diagnostic | Failure-parser tests for both npm output forms |
| [#29](https://github.com/sheryloe/pocketforge-relay/issues/29) | Add a `cmake-toolchain` diagnostic for missing compilers or generators | Failure-parser tests; `cmake-dependency` unchanged |

## Completed starter tasks

| Issue | Small outcome | Primary evidence |
| --- | --- | --- |
| [#10](https://github.com/sheryloe/pocketforge-relay/issues/10) | Return keyboard focus after deletion confirmation closes | PWA contract test plus keyboard review |
| [#11](https://github.com/sheryloe/pocketforge-relay/issues/11) | Publish retained SHA-256 on Actions downloads | Authenticated HTTP tests |
| [#12](https://github.com/sheryloe/pocketforge-relay/issues/12) | Validate all existing pilot-report evidence fields | Boundary tests and both recorded reports |
| [#13](https://github.com/sheryloe/pocketforge-relay/issues/13) | Protect container/live-Actions translation claims (external PR #25) | EN/KO/JA semantic marker tests |
| [#14](https://github.com/sheryloe/pocketforge-relay/issues/14) | Keep remote success non-terminal until evidence finalizes | Manager, HTTP, and PWA transition tests |
| [#26](https://github.com/sheryloe/pocketforge-relay/issues/26) | Classify legacy `npm ERR!` lines as `npm-execution` (external PR #31) | Failure-parser tests for both `npm ERR!` and `npm error` |
| [#28](https://github.com/sheryloe/pocketforge-relay/issues/28) | Add a `gradle-jdk` diagnostic for Java version mismatches (external PR #32) | Failure-parser tests; existing Gradle codes unchanged |

All starter tasks preserve the project boundary: no arbitrary shell input, no
invented execution evidence, no log text copied into diagnostics, and no
weakening of approval, data, or artifact verification. Open tasks are
invitations to contribute, not evidence of external
contributors or adoption.
