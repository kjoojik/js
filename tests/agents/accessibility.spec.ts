import { AxeBuilder } from '@axe-core/playwright';
import { loadAgentConfig } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('Accessibility Agent @agent:accessibility', () => {
  skipIfAgentUnavailable('accessibility');

  test('configuration has accessibility pages', () => {
    test.skip(
      config.accessibility.pages.length === 0,
      'Add accessibility.pages[] to the test-agent config.'
    );
    expect(config.accessibility.pages.length).toBeGreaterThan(0);
  });

  for (const accessibilityPage of config.accessibility.pages) {
    test(`axe scan: ${accessibilityPage.name}`, async ({ page }, testInfo) => {
      await page.goto(accessibilityPage.path);

      const results = await new AxeBuilder({ page }).analyze();

      if (results.violations.length > 0) {
        await testInfo.attach(`${accessibilityPage.name}-axe-violations.json`, {
          body: Buffer.from(JSON.stringify(results.violations, null, 2)),
          contentType: 'application/json'
        });
      }

      expect(results.violations).toEqual([]);
    });
  }
});
