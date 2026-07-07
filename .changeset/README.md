# Changesets

This folder is used by @changesets/cli to manage versioning and changelogs.

## How to create a changeset

Run: npx changeset add

Then select:
- major: breaking changes
- minor: new features
- patch: bug fixes

On merge to main, the release CI will publish to npm automatically.
