import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyBuildFailure } from '../src/failure-parsers.mjs';

test('classifies npm, Gradle, and CMake failures into fixed public diagnostics', () => {
  assert.deepEqual(classifyBuildFailure('npm-build', [{ message: 'npm ERR! code ERESOLVE' }]), {
    tool: 'npm', category: 'dependency', code: 'npm-dependency', summary: 'npm could not resolve or download a dependency.',
  });
  assert.equal(classifyBuildFailure('gradle-debug', [{ message: 'SDK location not found. Define ANDROID_HOME.' }]).code, 'gradle-android-sdk');
  assert.equal(classifyBuildFailure('gradle-debug', [{ message: 'Compilation failed; see the compiler error output.' }]).code, 'gradle-compile');
  assert.equal(classifyBuildFailure('npm-test', [{ message: 'npm ERR! code ELIFECYCLE' }]).code, 'npm-execution');
  assert.equal(classifyBuildFailure('npm-test', [{ message: 'npm error code ELIFECYCLE' }]).code, 'npm-execution');
  assert.equal(classifyBuildFailure('npm-test', [{ message: 'npm ERR! code ERESOLVE' }]).code, 'npm-dependency');
  assert.equal(classifyBuildFailure('gradle-debug', [{ message: 'Unsupported class file major version 65' }]).code, 'gradle-jdk');
  assert.equal(classifyBuildFailure('gradle-debug', [{ message: 'error: invalid source release: 17' }]).code, 'gradle-jdk');
  assert.equal(classifyBuildFailure('cmake-release', [{ message: 'CMake Error: Could NOT find OpenSSL' }]).code, 'cmake-dependency');
  assert.equal(classifyBuildFailure('cmake-release', [{ message: 'fatal error: header.hpp: No such file' }]).code, 'cmake-compile');
});

for (const prefix of ['npm error', 'npm ERR!']) {
  test(`classifies an out-of-sync npm ci lockfile with the ${prefix} prefix`, () => {
    const logs = [
      { message: `${prefix} code EUSAGE` },
      { message: prefix + ' `npm ci` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync.' },
    ];
    assert.deepEqual(classifyBuildFailure('npm-build', logs), {
      tool: 'npm', category: 'configuration', code: 'npm-lockfile', summary: 'The npm lockfile is out of sync with package.json.',
    });
  });
}

test('keeps unrelated npm usage errors generic', () => {
  const logs = [{ message: 'npm error code EUSAGE' }, { message: 'npm error Missing required argument' }];
  assert.equal(classifyBuildFailure('npm-build', logs).code, 'npm-execution');
});

test('reports a timeout ahead of any log content', () => {
  const logs = [{ message: 'npm error code ERESOLVE' }];
  assert.deepEqual(classifyBuildFailure('npm-test', logs, { timedOut: true }), {
    tool: 'npm', category: 'execution', code: 'npm-timeout', summary: 'A build step exceeded the relay time limit.',
  });
  assert.equal(classifyBuildFailure('gradle-debug', [], { timedOut: true }).code, 'gradle-timeout');
  assert.equal(classifyBuildFailure('cmake-release', [], { timedOut: true }).code, 'cmake-timeout');
});

test('returns a fixed fallback without reflecting unknown log content', () => {
  const secret = 'private-path-C:\\customer\\source';
  const result = classifyBuildFailure('npm-test', [{ message: secret }]);
  assert.equal(result.code, 'npm-unknown');
  assert.doesNotMatch(JSON.stringify(result), /customer|private-path/);
  const bounded = classifyBuildFailure('npm-test', [{ message: `npm ERR! code ERESOLVE${'x'.repeat(200_000)}` }]);
  assert.equal(bounded.code, 'npm-unknown');
});

test('classifies unaccepted Android SDK licenses before generic Gradle failures', () => {
  const sample = '> Failed to install the following Android SDK packages as some licences have not been accepted.\n'
    + '> You have not accepted the license agreements of the following SDK components:';
  const expected = {
    tool: 'gradle',
    category: 'environment',
    code: 'gradle-sdk-license',
    summary: 'Android SDK licenses have not been accepted.',
  };
  assert.deepEqual(classifyBuildFailure('gradle-debug', [{ message: sample }]), expected);
  assert.deepEqual(
    classifyBuildFailure('gradle-debug', [{ message: `FAILURE: Build failed with an exception.\n${sample}` }]),
    expected,
  );
});

test('classifies Node.js test runner summary failures as npm-test', () => {
  const expected = {
    tool: 'npm', category: 'test', code: 'npm-test', summary: 'The npm test command reported a failure.',
  };
  const logs = ['✖ adds numbers (1.3961ms)', 'ℹ tests 1', 'ℹ pass 0', 'ℹ fail 1'].map(message => ({ message }));
  assert.deepEqual(classifyBuildFailure('npm-test', logs), expected);
  assert.deepEqual(classifyBuildFailure('npm-test', [{ message: 'ℹ tests 12\r\nℹ fail 10\r\nℹ cancelled 0' }]), expected);
  assert.deepEqual(classifyBuildFailure('npm-test', [{ message: 'not ok 1 - adds numbers' }]), expected);
  assert.deepEqual(classifyBuildFailure('npm-test', [{ message: 'test failed' }]), expected);
});

test('ignores zero failure counts and non-summary log text', () => {
  for (const message of [
    'ℹ fail 0', 'ℹ fail 00', 'fail 10', 'debug: ℹ fail 10',
    'ℹ fail 10 retries', 'ℹ fail 10.2', 'ℹ fail -1', 'other fail 10',
  ]) {
    assert.equal(classifyBuildFailure('npm-test', [{ message }]).code, 'npm-unknown', message);
  }
  assert.equal(classifyBuildFailure('npm-test', [{ message: 'ℹ fail 0' }, { message: 'npm error code EUSAGE' }]).code, 'npm-execution');
  assert.equal(classifyBuildFailure('npm-test', [{ message: 'ℹ fail 10' }, { message: 'npm error code ERESOLVE' }]).code, 'npm-dependency');
  assert.equal(classifyBuildFailure('cmake-release', [{ message: 'ℹ fail 10' }]).code, 'cmake-unknown');
});

test('classifies Node heap exhaustion as an environment failure', () => {
  const sample = 'FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory';
  const expected = {
    tool: 'npm',
    category: 'environment',
    code: 'npm-out-of-memory',
    summary: 'Node ran out of heap memory during the npm build.',
  };
  assert.deepEqual(classifyBuildFailure('npm-build', [{ message: sample }]), expected);
  assert.deepEqual(
    classifyBuildFailure('npm-build', [{ message: sample }, { message: 'npm error code ELIFECYCLE' }]),
    expected,
  );
});

test('classifies crashed CMake processes as cmake-tool-crash', () => {
  const expected = {
    tool: 'cmake',
    category: 'environment',
    code: 'cmake-tool-crash',
    summary: 'CMake terminated abnormally during the build step.',
  };
  for (const code of ['3221226505', '3221225477']) {
    const result = classifyBuildFailure('cmake-release', [{ message: `Configure CMake failed with exit code ${code}.` }]);
    assert.deepEqual(result, expected);
    assert.doesNotMatch(result.summary, new RegExp(code));
  }
  assert.equal(classifyBuildFailure('cmake-release', [{ message: 'Configure CMake failed with exit code 1.' }]).code, 'cmake-unknown');
  assert.equal(classifyBuildFailure('cmake-release', [{ message: 'Note: error value 3221226505 in build output' }]).code, 'cmake-unknown');
});
