# Multi-agent testing framework

To repo contains a configurable Playwright-based framework for testing an application end to end with several focused agents.

## Agents

The orchestrator can run these agents together or separately:

- `e2e-critical-path` - happy-path journeys and core user flows.
- `edge-cases` - invalid forms, missing routes, and boundary states.
- `visual-ui` - desktop/tablet/mobile screenshots and optional snapshot comparison.
- `api-backend` - HTTP status contracts for backend endpoints.
- `accessibility` - axe-core accessibility scans.
- `security-smoke` - protected-route checks and reflected-XSS smoke probes.
- `performance-smoke` - load-time and transfer-size budgets.

## Setup

```bash
npm ci
npm run agents:install
cp test-agents.config.example.json test-agents.config.json
```

Edit `test-agents.config.json` for your app: routes, selectors, users, API endpoints, visual pages, and budgets.

You can provide the app URL either in the config file or through `BASE_URL`:

```bash
BASE_URL=http://localhost:3000 npm run agents
```

## Common commands

```bash
# List available agents
npm run agents:list

# Run all configured agents
BASE_URL=http://localhost:3000 npm run agents

# Run selected agents only
BASE_URL=http://localhost:3000 npm run agents -- --agent e2e-critical-path --agent accessibility

# Use a custom config file
npm run agents -- --config ./config/staging-test-agents.json --base-url https://staging.example.com

# CI mode
npm run agents:ci -- --base-url https://staging.example.com
```

Reports are written to `reports/`:

- `reports/playwright-html/` - Playwright HTML report.
- `reports/playwright-results.json` - machine-readable Playwright result.
- `reports/test-agent-run.json` - orchestrator manifest.
- `reports/test-artifacts/` - screenshots, traces, videos, and attachments.

## Config model

Start from `test-agents.config.example.json`.

Important sections:

- `accounts` - test users available to templates like `{{accounts.standard.email}}`.
- `flows` - reusable UI paths for the E2E critical-path agent.
- `edgeCases.forms` and `edgeCases.routes` - validation and boundary checks.
- `visual.pages` and `visual.viewports` - responsive screenshot coverage.
- `api.endpoints` - backend contract smoke tests.
- `accessibility.pages` - pages scanned with axe-core.
- `security.protectedRoutes` and `security.xssProbes` - basic security smoke coverage.
- `performance.pages` - load and transfer budgets.

## CI

The GitHub Actions workflow validates TypeScript on every push and pull request. If the repository variable `TEST_BASE_URL` is set, CI also installs Chromium and runs all agents against that URL using `test-agents.config.example.json` by default.

For a real project, add a committed non-secret config file such as `config/staging-test-agents.json`, then update the workflow or run command to use it. Keep secrets such as passwords in CI secrets and inject them by generating `test-agents.config.json` during the workflow or by using a safe test account.
