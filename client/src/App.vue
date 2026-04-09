<script setup>
import { ref, onMounted } from 'vue'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api/todos.js'
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import ErrorMessage from './components/ErrorMessage.vue'

const todos = ref([])
const isLoading = ref(true)
const error = ref('')

let tempIdCounter = -1

onMounted(async () => {
  try {
    todos.value = await fetchTodos()
  } catch (err) {
    error.value = err.message
  } finally {
    isLoading.value = false
  }
})

async function handleCreate(description) {
  const tempId = tempIdCounter--
  const tempTodo = {
    id: tempId,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
  }

  // Optimistic: add immediately
  todos.value.unshift(tempTodo)

  try {
    const real = await createTodo(description)
    const index = todos.value.findIndex((t) => t.id === tempId)
    if (index !== -1) todos.value[index] = real
  } catch (err) {
    // Revert
    todos.value = todos.value.filter((t) => t.id !== tempId)
    error.value = err.message
  }
}

async function handleToggle(id, completed) {
  const index = todos.value.findIndex((t) => t.id === id)
  if (index === -1) return

  const previous = { ...todos.value[index] }

  // Optimistic: toggle immediately
  todos.value[index] = { ...previous, completed }

  try {
    const updated = await updateTodo(id, completed)
    todos.value[index] = updated
  } catch (err) {
    // Revert
    todos.value[index] = previous
    error.value = err.message
  }
}

async function handleDelete(id) {
  const index = todos.value.findIndex((t) => t.id === id)
  if (index === -1) return

  const previous = todos.value[index]

  // Optimistic: remove immediately
  todos.value.splice(index, 1)

  try {
    await deleteTodo(id)
  } catch (err) {
    // Revert
    todos.value.splice(index, 0, previous)
    error.value = err.message
  }
}
</script>

<template>
  <div class="app">
    <h1>TodoApp</h1>
    <ErrorMessage v-if="error" :message="error" @dismiss="error = ''" />
    <TodoInput @create="handleCreate" />
    <p v-if="isLoading" class="app__loading">Loading todos...</p>
    <TodoList v-else-if="todos.length > 0" :todos="todos" @toggle="handleToggle" @delete="handleDelete" />
    <p v-else class="app__empty">No todos yet. Add one above!</p>
  </div>
</template>

<style scoped>
.app {
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  margin-bottom: 1.5rem;
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-heading);
}

.app__loading,
.app__empty {
  text-align: center;
  padding: 2rem 1rem;
  opacity: 0.6;
}
</style>
