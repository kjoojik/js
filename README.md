# js-proposal-cli

A tiny dependency-free Node.js CLI that answers "zaproponuj cos" with a
focused JavaScript project idea.

## Proposed project

Build a small proposal generator that helps pick a practical JavaScript project
from a curated catalog. Each suggestion includes:

- a short pitch,
- why the idea is worth building,
- an MVP checklist,
- stretch ideas,
- tags for quick filtering.

This keeps the repository small while creating a useful base for future
experiments with CLI UX, persistence, filtering, or generated project briefs.

## Usage

Run a general proposal:

```bash
npm start
```

Pick from one category:

```bash
npm start -- --category automation
```

Use a seed for a stable suggestion:

```bash
npm start -- --seed monday
```

List available categories:

```bash
npm start -- --list-categories
```

## Development

Run tests with the built-in Node.js test runner:

```bash
npm test
```
