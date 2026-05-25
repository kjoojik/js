import { loadAgentConfig } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('Visual UI Agent @agent:visual-ui', () => {
  skipIfAgentUnavailable('visual-ui');

  test('configuration has visual pages', () => {
    test.skip(config.visual.pages.length === 0, 'Add visual.pages[] to the test-agent config.');
    expect(config.visual.pages.length).toBeGreaterThan(0);
  });

  for (const visualPage of config.visual.pages) {
    for (const viewport of config.visual.viewports) {
      test(`${visualPage.name} at ${viewport.name}`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(visualPage.path);

        if (visualPage.waitForSelector) {
          await page.locator(visualPage.waitForSelector).waitFor();
        }

        const screenshotName = `${sanitizeName(visualPage.name)}-${sanitizeName(viewport.name)}.png`;

        if (config.visual.compareSnapshots) {
          await expect(page).toHaveScreenshot(screenshotName, {
            fullPage: true,
            maxDiffPixelRatio: config.visual.threshold
          });
          return;
        }

        await testInfo.attach(screenshotName, {
          body: await page.screenshot({ fullPage: true }),
          contentType: 'image/png'
        });
      });
    }
  }
});

function sanitizeName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
