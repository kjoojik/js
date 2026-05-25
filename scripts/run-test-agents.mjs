#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const agents = [
  {
    name: 'e2e-critical-path',
    file: 'tests/agents/e2e-critical-path.spec.ts',
    description: 'Happy-path flows and main user journeys'
  },
  {
    name: 'edge-cases',
    file: 'tests/agents/edge-cases.spec.ts',
    description: 'Invalid inputs, boundary routes, and recovery states'
  },
  {
    name: 'visual-ui',
    file: 'tests/agents/visual-ui.spec.ts',
    description: 'Responsive screenshots and optional visual snapshots'
  },
  {
    name: 'api-backend',
    file: 'tests/agents/api-backend.spec.ts',
    description: 'HTTP status contracts and backend flow checks'
  },
  {
    name: 'accessibility',
    file: 'tests/agents/accessibility.spec.ts',
    description: 'axe-core accessibility scans'
  },
  {
    name: 'security-smoke',
    file: 'tests/agents/security-smoke.spec.ts',
    description: 'Protected routes and reflected-XSS smoke probes'
  },
  {
    name: 'performance-smoke',
    file: 'tests/agents/performance-smoke.spec.ts',
    description: 'Page load and transfer-size budgets'
  }
];

const args = process.argv.slice(2);
const parsed = parseArgs(args);

if (parsed.list) {
  console.log('Available test agents:\n');
  for (const agent of agents) {
    console.log(`- ${agent.name}: ${agent.description}`);
  }
  process.exit(0);
}

const selectedAgents = selectAgents(parsed.agentNames);
const reportsDir = path.join(rootDir, 'reports');
fs.mkdirSync(reportsDir, { recursive: true });

const childEnv = {
  ...process.env,
  TEST_AGENTS: selectedAgents.map((agent) => agent.name).join(',')
};

if (parsed.baseUrl) {
  childEnv.BASE_URL = parsed.baseUrl;
}

if (parsed.configPath) {
  childEnv.TEST_AGENTS_CONFIG = parsed.configPath;
}

if (parsed.ci) {
  childEnv.CI = 'true';
}

const playwrightArgs = [
  'playwright',
  'test',
  ...selectedAgents.map((agent) => agent.file),
  ...(parsed.workers ? ['--workers', parsed.workers] : [])
];

const startedAt = new Date();
const runManifestPath = path.join(reportsDir, 'test-agent-run.json');
writeRunManifest(runManifestPath, {
  status: 'running',
  startedAt: startedAt.toISOString(),
  selectedAgents: selectedAgents.map(({ name, description }) => ({ name, description })),
  baseUrl: childEnv.BASE_URL ?? null,
  configPath: childEnv.TEST_AGENTS_CONFIG ?? null,
  command: ['npx', ...playwrightArgs].join(' ')
});

console.log(`Starting ${selectedAgents.length} test agent(s):`);
for (const agent of selectedAgents) {
  console.log(`- ${agent.name}: ${agent.description}`);
}

if (!childEnv.BASE_URL) {
  console.log('\nBASE_URL is not set. Specs that require a running app will be skipped.');
}

const child = spawn('npx', playwrightArgs, {
  cwd: rootDir,
  env: childEnv,
  stdio: 'inherit'
});

child.on('exit', (exitCode, signal) => {
  const finishedAt = new Date();
  writeRunManifest(runManifestPath, {
    status: exitCode === 0 ? 'passed' : 'failed',
    startedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    selectedAgents: selectedAgents.map(({ name, description }) => ({ name, description })),
    baseUrl: childEnv.BASE_URL ?? null,
    configPath: childEnv.TEST_AGENTS_CONFIG ?? null,
    command: ['npx', ...playwrightArgs].join(' '),
    exitCode,
    signal
  });
  process.exit(exitCode ?? 1);
});

function parseArgs(rawArgs) {
  const parsedArgs = {
    agentNames: [],
    baseUrl: undefined,
    ci: false,
    configPath: undefined,
    list: false,
    workers: undefined
  };

  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];

    if (arg === '--agent') {
      parsedArgs.agentNames.push(...splitCsv(readNextValue(rawArgs, index, arg)));
      index += 1;
      continue;
    }

    if (arg.startsWith('--agent=')) {
      parsedArgs.agentNames.push(...splitCsv(arg.slice('--agent='.length)));
      continue;
    }

    if (arg === '--base-url') {
      parsedArgs.baseUrl = readNextValue(rawArgs, index, arg);
      index += 1;
      continue;
    }

    if (arg.startsWith('--base-url=')) {
      parsedArgs.baseUrl = arg.slice('--base-url='.length);
      continue;
    }

    if (arg === '--config') {
      parsedArgs.configPath = readNextValue(rawArgs, index, arg);
      index += 1;
      continue;
    }

    if (arg.startsWith('--config=')) {
      parsedArgs.configPath = arg.slice('--config='.length);
      continue;
    }

    if (arg === '--workers') {
      parsedArgs.workers = readNextValue(rawArgs, index, arg);
      index += 1;
      continue;
    }

    if (arg.startsWith('--workers=')) {
      parsedArgs.workers = arg.slice('--workers='.length);
      continue;
    }

    if (arg === '--ci') {
      parsedArgs.ci = true;
      continue;
    }

    if (arg === '--list') {
      parsedArgs.list = true;
      continue;
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  return parsedArgs;
}

function selectAgents(requestedNames) {
  if (requestedNames.length === 0) {
    return agents;
  }

  const unknownAgents = requestedNames.filter(
    (requestedName) => !agents.some((agent) => agent.name === requestedName)
  );

  if (unknownAgents.length > 0) {
    throw new Error(`Unknown agent(s): ${unknownAgents.join(', ')}`);
  }

  return agents.filter((agent) => requestedNames.includes(agent.name));
}

function readNextValue(rawArgs, index, flagName) {
  const value = rawArgs[index + 1];
  if (!value || value.startsWith('--')) {
    throw new Error(`${flagName} requires a value.`);
  }

  return value;
}

function splitCsv(value) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function writeRunManifest(filePath, manifest) {
  fs.writeFileSync(filePath, `${JSON.stringify(manifest, null, 2)}\n`);
}
