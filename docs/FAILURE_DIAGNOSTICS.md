# Failure Diagnostics

Failed npm, Android Gradle, and CMake preset jobs include a fixed diagnostic:

```json
{
  "tool": "npm",
  "category": "dependency",
  "code": "npm-dependency",
  "summary": "npm could not resolve or download a dependency."
}
```

The classifier reads only the relay's already-redacted, bounded job log and
returns fixed strings. It does not copy a matched line, path, token, package
name, or repository content into the diagnostic. Unknown output becomes a
tool-specific `*-unknown` execution failure.

When `npm ci` reports that the lockfile is out of sync with `package.json`,
the relay returns `npm-lockfile` in the `configuration` category. An `npm error code EUSAGE`
line alone still returns `npm-execution`.

When Node stops with `JavaScript heap out of memory`, the relay returns
`npm-out-of-memory` in the `environment` category, also when an `npm error`
line follows.

When a step runs longer than `STEP_TIMEOUT_MS`, the job fails with `npm-timeout`,
`gradle-timeout`, `cmake-timeout`, or `runner-timeout` for the bundled demo.
This result depends on the time limit alone. Log content and the exit code of
the stopped process do not change it.

The PWA shows a failed job's category as one sentence in English, Korean, or
Japanese, followed by the fixed code and the relay's error message.

Current categories cover common dependency, environment, test, configuration,
compile/link, and generic execution signatures. A classification is navigation
evidence, not a root-cause proof: maintainers must review the underlying
sanitized log. The relay does not automatically retry, edit source, or invoke an
AI provider from a diagnostic.
