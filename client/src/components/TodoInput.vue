<script setup>
import { ref } from 'vue'

const emit = defineEmits(['create'])

const description = ref('')
const error = ref('')

function handleSubmit() {
  const trimmed = description.value.trim()
  if (!trimmed) {
    error.value = 'Description is required'
    return
  }
  error.value = ''
  emit('create', trimmed)
  description.value = ''
}

function handleInput() {
  if (error.value && description.value.trim()) {
    error.value = ''
  }
}
</script>

<template>
  <form class="todo-input" @submit.prevent="handleSubmit">
    <div class="todo-input__wrapper">
      <div class="todo-input__row">
        <input
          v-model="description"
          type="text"
          placeholder="What needs to be done?"
          class="todo-input__field"
          :class="{ 'todo-input__field--error': error }"
          @input="handleInput"
        />
        <button type="submit" class="todo-input__button">Add</button>
      </div>
      <p v-if="error" class="todo-input__error">{{ error }}</p>
    </div>
  </form>
</template>

<style scoped>
.todo-input {
  margin-bottom: 1.5rem;
}

.todo-input__wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.todo-input__row {
  display: flex;
  gap: 0.5rem;
}

.todo-input__field {
  flex: 1;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-background);
  color: var(--color-text);
}

.todo-input__field:focus {
  outline: none;
  border-color: var(--color-border-hover);
}

.todo-input__field--error {
  border-color: #e53e3e;
}

.todo-input__error {
  color: #e53e3e;
  font-size: 0.85rem;
  margin: 0;
}

.todo-input__button {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 4px;
  background: var(--vt-c-indigo);
  color: var(--vt-c-white);
  cursor: pointer;
}

.todo-input__button:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .todo-input__field {
    font-size: 16px; /* prevents iOS zoom on focus */
  }

  .todo-input__button {
    padding: 0.75rem 1rem;
    min-height: 44px; /* touch-friendly target */
  }
}
</style>
