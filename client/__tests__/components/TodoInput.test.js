import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TodoInput from '../../src/components/TodoInput.vue';

describe('TodoInput', () => {
  it('emits create event with trimmed description on submit', async () => {
    const wrapper = mount(TodoInput);
    const input = wrapper.find('input');
    const form = wrapper.find('form');

    await input.setValue('  Buy groceries  ');
    await form.trigger('submit');

    expect(wrapper.emitted('create')).toHaveLength(1);
    expect(wrapper.emitted('create')[0]).toEqual(['Buy groceries']);
  });

  it('clears input after successful submit', async () => {
    const wrapper = mount(TodoInput);
    const input = wrapper.find('input');

    await input.setValue('Buy groceries');
    await wrapper.find('form').trigger('submit');

    expect(input.element.value).toBe('');
  });

  it('does not emit create when input is empty', async () => {
    const wrapper = mount(TodoInput);
    await wrapper.find('form').trigger('submit');

    expect(wrapper.emitted('create')).toBeUndefined();
  });

  it('does not emit create when input is whitespace only', async () => {
    const wrapper = mount(TodoInput);
    await wrapper.find('input').setValue('   ');
    await wrapper.find('form').trigger('submit');

    expect(wrapper.emitted('create')).toBeUndefined();
  });

  it('shows error message when submitting empty input', async () => {
    const wrapper = mount(TodoInput);
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.todo-input__error').text()).toBe('Description is required');
  });

  it('shows error styling on input field when validation fails', async () => {
    const wrapper = mount(TodoInput);
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.todo-input__field--error').exists()).toBe(true);
  });

  it('clears error when user types a valid description', async () => {
    const wrapper = mount(TodoInput);
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.todo-input__error').exists()).toBe(true);

    await wrapper.find('input').setValue('Something valid');

    expect(wrapper.find('.todo-input__error').exists()).toBe(false);
    expect(wrapper.find('.todo-input__field--error').exists()).toBe(false);
  });

  it('clears error after a successful submit', async () => {
    const wrapper = mount(TodoInput);

    // Trigger error first
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.todo-input__error').exists()).toBe(true);

    // Now submit with valid input
    await wrapper.find('input').setValue('Valid todo');
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.todo-input__error').exists()).toBe(false);
  });
});
