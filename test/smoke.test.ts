import path from 'path';
import jwt from 'jsonwebtoken';
import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app';

const config = { port: 0, logDir: path.join(__dirname, '..', 'var', 'logs'), sessionSecret: 'test-secret' };

describe('smoke', () => {
  it('reports health', async () => {
    const res = await buildApp(config).inject({ method: 'GET', url: '/healthz' });
    expect(res.statusCode).toBe(200);
  });

  it('returns the signed-in advisor', async () => {
    const token = jwt.sign({ sub: 'adv-7', dealerId: 'D-100', role: 'advisor' }, config.sessionSecret, { audience: 'service-portal' });
    const res = await buildApp(config).inject({ method: 'GET', url: '/v1/me', headers: { authorization: `Bearer ${token}` } });
    expect(res.json()).toMatchObject({ sub: 'adv-7', dealerId: 'D-100' });
  });
});
