import { loadAgentConfig } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('Performance Smoke Agent @agent:performance-smoke', () => {
  skipIfAgentUnavailable('performance-smoke');

  test('configuration has performance pages', () => {
    test.skip(
      config.performance.pages.length === 0,
      'Add performance.pages[] to the test-agent config.'
    );
    expect(config.performance.pages.length).toBeGreaterThan(0);
  });

  for (const perfPage of config.performance.pages) {
    test(`load budget: ${perfPage.name}`, async ({ page }, testInfo) => {
      let transferBytes = 0;

      page.on('response', (response) => {
        const contentLength = Number(response.headers()['content-length']);
        if (Number.isFinite(contentLength)) {
          transferBytes += contentLength;
        }
      });

      const startedAt = Date.now();
      await page.goto(perfPage.path, { waitUntil: 'load' });
      const wallClockLoadMs = Date.now() - startedAt;

      const navigationTiming = await page.evaluate(() => {
        const [entry] = performance.getEntriesByType('navigation');
        return entry ? entry.toJSON() : undefined;
      });

      await testInfo.attach(`${perfPage.name}-performance.json`, {
        body: Buffer.from(
          JSON.stringify(
            {
              wallClockLoadMs,
              transferBytes,
              navigationTiming
            },
            null,
            2
          )
        ),
        contentType: 'application/json'
      });

      if (perfPage.maxLoadMs !== undefined) {
        expect(wallClockLoadMs).toBeLessThanOrEqual(perfPage.maxLoadMs);
      }

      if (perfPage.maxTransferBytes !== undefined && transferBytes > 0) {
        expect(transferBytes).toBeLessThanOrEqual(perfPage.maxTransferBytes);
      }
    });
  }
});
