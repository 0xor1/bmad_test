const API_BASE = '/api/todos';
const NETWORK_ERROR = 'Unable to connect to the server. Please check that the backend is running.';

async function request(url, options) {
  let res;
  try {
    res = await fetch(url, options);
  } catch {
    throw new Error(NETWORK_ERROR);
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error?.message || 'An unexpected error occurred');
  }
  if (res.status === 204) return undefined;
  const { data } = await res.json();
  return data;
}

export async function fetchTodos() {
  return request(API_BASE);
}

export async function createTodo(description) {
  return request(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description }),
  });
}

export async function updateTodo(id, completed) {
  return request(`${API_BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  });
}

export async function deleteTodo(id) {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
}
