<script setup>
import { Chart } from 'chart.js'
import { RouterLink, RouterView } from 'vue-router'
import '@/assets/css/color.css'
// import '../node_modules/bootswatch/dist/lux/bootstrap.min.css'
import '@/assets/css/multi.css'
import '@/assets/js/multi.js'

import '@/assets/js/multi.js'
import '@/assets/css/multi.css'
import { onMounted } from 'vue'


</script>

<style>
  @media (max-width: 991px) {
  #sidebar {
    transform: translateX(-100%);
    width: 250px;
    z-index: 1050;
    transition: transform 0.3s ease;
  }

  #sidebar.mobileOpen {
    transform: translateX(0);
  }
}

  #sidebar {
  width: 250px;
  position: fixed;
  left: 0;
  top: 0;
  transition: width 0.3s ease;
}

#sidebar.collapsed {
  width: 80px;
}

#sidebar.collapsed .nav-link {
  justify-content: center;
}

* {
  font-family: 'arial narrow';
}

.bg-gray {
  background-color: whitesmoke;
}

.bg-darki {
  background-color: rgba(102, 100, 100, 0.384);
}

html,
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

#app {
  width: 100vw;
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: rgb(245, 246, 246);
}
</style>

<template>
  <div id="app">
    <RouterView />
  </div>
</template>
