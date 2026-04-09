import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TodoItem from '../../src/components/TodoItem.vue';

const activeTodo = { id: 1, description: 'Buy groceries', completed: false, createdAt: '2026-04-09T10:30:00.000Z' };
const completedTodo = { id: 2, description: 'Walk dog', completed: true, createdAt: '2026-04-09T14:00:00.000Z' };

describe('TodoItem', () => {
  it('renders todo description', () => {
    const wrapper = mount(TodoItem, { props: { todo: activeTodo } });
    expect(wrapper.text()).toContain('Buy groceries');
  });

  it('emits toggle with id and true when checking an active todo', async () => {
    const wrapper = mount(TodoItem, { props: { todo: activeTodo } });
    await wrapper.find('input[type="checkbox"]').setValue(true);

    expect(wrapper.emitted('toggle')).toHaveLength(1);
    expect(wrapper.emitted('toggle')[0]).toEqual([1, true]);
  });

  it('emits toggle with id and false when unchecking a completed todo', async () => {
    const wrapper = mount(TodoItem, { props: { todo: completedTodo } });
    await wrapper.find('input[type="checkbox"]').setValue(false);

    expect(wrapper.emitted('toggle')).toHaveLength(1);
    expect(wrapper.emitted('toggle')[0]).toEqual([2, false]);
  });

  it('applies completed class when todo is completed', () => {
    const wrapper = mount(TodoItem, { props: { todo: completedTodo } });
    expect(wrapper.find('.todo-item--completed').exists()).toBe(true);
  });

  it('does not apply completed class when todo is active', () => {
    const wrapper = mount(TodoItem, { props: { todo: activeTodo } });
    expect(wrapper.find('.todo-item--completed').exists()).toBe(false);
  });

  it('emits delete with id when delete button is clicked', async () => {
    const wrapper = mount(TodoItem, { props: { todo: activeTodo } });
    await wrapper.find('.todo-item__delete').trigger('click');

    expect(wrapper.emitted('delete')).toHaveLength(1);
    expect(wrapper.emitted('delete')[0]).toEqual([1]);
  });

  it('renders a formatted creation timestamp', () => {
    const wrapper = mount(TodoItem, { props: { todo: activeTodo } });
    const time = wrapper.find('.todo-item__timestamp');

    expect(time.exists()).toBe(true);
    expect(time.attributes('datetime')).toBe('2026-04-09T10:30:00.000Z');
    // Should contain some human-readable date text (locale-dependent)
    expect(time.text()).toBeTruthy();
  });
});
