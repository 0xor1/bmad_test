import { getConnection } from './connection.js';

function toCamelCase(row) {
  return {
    id: row.id,
    description: row.description,
    completed: Boolean(row.completed),
    createdAt: row.created_at,
  };
}

export async function createTodo(description) {
  const conn = await getConnection();
  try {
    const result = await conn.query(
      'INSERT INTO todos (description) VALUES (?)',
      [description]
    );
    const [todo] = await conn.query(
      'SELECT * FROM todos WHERE id = ?',
      [result.insertId]
    );
    return toCamelCase(todo);
  } finally {
    conn.release();
  }
}

export async function getAllTodos() {
  const conn = await getConnection();
  try {
    const rows = await conn.query('SELECT * FROM todos ORDER BY created_at DESC');
    return rows.map(toCamelCase);
  } finally {
    conn.release();
  }
}

export async function updateTodo(id, completed) {
  const conn = await getConnection();
  try {
    const result = await conn.query(
      'UPDATE todos SET completed = ? WHERE id = ?',
      [completed, id]
    );
    if (result.affectedRows === 0) return null;
    const [todo] = await conn.query('SELECT * FROM todos WHERE id = ?', [id]);
    return toCamelCase(todo);
  } finally {
    conn.release();
  }
}

export async function deleteTodo(id) {
  const conn = await getConnection();
  try {
    const result = await conn.query('DELETE FROM todos WHERE id = ?', [id]);
    return result.affectedRows > 0;
  } finally {
    conn.release();
  }
}
