import fs from 'node:fs/promises';
import { validateReleaseCandidate } from '../src/release-candidate.mjs';

const result = validateReleaseCandidate({
  manifest: JSON.parse(await fs.readFile(new URL('../package.json', import.meta.url), 'utf8')),
  releaseNotes: await fs.readFile(new URL('../docs/RELEASE_NOTES_V0.1.0.md', import.meta.url), 'utf8'),
  changelog: await fs.readFile(new URL('../CHANGELOG.md', import.meta.url), 'utf8'),
});

console.log(`Release ${result.published ? 'publication' : 'candidate'} contract: PASS (${result.tag})`);
