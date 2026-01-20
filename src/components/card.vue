<script setup>
defineProps({
  number: {
    type: Number,
    default: 10,
  },
  subtitle: {
    type: String,
    default: 'Subtitle',
  },
  icon: {
    type: String,
    default: 'inbox',
  },
  size: {
    type: String,
    default: '3x',
  },
  mycolor: {
    type: String,
    default: 'white',
  },
  bg: {
    type: String,
    default: 'yellow',
  },
})
</script>

<style>
:root {
  --card-bg-color: #ffffff;
  --card-text-color: #232023;
}

.card:hover {
  transform: translateY(-5px);
}
#card {
  transition: 0.5s;
  /* clip-path: polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%); */
  /* display: none; */
  background: var(--card-bg-color);
  color: var(--card-text-color);
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(90, 51, 51, 0.1);
}
</style>
<template>
  <div class="col-12 col-md-6 col-lg-3">
    <div class="card border-0 my-3 py-3" id="card">
      <div class="card-body">
        <div class="d-flex justify-content-between">
          <div class="left">
            <div class="number fs-2 fw-bold">{{ number }}</div>
            <div class="subtitle">{{ subtitle }}</div>
          </div>
          <div
            class="right"
            :style="{ background: mycolor, color: bg }"
            style="border-radius: 10px"
          >
            <fa :icon="icon" :size="size" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<!-- <style setup>
  .right{
    color: brown;
  }
</style> -->
