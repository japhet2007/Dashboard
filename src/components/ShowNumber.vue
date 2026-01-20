<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: 'Mon texte par defaut',
  },

  size: {
    type: Number,
    default: 1,
    validator(valeur) {
      return valeur >= 0
    },
  },

  color: {
    type: String,
    required: true,
  },
  background: {
    type: String,
    required: true,
  },
})

const fontSizeCustom = computed(() => `fs-${props.size}`)

const colorCustom = computed(() => `text-${props.color}`)

const bgCustom = computed(() => `bg-${props.background}`)
</script>

<template>
  <span :class="[fontSizeCustom, colorCustom, bgCustom]">{{ label }}</span>
</template>
