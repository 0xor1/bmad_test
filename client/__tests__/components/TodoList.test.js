import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TodoList from '../../src/components/TodoList.vue';

const todos = [
  { id: 1, description: 'First', completed: false, createdAt: '2026-04-09T10:00:00.000Z' },
  { id: 2, description: 'Second', completed: true, createdAt: '2026-04-09T11:00:00.000Z' },
];

describe('TodoList', () => {
  it('renders a TodoItem for each todo', () => {
    const wrapper = mount(TodoList, { props: { todos } });
    const items = wrapper.findAll('.todo-item');

    expect(items).toHaveLength(2);
    expect(wrapper.text()).toContain('First');
    expect(wrapper.text()).toContain('Second');
  });

  it('forwards toggle event from TodoItem', async () => {
    const wrapper = mount(TodoList, { props: { todos } });

    // Toggle the first (uncompleted) todo
    await wrapper.findAll('input[type="checkbox"]')[0].setValue(true);

    expect(wrapper.emitted('toggle')).toHaveLength(1);
    expect(wrapper.emitted('toggle')[0]).toEqual([1, true]);
  });

  it('forwards delete event from TodoItem', async () => {
    const wrapper = mount(TodoList, { props: { todos } });

    await wrapper.findAll('.todo-item__delete')[0].trigger('click');

    expect(wrapper.emitted('delete')).toHaveLength(1);
    expect(wrapper.emitted('delete')[0]).toEqual([1]);
  });
});
