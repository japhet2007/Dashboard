<script setup>
import Sidebar from '@/components/Sidebar.vue'
import Navbar from '@/components/Navbar.vue'
import { uiStore } from '@/stores/uiStore'</script>

<template>
  <div class="container-fluid">
    <div class="row min-vh-100">

      <!-- SIDEBAR -->
      <!-- <div class="col-2 p-0"> -->
        <Sidebar />
      <!-- </div> -->

      <!-- CONTENT -->
  <div
  :class="[
    uiStore.isMobileOpen
      ? 'col-12 offset-0'
      : uiStore.isCollapsed
        ? 'col-11 offset-1'
        : 'col-10 offset-2'
  ]"
>
        <Navbar />

        <div class="p-3">
          <RouterView />
        </div>
      </div>

    </div>
  </div>
</template>

