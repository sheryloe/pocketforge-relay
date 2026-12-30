import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { LOCALES, SUPPORTED_LOCALES } from '../public/locales.js';

const publicDir = path.resolve('public');
const [html, script] = await Promise.all([
  fs.readFile(path.join(publicDir, 'index.html'), 'utf8'),
  fs.readFile(path.join(publicDir, 'app.js'), 'utf8'),
]);

test('local job UI discovers durable projections and opens recovered jobs without SSE', () => {
  assert.match(script, /api\('\/api\/job-history'\)/);
  assert.match(script, /mergeJobs\(jobsPayload\.jobs, historyPayload\.jobs\)/);
  assert.match(script, /listed\?\.recovered \? 'projection' : ''/);
  assert.match(script, /!state\.active\.recovered && !LOCAL_TERMINAL\.has/);
});

test('failed local jobs show a localized reason with the fixed diagnostic code', () => {
  assert.match(html, /id="jobFailure"[^>]*role="status"[^>]*hidden/);
  assert.match(script, /E\.failure\.hidden = job\.status !== 'failed'/);
  assert.match(script, /reason\.textContent = t\(failureKey\(job\)\)/);
  assert.match(script, /\[job\.failure\?\.code, job\.error\]/);
  const parser = readFileSync('src/failure-parsers.mjs', 'utf8');
  const categories = [...parser.matchAll(/'(dependency|environment|test|configuration|compile|execution)', '[a-z]+-/g)].map(match => match[1]);
  for (const kind of [...new Set(categories), 'execution', 'timeout', 'interrupted']) {
    for (const locale of SUPPORTED_LOCALES) assert.ok(LOCALES[locale][`failure.${kind}`], `missing ${locale} failure.${kind}`);
  }
});

test('local job deletion requires a visible irreversible confirmation and fixed decision', () => {
  assert.match(html, /id="jobDeleteConfirm"[^>]*aria-labelledby="jobDeleteHeading"[^>]*hidden/);
  assert.match(html, /id="jobDeleteConfirmButton"[^>]*data-i18n="local\.deleteConfirm"/);
  assert.match(html, /id="jobDeleteButton"[^>]*aria-controls="jobDeleteConfirm"[^>]*aria-expanded="false"/);
  assert.match(script, /method: 'DELETE', body: JSON\.stringify\(\{ decision: 'delete' \}\)/);
  assert.match(script, /state\.jobs = state\.jobs\.filter\(candidate => candidate\.id !== job\.id\)/);
  assert.match(script, /E\.jobDeleteCancel\.onclick = \(\) => \{ E\.jobDeleteConfirm\.hidden = true; E\.jobDelete\.setAttribute\('aria-expanded', 'false'\); E\.jobDelete\.focus/);
  assert.match(script, /E\.jobDeleteConfirm\.hidden = true;\s+E\.jobDelete\.setAttribute\('aria-expanded', 'false'\);/);
});

test('Escape closes the active deletion confirmation through its cancel path', () => {
  assert.match(script, /event\.key !== 'Escape'/);
  for (const pair of ['jobDeleteConfirm, E.jobDeleteCancel','deviceDeleteConfirm, E.deviceDeleteCancel','actionDeleteConfirm, E.actionDeleteCancel']) assert.match(script,new RegExp(pair.replaceAll('.', '\\.')));
  assert.match(script, /event\.preventDefault\(\); open\[1\]\.click\(\)/);
});
