# JS Project Proposal

This repository is currently a clean starting point for a JavaScript project.
A useful first direction is to build a small, testable "link preview card"
utility: a package and demo page that take a URL and render Open Graph-style
metadata as a shareable preview.

## Why this idea

- It is small enough to bootstrap quickly, but realistic enough to need
  parsing, validation, UI states, tests, and documentation.
- It creates a clear path from a utility package to a browser demo.
- It leaves room for future features such as API integration, caching, and
  accessibility improvements.

## Proposed MVP

1. Create a JavaScript/TypeScript project with linting, formatting, and tests.
2. Implement a metadata model for title, description, image, site name, and URL.
3. Build a reusable preview-card renderer with loading, error, and empty states.
4. Add fixture-based tests for common metadata combinations.
5. Document installation, development commands, and extension points.

## Suggested initial structure

```text
src/
  metadata/
    normalizeMetadata.ts
  preview-card/
    PreviewCard.ts
tests/
  metadata/
  preview-card/
examples/
  browser-demo/
```

## First implementation steps

```sh
npm init
npm install --save-dev typescript vitest eslint prettier
```

After the tooling is in place, the first code change should define the metadata
schema and tests. That gives the UI work a stable contract and keeps the project
easy to validate as it grows.
