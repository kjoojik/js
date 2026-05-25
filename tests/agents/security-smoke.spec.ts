import { loadAgentConfig, resolveUrl } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('Security Smoke Agent @agent:security-smoke', () => {
  skipIfAgentUnavailable('security-smoke');

  test('configuration has security probes', () => {
    test.skip(
      config.security.protectedRoutes.length + config.security.xssProbes.length === 0,
      'Add security.protectedRoutes[] or security.xssProbes[] to the test-agent config.'
    );
    expect(config.security.protectedRoutes.length + config.security.xssProbes.length).toBeGreaterThan(
      0
    );
  });

  for (const route of config.security.protectedRoutes) {
    test(`protected route access: ${route.name}`, async ({ request }) => {
      const response = await request.get(resolveUrl(route.path), { maxRedirects: 0 });
      expect(route.expectedStatus).toContain(response.status());
    });
  }

  for (const probe of config.security.xssProbes) {
    for (const [payloadIndex, payload] of probe.payloads.entries()) {
      test(`reflected XSS smoke: ${probe.name} payload ${payloadIndex + 1}`, async ({
        page
      }, testInfo) => {
        const dialogMessages: string[] = [];
        page.on('dialog', async (dialog) => {
          dialogMessages.push(dialog.message());
          await dialog.dismiss();
        });

        const targetPath = probe.pathTemplate.replace(
          /\{\{\s*payload\s*\}\}/g,
          encodeURIComponent(payload)
        );

        await page.goto(targetPath);
        await page.waitForTimeout(500);

        await testInfo.attach(`${probe.name}-payload.txt`, {
          body: Buffer.from(payload),
          contentType: 'text/plain'
        });

        expect(dialogMessages).toEqual([]);
      });
    }
  }
});
