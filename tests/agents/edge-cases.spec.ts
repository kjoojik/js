import { loadAgentConfig, resolveTemplateValue, resolveUrl } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('Edge Case Agent @agent:edge-cases', () => {
  skipIfAgentUnavailable('edge-cases');

  test('configuration has edge cases', () => {
    test.skip(
      config.edgeCases.forms.length + config.edgeCases.routes.length === 0,
      'Add edgeCases.forms[] or edgeCases.routes[] to the test-agent config.'
    );
    expect(config.edgeCases.forms.length + config.edgeCases.routes.length).toBeGreaterThan(0);
  });

  for (const form of config.edgeCases.forms) {
    test(`invalid form state: ${form.name}`, async ({ page }) => {
      await page.goto(form.path);

      for (const input of form.invalidInputs ?? []) {
        await page.locator(resolveTemplateValue(input.selector)).fill(resolveTemplateValue(input.value));
      }

      await page.locator(form.submitSelector).click();

      if (form.expectedErrorSelector) {
        await expect(page.locator(form.expectedErrorSelector)).toBeVisible();
      } else {
        await expect(page).not.toHaveURL(/\/(success|complete|done)\b/i);
      }
    });
  }

  for (const route of config.edgeCases.routes) {
    test(`route boundary: ${route.name}`, async ({ request }) => {
      const response = await request.get(resolveUrl(route.path));
      expect(route.expectedStatus).toContain(response.status());
    });
  }
});
