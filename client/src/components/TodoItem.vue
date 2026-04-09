<script setup>
defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle', 'delete'])

function formatDate(isoString) {
  const date = new Date(isoString)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
</script>

<template>
  <li class="todo-item" :class="{ 'todo-item--completed': todo.completed }">
    <input
      type="checkbox"
      :checked="todo.completed"
      class="todo-item__checkbox"
      @change="emit('toggle', todo.id, !todo.completed)"
    />
    <div class="todo-item__content">
      <span class="todo-item__description">{{ todo.description }}</span>
      <time class="todo-item__timestamp" :datetime="todo.createdAt">{{ formatDate(todo.createdAt) }}</time>
    </div>
    <button class="todo-item__delete" @click="emit('delete', todo.id)">Delete</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--color-border);
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item__checkbox {
  cursor: pointer;
}

.todo-item__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.todo-item__description {
  line-height: 1.4;
}

.todo-item__timestamp {
  font-size: 0.75rem;
  opacity: 0.5;
}

.todo-item--completed .todo-item__description {
  text-decoration: line-through;
  opacity: 0.5;
}

.todo-item__delete {
  padding: 0.25rem 0.5rem;
  font-size: 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
}

.todo-item__delete:hover {
  border-color: #e53e3e;
  color: #e53e3e;
}

@media (max-width: 768px) {
  .todo-item {
    padding: 1rem;
  }

  .todo-item__checkbox {
    width: 20px;
    height: 20px;
  }

  .todo-item__delete {
    padding: 0.5rem 0.75rem;
    min-height: 44px; /* touch-friendly target */
    min-width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
