import fs from 'node:fs';
import path from 'node:path';

export type AgentName =
  | 'e2e-critical-path'
  | 'edge-cases'
  | 'visual-ui'
  | 'api-backend'
  | 'accessibility'
  | 'security-smoke'
  | 'performance-smoke';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface AgentSwitch {
  enabled?: boolean;
}

export interface AppConfig {
  baseUrl?: string;
  name?: string;
}

export interface AccountConfig {
  email?: string;
  password?: string;
  username?: string;
  [key: string]: string | undefined;
}

export interface UiStep {
  action:
    | 'goto'
    | 'click'
    | 'fill'
    | 'press'
    | 'selectOption'
    | 'check'
    | 'uncheck'
    | 'waitForURL'
    | 'expectURL'
    | 'expectVisible'
    | 'expectHidden'
    | 'expectText'
    | 'expectTitle';
  selector?: string;
  path?: string;
  value?: string;
  text?: string;
  timeoutMs?: number;
}

export interface UiFlow {
  name: string;
  description?: string;
  persona?: string;
  steps: UiStep[];
}

export interface EdgeCaseForm {
  name: string;
  path: string;
  submitSelector: string;
  expectedErrorSelector?: string;
  invalidInputs?: Array<{
    selector: string;
    value: string;
  }>;
}

export interface EdgeCaseRoute {
  name: string;
  path: string;
  expectedStatus: number[];
}

export interface ViewportConfig {
  name: string;
  width: number;
  height: number;
}

export interface VisualPage {
  name: string;
  path: string;
  waitForSelector?: string;
}

export interface ApiEndpoint {
  name: string;
  method: HttpMethod;
  path: string;
  expectedStatus: number[];
  headers?: Record<string, string>;
  body?: unknown;
}

export interface AccessibilityPage {
  name: string;
  path: string;
}

export interface ProtectedRouteProbe {
  name: string;
  path: string;
  expectedStatus: number[];
}

export interface XssProbe {
  name: string;
  pathTemplate: string;
  payloads: string[];
}

export interface PerformancePage {
  name: string;
  path: string;
  maxLoadMs?: number;
  maxTransferBytes?: number;
}

export interface TestAgentConfig {
  app: AppConfig;
  accounts: Record<string, AccountConfig>;
  agents: Partial<Record<AgentName, AgentSwitch>>;
  flows: UiFlow[];
  edgeCases: {
    forms: EdgeCaseForm[];
    routes: EdgeCaseRoute[];
  };
  visual: {
    compareSnapshots: boolean;
    threshold: number;
    pages: VisualPage[];
    viewports: ViewportConfig[];
  };
  api: {
    endpoints: ApiEndpoint[];
  };
  accessibility: {
    pages: AccessibilityPage[];
  };
  security: {
    protectedRoutes: ProtectedRouteProbe[];
    xssProbes: XssProbe[];
  };
  performance: {
    pages: PerformancePage[];
  };
}

const defaultConfig: TestAgentConfig = {
  app: {},
  accounts: {},
  agents: {},
  flows: [],
  edgeCases: {
    forms: [],
    routes: []
  },
  visual: {
    compareSnapshots: false,
    threshold: 0.02,
    pages: [],
    viewports: [
      { name: 'desktop', width: 1440, height: 900 },
      { name: 'mobile', width: 390, height: 844 }
    ]
  },
  api: {
    endpoints: []
  },
  accessibility: {
    pages: []
  },
  security: {
    protectedRoutes: [],
    xssProbes: []
  },
  performance: {
    pages: []
  }
};

let cachedConfig: TestAgentConfig | undefined;

export function loadAgentConfig(): TestAgentConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const explicitPath = process.env.TEST_AGENTS_CONFIG;
  const defaultPath = path.resolve(process.cwd(), 'test-agents.config.json');
  const configPath = explicitPath ? path.resolve(process.cwd(), explicitPath) : defaultPath;

  if (!fs.existsSync(configPath)) {
    if (explicitPath) {
      throw new Error(`TEST_AGENTS_CONFIG points to a missing file: ${configPath}`);
    }

    cachedConfig = defaultConfig;
    return cachedConfig;
  }

  const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8')) as Partial<TestAgentConfig>;
  cachedConfig = mergeConfig(parsed);
  return cachedConfig;
}

export function getBaseUrl(config = loadAgentConfig()): string | undefined {
  return process.env.BASE_URL ?? config.app.baseUrl;
}

export function isAgentEnabled(agentName: AgentName, config = loadAgentConfig()): boolean {
  const requestedAgents = process.env.TEST_AGENTS?.split(',')
    .map((agent) => agent.trim())
    .filter(Boolean);

  if (requestedAgents?.length) {
    return requestedAgents.includes(agentName);
  }

  return config.agents[agentName]?.enabled !== false;
}

export function resolveTemplateValue(value: string | undefined, config = loadAgentConfig()): string {
  if (!value) {
    return '';
  }

  return value.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_match, key: string) => {
    const resolved = getByPath(config, key.trim());
    if (resolved === undefined || resolved === null) {
      throw new Error(`Unable to resolve template value "{{${key}}}" in test-agent config`);
    }

    return String(resolved);
  });
}

export function resolveUrl(pathOrUrl: string, config = loadAgentConfig()): string {
  const resolved = resolveTemplateValue(pathOrUrl, config);
  if (/^https?:\/\//i.test(resolved)) {
    return resolved;
  }

  const baseUrl = getBaseUrl(config);
  if (!baseUrl) {
    throw new Error('BASE_URL or app.baseUrl must be configured before resolving relative URLs.');
  }

  return new URL(resolved, baseUrl).toString();
}

function mergeConfig(config: Partial<TestAgentConfig>): TestAgentConfig {
  return {
    ...defaultConfig,
    ...config,
    app: {
      ...defaultConfig.app,
      ...config.app
    },
    accounts: {
      ...defaultConfig.accounts,
      ...config.accounts
    },
    agents: {
      ...defaultConfig.agents,
      ...config.agents
    },
    edgeCases: {
      ...defaultConfig.edgeCases,
      ...config.edgeCases,
      forms: config.edgeCases?.forms ?? defaultConfig.edgeCases.forms,
      routes: config.edgeCases?.routes ?? defaultConfig.edgeCases.routes
    },
    visual: {
      ...defaultConfig.visual,
      ...config.visual,
      pages: config.visual?.pages ?? defaultConfig.visual.pages,
      viewports: config.visual?.viewports ?? defaultConfig.visual.viewports
    },
    api: {
      ...defaultConfig.api,
      ...config.api,
      endpoints: config.api?.endpoints ?? defaultConfig.api.endpoints
    },
    accessibility: {
      ...defaultConfig.accessibility,
      ...config.accessibility,
      pages: config.accessibility?.pages ?? defaultConfig.accessibility.pages
    },
    security: {
      ...defaultConfig.security,
      ...config.security,
      protectedRoutes: config.security?.protectedRoutes ?? defaultConfig.security.protectedRoutes,
      xssProbes: config.security?.xssProbes ?? defaultConfig.security.xssProbes
    },
    performance: {
      ...defaultConfig.performance,
      ...config.performance,
      pages: config.performance?.pages ?? defaultConfig.performance.pages
    },
    flows: config.flows ?? defaultConfig.flows
  };
}

function getByPath(source: unknown, keyPath: string): unknown {
  return keyPath.split('.').reduce<unknown>((current, part) => {
    if (current && typeof current === 'object' && part in current) {
      return (current as Record<string, unknown>)[part];
    }

    return undefined;
  }, source);
}
