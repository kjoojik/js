import { loadAgentConfig } from '../support/config';
import { expect, runUiFlow, skipIfAgentUnavailable, skipIfEmpty, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('E2E Critical Path Agent @agent:e2e-critical-path', () => {
  skipIfAgentUnavailable('e2e-critical-path');

  test('configuration has critical flows', () => {
    skipIfEmpty(config.flows, 'Add flows[] to the test-agent config to run critical path tests.');
    expect(config.flows.length).toBeGreaterThan(0);
  });

  for (const flow of config.flows) {
    test(`${flow.name}`, async ({ page }, testInfo) => {
      await runUiFlow(page, flow, testInfo);
      await expect(page).not.toHaveTitle(/404|500|error/i);
    });
  }
});
