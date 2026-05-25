import { test as base, expect, type Page, type TestInfo } from '@playwright/test';
import {
  type AgentName,
  type UiFlow,
  type UiStep,
  getBaseUrl,
  isAgentEnabled,
  loadAgentConfig,
  resolveTemplateValue
} from './config';

export const test = base;
export { expect };

export function skipIfAgentUnavailable(agentName: AgentName): void {
  const config = loadAgentConfig();

  test.skip(!isAgentEnabled(agentName, config), `${agentName} agent is disabled in config.`);
  test.skip(!getBaseUrl(config), 'Set BASE_URL or app.baseUrl to run application tests.');
}

export function skipIfEmpty<T>(items: T[], reason: string): void {
  test.skip(items.length === 0, reason);
}

export async function runUiFlow(page: Page, flow: UiFlow, testInfo: TestInfo): Promise<void> {
  await test.step(`run flow: ${flow.name}`, async () => {
    for (const [index, step] of flow.steps.entries()) {
      await executeUiStep(page, step, `${flow.name} step ${index + 1}`, testInfo);
    }
  });
}

async function executeUiStep(
  page: Page,
  step: UiStep,
  stepName: string,
  testInfo: TestInfo
): Promise<void> {
  await test.step(stepName, async () => {
    const timeout = step.timeoutMs;

    switch (step.action) {
      case 'goto':
        await page.goto(resolveRequiredPath(step));
        break;
      case 'click':
        await page.locator(resolveRequiredSelector(step)).click({ timeout });
        break;
      case 'fill':
        await page.locator(resolveRequiredSelector(step)).fill(resolveTemplateValue(step.value), {
          timeout
        });
        break;
      case 'press':
        await page.locator(resolveRequiredSelector(step)).press(resolveTemplateValue(step.value), {
          timeout
        });
        break;
      case 'selectOption':
        await page
          .locator(resolveRequiredSelector(step))
          .selectOption(resolveTemplateValue(step.value), { timeout });
        break;
      case 'check':
        await page.locator(resolveRequiredSelector(step)).check({ timeout });
        break;
      case 'uncheck':
        await page.locator(resolveRequiredSelector(step)).uncheck({ timeout });
        break;
      case 'waitForURL':
        await page.waitForURL(resolveTemplateValue(step.value ?? step.path), { timeout });
        break;
      case 'expectURL':
        await expect(page).toHaveURL(new RegExp(resolveTemplateValue(step.value ?? step.path)), {
          timeout
        });
        break;
      case 'expectVisible':
        await expect(page.locator(resolveRequiredSelector(step))).toBeVisible({ timeout });
        break;
      case 'expectHidden':
        await expect(page.locator(resolveRequiredSelector(step))).toBeHidden({ timeout });
        break;
      case 'expectText':
        await expect(page.locator(resolveRequiredSelector(step))).toContainText(
          resolveTemplateValue(step.text ?? step.value),
          { timeout }
        );
        break;
      case 'expectTitle':
        await expect(page).toHaveTitle(new RegExp(resolveTemplateValue(step.text ?? step.value)), {
          timeout
        });
        break;
      default:
        await testInfo.attach('unsupported-step', {
          contentType: 'application/json',
          body: Buffer.from(JSON.stringify(step, null, 2))
        });
        throw new Error(`Unsupported UI step action: ${(step as UiStep).action}`);
    }
  });
}

function resolveRequiredPath(step: UiStep): string {
  if (!step.path) {
    throw new Error(`Step "${step.action}" requires a path.`);
  }

  return resolveTemplateValue(step.path);
}

function resolveRequiredSelector(step: UiStep): string {
  if (!step.selector) {
    throw new Error(`Step "${step.action}" requires a selector.`);
  }

  return resolveTemplateValue(step.selector);
}
