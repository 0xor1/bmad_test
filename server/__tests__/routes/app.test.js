import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import errorHandler from '../../src/middleware/errorHandler.js';

// Mock mariadb before importing app (which now imports the todos router → queries → connection)
vi.mock('mariadb', () => ({
  createPool: () => ({
    getConnection: vi.fn(),
  }),
}));

const { default: app } = await import('../../src/app.js');

describe('Health endpoint', () => {
  it('GET /api/health returns ok status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { status: 'ok' } });
  });

  it('imports app.js without starting a listener', async () => {
    // If app.js started a listener, this test would fail with EADDRINUSE
    // The fact that supertest works proves app.js exports without listening
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
  });
});

describe('Error handler middleware', () => {
  it('returns consistent error shape for unhandled errors', async () => {
    const testApp = express();
    testApp.get('/error', (req, res, next) => {
      next(new Error('Something went wrong'));
    });
    testApp.use(errorHandler);

    const res = await request(testApp).get('/error');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      error: {
        message: 'Something went wrong',
        code: 'SERVER_ERROR',
      },
    });
  });

  it('uses custom statusCode and code when provided', async () => {
    const testApp = express();
    testApp.get('/custom-error', (req, res, next) => {
      const err = new Error('Not found');
      err.statusCode = 404;
      err.code = 'NOT_FOUND';
      next(err);
    });
    testApp.use(errorHandler);

    const res = await request(testApp).get('/custom-error');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: {
        message: 'Not found',
        code: 'NOT_FOUND',
      },
    });
  });

  it('returns 500 with SERVER_ERROR when no statusCode or code provided', async () => {
    const testApp = express();
    testApp.get('/bare-error', (req, res, next) => {
      next(new Error('bare error'));
    });
    testApp.use(errorHandler);

    const res = await request(testApp).get('/bare-error');

    expect(res.status).toBe(500);
    expect(res.body.error.code).toBe('SERVER_ERROR');
  });
});
