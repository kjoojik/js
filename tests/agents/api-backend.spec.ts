import { loadAgentConfig, resolveUrl } from '../support/config';
import { expect, skipIfAgentUnavailable, test } from '../support/agentTest';

const config = loadAgentConfig();

test.describe('API Backend Flow Agent @agent:api-backend', () => {
  skipIfAgentUnavailable('api-backend');

  test('configuration has API endpoints', () => {
    test.skip(config.api.endpoints.length === 0, 'Add api.endpoints[] to the test-agent config.');
    expect(config.api.endpoints.length).toBeGreaterThan(0);
  });

  for (const endpoint of config.api.endpoints) {
    test(`${endpoint.method} ${endpoint.name}`, async ({ request }, testInfo) => {
      const response = await request.fetch(resolveUrl(endpoint.path), {
        method: endpoint.method,
        headers: endpoint.headers,
        data: endpoint.body
      });

      expect(endpoint.expectedStatus).toContain(response.status());

      await testInfo.attach(`${endpoint.name}-response.txt`, {
        body: Buffer.from(await response.text()),
        contentType: response.headers()['content-type'] ?? 'text/plain'
      });
    });
  }
});
