import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';

// Mock the database queries module
vi.mock('../../src/db/queries.js', () => ({
  createTodo: vi.fn(),
  getAllTodos: vi.fn(),
  updateTodo: vi.fn(),
  deleteTodo: vi.fn(),
}));

// Mock mariadb to prevent connection pool initialization
vi.mock('mariadb', () => ({
  createPool: () => ({
    getConnection: vi.fn(),
  }),
}));

const { createTodo, getAllTodos, updateTodo, deleteTodo } = await import('../../src/db/queries.js');
const { default: app } = await import('../../src/app.js');

describe('POST /api/todos', () => {
  it('returns 201 with created todo', async () => {
    const mockTodo = {
      id: 1,
      description: 'Buy groceries',
      completed: false,
      createdAt: '2026-04-09T10:30:00.000Z',
    };
    createTodo.mockResolvedValue(mockTodo);

    const res = await request(app)
      .post('/api/todos')
      .send({ description: 'Buy groceries' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ data: mockTodo });
    expect(createTodo).toHaveBeenCalledWith('Buy groceries');
  });

  it('trims whitespace from description', async () => {
    const mockTodo = {
      id: 2,
      description: 'Trimmed',
      completed: false,
      createdAt: '2026-04-09T10:30:00.000Z',
    };
    createTodo.mockResolvedValue(mockTodo);

    const res = await request(app)
      .post('/api/todos')
      .send({ description: '  Trimmed  ' });

    expect(res.status).toBe(201);
    expect(createTodo).toHaveBeenCalledWith('Trimmed');
  });

  it('returns 400 VALIDATION_ERROR when description is missing', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({});

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Description is required',
        code: 'VALIDATION_ERROR',
      },
    });
  });

  it('returns 400 VALIDATION_ERROR when description is empty string', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ description: '' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Description is required',
        code: 'VALIDATION_ERROR',
      },
    });
  });

  it('returns 400 VALIDATION_ERROR when description is whitespace only', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ description: '   ' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Description is required',
        code: 'VALIDATION_ERROR',
      },
    });
  });
});

describe('GET /api/todos', () => {
  it('returns 200 with array of todos', async () => {
    const mockTodos = [
      { id: 2, description: 'Second', completed: false, createdAt: '2026-04-09T11:00:00.000Z' },
      { id: 1, description: 'First', completed: true, createdAt: '2026-04-09T10:00:00.000Z' },
    ];
    getAllTodos.mockResolvedValue(mockTodos);

    const res = await request(app).get('/api/todos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: mockTodos });
  });

  it('returns 200 with empty array when no todos exist', async () => {
    getAllTodos.mockResolvedValue([]);

    const res = await request(app).get('/api/todos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: [] });
  });
});

describe('PATCH /api/todos/:id', () => {
  it('returns 200 with updated todo when marking complete', async () => {
    const mockTodo = {
      id: 1,
      description: 'Buy groceries',
      completed: true,
      createdAt: '2026-04-09T10:30:00.000Z',
    };
    updateTodo.mockResolvedValue(mockTodo);

    const res = await request(app)
      .patch('/api/todos/1')
      .send({ completed: true });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: mockTodo });
    expect(updateTodo).toHaveBeenCalledWith('1', true);
  });

  it('returns 200 with updated todo when marking active', async () => {
    const mockTodo = {
      id: 1,
      description: 'Buy groceries',
      completed: false,
      createdAt: '2026-04-09T10:30:00.000Z',
    };
    updateTodo.mockResolvedValue(mockTodo);

    const res = await request(app)
      .patch('/api/todos/1')
      .send({ completed: false });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: mockTodo });
  });

  it('returns 404 NOT_FOUND when todo does not exist', async () => {
    updateTodo.mockResolvedValue(null);

    const res = await request(app)
      .patch('/api/todos/999')
      .send({ completed: true });

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: {
        message: 'Todo not found',
        code: 'NOT_FOUND',
      },
    });
  });

  it('returns 400 VALIDATION_ERROR when completed is not a boolean', async () => {
    const res = await request(app)
      .patch('/api/todos/1')
      .send({ completed: 'yes' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Completed must be a boolean',
        code: 'VALIDATION_ERROR',
      },
    });
  });

  it('returns 400 VALIDATION_ERROR when completed is missing', async () => {
    const res = await request(app)
      .patch('/api/todos/1')
      .send({});

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        message: 'Completed must be a boolean',
        code: 'VALIDATION_ERROR',
      },
    });
  });
});

describe('DELETE /api/todos/:id', () => {
  it('returns 204 on successful delete', async () => {
    deleteTodo.mockResolvedValue(true);

    const res = await request(app).delete('/api/todos/1');

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
    expect(deleteTodo).toHaveBeenCalledWith('1');
  });

  it('returns 404 NOT_FOUND when todo does not exist', async () => {
    deleteTodo.mockResolvedValue(false);

    const res = await request(app).delete('/api/todos/999');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: {
        message: 'Todo not found',
        code: 'NOT_FOUND',
      },
    });
  });
});

describe('Rapid sequential operations', () => {
  it('handles multiple concurrent creates without losing any', async () => {
    createTodo.mockReset();
    const descriptions = ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'];
    descriptions.forEach((desc, i) => {
      createTodo.mockResolvedValueOnce({
        id: i + 1,
        description: desc,
        completed: false,
        createdAt: '2026-04-09T10:00:00.000Z',
      });
    });

    const results = await Promise.all(
      descriptions.map((desc) =>
        request(app).post('/api/todos').send({ description: desc })
      )
    );

    results.forEach((res, i) => {
      expect(res.status).toBe(201);
      expect(res.body.data.description).toBe(descriptions[i]);
    });
    expect(createTodo).toHaveBeenCalledTimes(5);
  });

  it('handles mixed create, update, and delete operations concurrently', async () => {
    createTodo.mockResolvedValueOnce({
      id: 10, description: 'New', completed: false, createdAt: '2026-04-09T10:00:00.000Z',
    });
    updateTodo.mockResolvedValueOnce({
      id: 1, description: 'Existing', completed: true, createdAt: '2026-04-09T09:00:00.000Z',
    });
    deleteTodo.mockResolvedValueOnce(true);

    const [createRes, updateRes, deleteRes] = await Promise.all([
      request(app).post('/api/todos').send({ description: 'New' }),
      request(app).patch('/api/todos/1').send({ completed: true }),
      request(app).delete('/api/todos/2'),
    ]);

    expect(createRes.status).toBe(201);
    expect(updateRes.status).toBe(200);
    expect(deleteRes.status).toBe(204);
  });
});
