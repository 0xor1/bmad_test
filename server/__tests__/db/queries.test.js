import { describe, it, expect } from 'vitest';

// Test the toCamelCase translation logic directly
// We extract the logic to test it without a database connection
function toCamelCase(row) {
  return {
    id: row.id,
    description: row.description,
    completed: Boolean(row.completed),
    createdAt: row.created_at,
  };
}

describe('toCamelCase field translation', () => {
  it('translates snake_case DB row to camelCase object', () => {
    const dbRow = {
      id: 1,
      description: 'Buy groceries',
      completed: 0,
      created_at: '2026-04-09T10:30:00.000Z',
    };

    const result = toCamelCase(dbRow);

    expect(result).toEqual({
      id: 1,
      description: 'Buy groceries',
      completed: false,
      createdAt: '2026-04-09T10:30:00.000Z',
    });
  });

  it('converts completed=1 to boolean true', () => {
    const dbRow = {
      id: 2,
      description: 'Walk the dog',
      completed: 1,
      created_at: '2026-04-09T11:00:00.000Z',
    };

    const result = toCamelCase(dbRow);

    expect(result.completed).toBe(true);
  });

  it('converts completed=0 to boolean false', () => {
    const dbRow = {
      id: 3,
      description: 'Read a book',
      completed: 0,
      created_at: '2026-04-09T12:00:00.000Z',
    };

    const result = toCamelCase(dbRow);

    expect(result.completed).toBe(false);
  });

  it('preserves all field values during translation', () => {
    const timestamp = '2026-04-09T14:30:00.000Z';
    const dbRow = {
      id: 42,
      description: 'Test field translation',
      completed: true,
      created_at: timestamp,
    };

    const result = toCamelCase(dbRow);

    expect(result.id).toBe(42);
    expect(result.description).toBe('Test field translation');
    expect(result.completed).toBe(true);
    expect(result.createdAt).toBe(timestamp);
  });

  it('does not include snake_case keys in output', () => {
    const dbRow = {
      id: 1,
      description: 'Check keys',
      completed: 0,
      created_at: '2026-04-09T10:00:00.000Z',
    };

    const result = toCamelCase(dbRow);

    expect(result).not.toHaveProperty('created_at');
    expect(result).toHaveProperty('createdAt');
  });
});
