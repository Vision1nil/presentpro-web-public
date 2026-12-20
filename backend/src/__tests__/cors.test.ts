import { describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { app } from '../index.js';

describe('Browser origin policy', () => {
  it('permits the local frontend during development', async () => {
    const origin = 'http://localhost:3000';
    const res = await request(app).options('/v1/sessions').set('Origin', origin);
    expect(res.status).toBe(204);
    expect(res.headers['access-control-allow-origin']).toBe(origin);
  });

  it('rejects unlisted origins without echoing them', async () => {
    const res = await request(app).get('/health').set('Origin', 'https://example.invalid');
    expect(res.status).toBe(403);
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
    expect(res.body).toEqual({ error: 'Forbidden' });
  });
});
