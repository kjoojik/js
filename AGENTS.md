# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

This is a Node.js (v22+) JavaScript calculator API using native ES modules. No external framework—just the built-in `node:http` module.

### Key commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server (with watch) | `npm run dev` |
| Start server | `npm start` |
| Lint | `npm run lint` |
| Lint + autofix | `npm run lint:fix` |
| Tests | `npm test` |

### Notes

- The dev server runs on port 3000 by default (override with `PORT` env var).
- Tests use Node.js built-in test runner (`node --test`) — no extra test framework needed.
- ESLint uses the flat config format (`eslint.config.js`).
- The project uses ES modules (`"type": "module"` in package.json).
