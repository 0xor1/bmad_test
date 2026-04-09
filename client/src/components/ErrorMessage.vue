<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['dismiss'])
</script>

<template>
  <div class="error-message">
    <p>{{ message }}</p>
    <button class="error-message__dismiss" @click="emit('dismiss')">Dismiss</button>
  </div>
</template>

<style scoped>
.error-message {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  background: #fed7d7;
  border: 1px solid #e53e3e;
  border-radius: 4px;
  color: #c53030;
}

.error-message p {
  margin: 0;
}

.error-message__dismiss {
  padding: 0.25rem 0.5rem;
  font-size: 0.85rem;
  border: 1px solid #e53e3e;
  border-radius: 4px;
  background: transparent;
  color: #c53030;
  cursor: pointer;
}

.error-message__dismiss:hover {
  background: #e53e3e;
  color: white;
}
</style>
