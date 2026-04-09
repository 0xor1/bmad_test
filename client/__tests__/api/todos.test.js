import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../../src/api/todos.js';

const NETWORK_ERROR = 'Unable to connect to the server. Please check that the backend is running.';

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('fetchTodos', () => {
  it('returns data array on success', async () => {
    const mockTodos = [{ id: 1, description: 'Test', completed: false }];
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ data: mockTodos }),
    });

    const result = await fetchTodos();
    expect(result).toEqual(mockTodos);
  });

  it('throws network error when server is unreachable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(fetchTodos()).rejects.toThrow(NETWORK_ERROR);
  });

  it('throws server error message on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ error: { message: 'DB connection lost', code: 'SERVER_ERROR' } }),
    });

    await expect(fetchTodos()).rejects.toThrow('DB connection lost');
  });
});

describe('createTodo', () => {
  it('returns created todo on success', async () => {
    const mockTodo = { id: 1, description: 'New', completed: false };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 201,
      json: () => Promise.resolve({ data: mockTodo }),
    });

    const result = await createTodo('New');
    expect(result).toEqual(mockTodo);
    expect(fetch).toHaveBeenCalledWith('/api/todos', expect.objectContaining({ method: 'POST' }));
  });

  it('throws network error when server is unreachable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(createTodo('New')).rejects.toThrow(NETWORK_ERROR);
  });
});

describe('updateTodo', () => {
  it('returns updated todo on success', async () => {
    const mockTodo = { id: 1, description: 'Test', completed: true };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ data: mockTodo }),
    });

    const result = await updateTodo(1, true);
    expect(result).toEqual(mockTodo);
  });

  it('throws error message from server on failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ error: { message: 'Todo not found', code: 'NOT_FOUND' } }),
    });

    await expect(updateTodo(999, true)).rejects.toThrow('Todo not found');
  });
});

describe('deleteTodo', () => {
  it('resolves on successful delete (204)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 204,
    });

    await expect(deleteTodo(1)).resolves.toBeUndefined();
  });

  it('throws network error when server is unreachable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(deleteTodo(1)).rejects.toThrow(NETWORK_ERROR);
  });
});
