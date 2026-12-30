# Good First Issues

These are real, bounded backlog items rather than placeholder contribution
counts. Claim one by commenting with the smallest intended change and the checks
you can run. A maintainer confirms scope before implementation begins.

## Open starter tasks

#27 and #29 were opened on 2026-12-17 and assigned on 2026-12-21. #39 was
opened on 2026-12-21 from a crash observed while attempting a real CMake
build, and assigned on 2026-12-22. #53 was opened and assigned on
2026-12-29. Each one adds or fixes a single rule in
[`src/failure-parsers.mjs`](../src/failure-parsers.mjs) with test cases in
`test/failure-parsers.test.mjs`; their current results were observed by
running the classifier on the example log lines in each issue.

| Issue | Small outcome | Primary evidence |
| --- | --- | --- |
| [#27](https://github.com/sheryloe/pocketforge-relay/issues/27) | Add an `npm-missing-script` diagnostic | Failure-parser tests for both npm output forms |
| [#29](https://github.com/sheryloe/pocketforge-relay/issues/29) | Add a `cmake-toolchain` diagnostic for missing compilers or generators | Failure-parser tests; `cmake-dependency` unchanged |
| [#39](https://github.com/sheryloe/pocketforge-relay/issues/39) | Classify crashed CMake processes as `cmake-tool-crash` | Failure-parser tests; ordinary non-zero exits unchanged |
| [#53](https://github.com/sheryloe/pocketforge-relay/issues/53) | Classify TypeScript errors as `npm-typescript` | Failure-parser tests with and without a following `npm error` line |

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
| [#38](https://github.com/sheryloe/pocketforge-relay/issues/38) | Keep log timestamps on one line in 12-hour locales (external PR #41) | 390 x 844 review in EN/KO/JA; no console overflow |
| [#44](https://github.com/sheryloe/pocketforge-relay/issues/44) | Classify out-of-sync lockfiles as `npm-lockfile` (external PR #48) | Failure-parser tests for both npm output forms |
| [#45](https://github.com/sheryloe/pocketforge-relay/issues/45) | Classify unaccepted Android SDK licenses as `gradle-sdk-license` (external PR #49) | Failure-parser tests with and without `FAILURE: Build failed` |
| [#46](https://github.com/sheryloe/pocketforge-relay/issues/46) | Align log messages when the hour changes width (external PR #50) | 390 x 844 review in EN/KO/JA; no console overflow |
| [#52](https://github.com/sheryloe/pocketforge-relay/issues/52) | Classify Node.js test runner failures as `npm-test` (external PR #56) | Failure-parser tests; `fail 0` alone does not match |
| [#54](https://github.com/sheryloe/pocketforge-relay/issues/54) | Classify Node.js heap exhaustion as `npm-out-of-memory` (external PR #57) | Failure-parser tests; existing npm codes unchanged |

All starter tasks preserve the project boundary: no arbitrary shell input, no
invented execution evidence, no log text copied into diagnostics, and no
weakening of approval, data, or artifact verification. Open tasks are
invitations to contribute, not evidence of external
contributors or adoption.
