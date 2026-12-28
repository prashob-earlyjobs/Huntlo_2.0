import fs from 'node:fs';
import path from 'node:path';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';

import { createApp, getStaticDir } from '../src/app.js';

describe('Static files', () => {
  const app = createApp();
  const staticDir = getStaticDir();
  const fixtureName = 'static-files-test.txt';
  const fixturePath = path.join(staticDir, fixtureName);

  beforeAll(() => {
    fs.mkdirSync(staticDir, { recursive: true });
    fs.writeFileSync(fixturePath, 'huntlo-static-ok');
  });

  afterAll(() => {
    if (fs.existsSync(fixturePath)) {
      fs.unlinkSync(fixturePath);
    }
  });

  it('serves files from Backend/public at /static', async () => {
    const response = await request(app).get(`/static/${fixtureName}`).expect(200);

    expect(response.text).toBe('huntlo-static-ok');
    expect(response.headers['cross-origin-resource-policy']).toBe('cross-origin');
  });

  it('returns 404 for missing static files', async () => {
    const response = await request(app).get('/static/does-not-exist.png').expect(404);

    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });
});
