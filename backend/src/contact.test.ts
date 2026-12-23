import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from './app.js';

describe('contact API', () => {
  it('rejects invalid contact submissions', async () => {
    const response = await request(createApp())
      .post('/api/contact')
      .send({ name: 'A', email: 'invalid', subject: '', message: 'short' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Please check the submitted fields.');
  });

  it('accepts valid submissions in development mode', async () => {
    const response = await request(createApp())
      .post('/api/contact')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        subject: 'Portfolio',
        message: 'This is a valid test message.',
      });

    expect(response.status).toBe(200);
    expect(response.body.delivered).toBe(false);
  });
});
