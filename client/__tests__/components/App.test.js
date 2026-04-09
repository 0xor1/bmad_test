import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import App from '../../src/App.vue';

// Mock the API module
vi.mock('../../src/api/todos.js', () => ({
  fetchTodos: vi.fn(),
  createTodo: vi.fn(),
  updateTodo: vi.fn(),
  deleteTodo: vi.fn(),
}));

const { fetchTodos, createTodo, updateTodo, deleteTodo } = await import('../../src/api/todos.js');

beforeEach(() => {
  vi.resetAllMocks();
});

describe('App loading and empty states', () => {
  it('shows loading state initially', () => {
    fetchTodos.mockReturnValue(new Promise(() => {}));
    const wrapper = mount(App);

    expect(wrapper.find('.app__loading').text()).toBe('Loading todos...');
    expect(wrapper.find('.app__empty').exists()).toBe(false);
  });

  it('shows empty state when no todos exist', async () => {
    fetchTodos.mockResolvedValue([]);
    const wrapper = mount(App);
    await flushPromises();

    expect(wrapper.find('.app__loading').exists()).toBe(false);
    expect(wrapper.find('.app__empty').text()).toBe('No todos yet. Add one above!');
  });

  it('shows todo list when todos exist', async () => {
    fetchTodos.mockResolvedValue([
      { id: 1, description: 'Test todo', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
    ]);
    const wrapper = mount(App);
    await flushPromises();

    expect(wrapper.find('.todo-list').exists()).toBe(true);
    expect(wrapper.text()).toContain('Test todo');
  });

  it('hides loading state after fetch completes', async () => {
    fetchTodos.mockResolvedValue([]);
    const wrapper = mount(App);

    expect(wrapper.find('.app__loading').exists()).toBe(true);
    await flushPromises();
    expect(wrapper.find('.app__loading').exists()).toBe(false);
  });
});

describe('Optimistic create', () => {
  it('shows todo immediately before server responds', async () => {
    fetchTodos.mockResolvedValue([]);
    let resolveCreate;
    createTodo.mockReturnValue(new Promise((r) => { resolveCreate = r; }));

    const wrapper = mount(App);
    await flushPromises();

    // Submit a new todo
    await wrapper.find('input').setValue('New todo');
    await wrapper.find('form').trigger('submit');
    await wrapper.vm.$nextTick();

    // Todo appears immediately (optimistic)
    expect(wrapper.text()).toContain('New todo');

    // Server responds
    resolveCreate({ id: 1, description: 'New todo', completed: false, createdAt: '2026-04-09T10:00:00.000Z' });
    await flushPromises();

    expect(wrapper.text()).toContain('New todo');
  });

  it('reverts and shows error when create fails', async () => {
    fetchTodos.mockResolvedValue([]);
    createTodo.mockRejectedValue(new Error('Network error'));

    const wrapper = mount(App);
    await flushPromises();

    await wrapper.find('input').setValue('Doomed todo');
    await wrapper.find('form').trigger('submit');
    await flushPromises();

    // Todo should be reverted
    expect(wrapper.text()).not.toContain('Doomed todo');
    // Error should be displayed
    expect(wrapper.find('.error-message').text()).toContain('Network error');
  });
});

describe('Optimistic toggle', () => {
  it('toggles completion immediately before server responds', async () => {
    fetchTodos.mockResolvedValue([
      { id: 1, description: 'Test', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
    ]);
    let resolveUpdate;
    updateTodo.mockReturnValue(new Promise((r) => { resolveUpdate = r; }));

    const wrapper = mount(App);
    await flushPromises();

    // Toggle the checkbox
    await wrapper.find('input[type="checkbox"]').setValue(true);
    await wrapper.vm.$nextTick();

    // Should show completed state immediately
    expect(wrapper.find('.todo-item--completed').exists()).toBe(true);

    resolveUpdate({ id: 1, description: 'Test', completed: true, createdAt: '2026-04-09T10:00:00.000Z' });
    await flushPromises();
  });

  it('reverts toggle and shows error on failure', async () => {
    fetchTodos.mockResolvedValue([
      { id: 1, description: 'Test', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
    ]);
    updateTodo.mockRejectedValue(new Error('Update failed'));

    const wrapper = mount(App);
    await flushPromises();

    await wrapper.find('input[type="checkbox"]').setValue(true);
    await flushPromises();

    // Should revert to uncompleted
    expect(wrapper.find('.todo-item--completed').exists()).toBe(false);
    expect(wrapper.find('.error-message').text()).toContain('Update failed');
  });
});

describe('Optimistic delete', () => {
  it('removes todo immediately before server responds', async () => {
    fetchTodos.mockResolvedValue([
      { id: 1, description: 'Delete me', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
    ]);
    let resolveDelete;
    deleteTodo.mockReturnValue(new Promise((r) => { resolveDelete = r; }));

    const wrapper = mount(App);
    await flushPromises();

    await wrapper.find('.todo-item__delete').trigger('click');
    await wrapper.vm.$nextTick();

    // Todo should be gone immediately
    expect(wrapper.text()).not.toContain('Delete me');

    resolveDelete();
    await flushPromises();
  });

  it('reverts delete and shows error on failure', async () => {
    fetchTodos.mockResolvedValue([
      { id: 1, description: 'Keep me', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
    ]);
    deleteTodo.mockRejectedValue(new Error('Delete failed'));

    const wrapper = mount(App);
    await flushPromises();

    await wrapper.find('.todo-item__delete').trigger('click');
    await flushPromises();

    // Should revert — todo reappears
    expect(wrapper.text()).toContain('Keep me');
    expect(wrapper.find('.error-message').text()).toContain('Delete failed');
  });
});

describe('Error dismissal', () => {
  it('clears error when dismiss button is clicked', async () => {
    fetchTodos.mockRejectedValue(new Error('Server down'));
    const wrapper = mount(App);
    await flushPromises();

    expect(wrapper.find('.error-message').exists()).toBe(true);

    await wrapper.find('.error-message__dismiss').trigger('click');

    expect(wrapper.find('.error-message').exists()).toBe(false);
  });
});
