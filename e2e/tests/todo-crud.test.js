import { test, expect } from '@playwright/test';

// Helper to clean up all todos before each test
async function deleteAllTodos(request) {
  const res = await request.get('/api/todos');
  if (!res.ok()) return;
  const body = await res.json();
  const data = body.data || [];
  for (const todo of data) {
    await request.delete(`/api/todos/${todo.id}`);
  }
}

test.beforeEach(async ({ request }) => {
  await deleteAllTodos(request);
});

test.describe('CRUD flow', () => {
  test('create a todo, verify it appears, mark complete, verify visual change, delete it, verify removal', async ({ page }) => {
    await page.goto('/');

    // Should show empty state
    await expect(page.locator('.app__empty')).toBeVisible();

    // Create a todo
    await page.fill('input[type="text"]', 'Buy groceries');
    await page.click('button:has-text("Add")');

    // Todo appears in the list
    await expect(page.locator('.todo-item')).toHaveCount(1);
    await expect(page.locator('.todo-item__description')).toHaveText('Buy groceries');

    // Mark it complete
    await page.click('input[type="checkbox"]');

    // Visual change — completed class applied
    await expect(page.locator('.todo-item--completed')).toHaveCount(1);

    // Unmark it (undo)
    await page.click('input[type="checkbox"]');
    await expect(page.locator('.todo-item--completed')).toHaveCount(0);

    // Delete the todo
    await page.click('button:has-text("Delete")');

    // Todo is removed, empty state returns
    await expect(page.locator('.todo-item')).toHaveCount(0);
    await expect(page.locator('.app__empty')).toBeVisible();
  });

  test('create multiple todos and verify they all appear', async ({ page }) => {
    await page.goto('/');

    const descriptions = ['First task', 'Second task', 'Third task'];

    for (const desc of descriptions) {
      await page.fill('input[type="text"]', desc);
      await page.click('button:has-text("Add")');
    }

    await expect(page.locator('.todo-item')).toHaveCount(3);

    for (const desc of descriptions) {
      await expect(page.locator(`.todo-item__description:has-text("${desc}")`)).toBeVisible();
    }
  });
});

test.describe('Persistence', () => {
  test('created todo survives page refresh', async ({ page }) => {
    await page.goto('/');

    // Create a todo
    await page.fill('input[type="text"]', 'Persistent todo');
    await page.click('button:has-text("Add")');
    await expect(page.locator('.todo-item__description')).toHaveText('Persistent todo');

    // Refresh the page
    await page.reload();

    // Todo is still there
    await expect(page.locator('.todo-item')).toHaveCount(1);
    await expect(page.locator('.todo-item__description')).toHaveText('Persistent todo');
  });

  test('completion state persists across refresh', async ({ page }) => {
    await page.goto('/');

    // Create and complete a todo
    await page.fill('input[type="text"]', 'Complete me');
    await page.click('button:has-text("Add")');
    await page.click('input[type="checkbox"]');
    await expect(page.locator('.todo-item--completed')).toHaveCount(1);

    // Refresh
    await page.reload();

    // Still completed
    await expect(page.locator('.todo-item--completed')).toHaveCount(1);
  });

  test('deleted todo does not reappear after refresh', async ({ page }) => {
    await page.goto('/');

    // Create and delete a todo
    await page.fill('input[type="text"]', 'Delete me');
    await page.click('button:has-text("Add")');
    await expect(page.locator('.todo-item')).toHaveCount(1);

    await page.click('button:has-text("Delete")');
    await expect(page.locator('.todo-item')).toHaveCount(0);

    // Refresh
    await page.reload();

    // Still gone
    await expect(page.locator('.todo-item')).toHaveCount(0);
    await expect(page.locator('.app__empty')).toBeVisible();
  });
});

test.describe('Input validation', () => {
  test('prevents creating a todo with empty input', async ({ page }) => {
    await page.goto('/');

    await page.click('button:has-text("Add")');

    // Error message appears
    await expect(page.locator('.todo-input__error')).toHaveText('Description is required');

    // No todo created
    await expect(page.locator('.todo-item')).toHaveCount(0);
  });

  test('clears validation error when typing', async ({ page }) => {
    await page.goto('/');

    // Trigger error
    await page.click('button:has-text("Add")');
    await expect(page.locator('.todo-input__error')).toBeVisible();

    // Type valid text
    await page.fill('input[type="text"]', 'Valid');
    await expect(page.locator('.todo-input__error')).not.toBeVisible();
  });
});

test.describe('Timestamps', () => {
  test('each todo displays a creation timestamp', async ({ page }) => {
    await page.goto('/');

    await page.fill('input[type="text"]', 'Timestamped todo');
    await page.click('button:has-text("Add")');

    await expect(page.locator('.todo-item__timestamp')).toBeVisible();
    // Timestamp should contain some text (locale-dependent format)
    const text = await page.locator('.todo-item__timestamp').textContent();
    expect(text.length).toBeGreaterThan(0);
  });
});
