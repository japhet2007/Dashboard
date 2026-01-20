<template>
  <div class="d-flex justify-content-center gap-1">
    <button class="btn btn-sm btn-primary" @click="$emit('edit', id)">
      <i class="fas fa-edit"></i>
    </button>

    <button class="btn btn-sm btn-danger" @click="$emit('delete', id)">
      <i class="fas fa-trash"></i>
    </button>

    <button class="btn btn-sm btn-dark text-white" @click="$emit('view', id)">
      <i class="fas fa-eye"></i>
    </button>
  </div>
</template>

<script setup>
defineProps({
  id: Number,
})
</script>
