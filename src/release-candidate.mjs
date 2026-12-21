const VERSION = /^\d+\.\d+\.\d+$/;
const UNPUBLISHED_NOTES = 'No tag or GitHub release has been created.';
const UNRELEASED_BOUNDARY = 'No Git tag or GitHub release is represented by this `Unreleased` section.';

export function validateReleaseCandidate({ manifest, releaseNotes, changelog }) {
  if (manifest?.name !== 'pocketforge-relay') throw new Error('Release package name must be pocketforge-relay.');
  if (!VERSION.test(manifest.version || '')) throw new Error('Release package version must be semantic x.y.z.');
  if (manifest.private !== false || manifest.license !== 'Apache-2.0') throw new Error('Release package must remain public Apache-2.0 software.');

  const tag = `v${manifest.version}`;
  if (!releaseNotes.startsWith(`# PocketForge Relay ${tag}: `)) throw new Error(`Release notes must start with the ${tag} title.`);
  if (!changelog.includes('## [Unreleased]')) throw new Error('Changelog must retain an Unreleased section.');
  if (!changelog.includes(UNRELEASED_BOUNDARY)) throw new Error('Changelog must preserve the unpublished boundary.');

  const published = releaseNotes.includes(`Published as Git tag \`${tag}\``);
  if (published) {
    if (releaseNotes.includes(UNPUBLISHED_NOTES)) throw new Error('Published notes must not keep the unpublished boundary.');
    if (!changelog.includes(`## [${manifest.version}] - `)) throw new Error(`Changelog must contain a dated ${manifest.version} section once ${tag} is published.`);
  } else if (!releaseNotes.includes(UNPUBLISHED_NOTES)) {
    throw new Error('Candidate notes must preserve the unpublished boundary.');
  }

  return { version: manifest.version, tag, published };
}
