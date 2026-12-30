const RULES = Object.freeze({
  npm: [
    [/JavaScript heap out of memory/i, 'environment', 'npm-out-of-memory', 'Node ran out of heap memory during the npm build.'],
    [/\b(?:ERESOLVE|EAI_AGAIN|ENOTFOUND|ECONNRESET|ETIMEDOUT)\b/i, 'dependency', 'npm-dependency', 'npm could not resolve or download a dependency.'],
    [/\b(?:not ok|test failed|tests? failed)\b/i, 'test', 'npm-test', 'The npm test command reported a failure.'],
    [/^ℹ[ \t]+fail[ \t]+[1-9]\d*[ \t]*\r?$/m, 'test', 'npm-test', 'The npm test command reported a failure.'],
    [/\bcan only install packages when your package\.json and package-lock\.json\b/i, 'configuration', 'npm-lockfile', 'The npm lockfile is out of sync with package.json.'],
    [/\bnpm (?:ERR!|error\b)/i, 'execution', 'npm-execution', 'npm reported an execution failure.'],
  ],
  gradle: [
    [/(?:not accepted the licen[cs]e agreements|licen[cs]es? (?:have|has) not been accepted)/i, 'environment', 'gradle-sdk-license', 'Android SDK licenses have not been accepted.'],
    [/(?:SDK location not found|ANDROID_HOME|ANDROID_SDK_ROOT)/i, 'environment', 'gradle-android-sdk', 'The Android SDK environment is unavailable or invalid.'],
    [/(?:Could not resolve all|Could not find .*:)/i, 'dependency', 'gradle-dependency', 'Gradle could not resolve a dependency.'],
    [/(?:Unsupported class file major version|invalid source release|requires Java \d+|Java version .* is not supported|Could not determine java version)/i, 'environment', 'gradle-jdk', 'The Java version does not match what this Gradle build requires.'],
    [/(?:Compilation failed|\berror: )/i, 'compile', 'gradle-compile', 'Gradle reported a compilation failure.'],
    [/FAILURE: Build failed/i, 'execution', 'gradle-execution', 'Gradle reported a build failure.'],
  ],
  cmake: [
    [/^[^\r\n]+ failed with exit code (?:3221225477|3221226505)\.\r?$/m, 'environment', 'cmake-tool-crash', 'CMake terminated abnormally during the build step.'],
    [/(?:Could NOT find|Could not find a package configuration file)/i, 'dependency', 'cmake-dependency', 'CMake could not locate a required dependency.'],
    [/(?:fatal error:|undefined reference|unresolved external)/i, 'compile', 'cmake-compile', 'The CMake build reported a compile or link failure.'],
    [/CMake Error/i, 'configuration', 'cmake-configuration', 'CMake reported a configuration failure.'],
  ],
});

export function classifyBuildFailure(presetId, logs = [], { timedOut = false } = {}) {
  const tool = String(presetId || '').startsWith('npm-') ? 'npm'
    : presetId === 'gradle-debug' ? 'gradle'
      : presetId === 'cmake-release' ? 'cmake' : 'runner';
  if (timedOut) return Object.freeze({ tool, category: 'execution', code: `${tool}-timeout`, summary: 'A build step exceeded the relay time limit.' });
  const text = logs.slice(-200).map(entry => String(entry?.message || '').slice(-4096)).join('\n').slice(-128 * 1024);
  for (const [pattern, category, code, summary] of RULES[tool] || []) {
    if (pattern.test(text)) return Object.freeze({ tool, category, code, summary });
  }
  return Object.freeze({ tool, category: 'execution', code: `${tool}-unknown`, summary: 'The build step failed without a recognized diagnostic.' });
}
