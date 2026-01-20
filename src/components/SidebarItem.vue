<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: String,
  collapsed: Boolean,
  label: String,
  route: String,
  subIcon: { type: String, default: 'angle-right' },
  children: { type: Array, default: () => [] },
})

const hasChildren = computed(() => props.children.length > 0)
const collapseId = computed(
  () => 'collapse-' + props.label.replace(/\s+/g, '').toLowerCase()
)
</script>

<template>
  <li class="list-group my-1 sidebar-item">

    <!-- ===== MENU SIMPLE ===== -->
    <router-link
      v-if="!hasChildren"
      :to="route"
      class="sidebar-link"
      active-class="active"
    >
      <div class="left">
        <fa :icon="icon" />
        <span v-if="!collapsed">{{ label }}</span>
      </div>
    </router-link>

    <!-- ===== MENU AVEC SOUS-MENU ===== -->
    <div v-else>
      <a
        class="sidebar-link"
        data-bs-toggle="collapse"
        :href="'#' + collapseId"
        role="button"
      >
        <div class="left">
          <fa :icon="icon" />
<span v-if="!collapsed">{{ label }}</span>
        </div>

        <fa :icon="subIcon" v-if="!collapsed" class="chevron" />
      </a>

      <div
        :id="collapseId"
        class="collapse submenu"
        data-bs-parent="#sidebarAccordion"
      >
        <ul class="list-group">
          <SidebarItem
            v-for="(child, index) in children"
            :key="index"
            v-bind="child"
          />
        </ul>
      </div>
    </div>

  </li>
</template>

<style scoped>
/* ===============================
   ITEM GLOBAL
================================ */
.sidebar-item {
  border-radius: 8px;
}

/* ===============================
   LIEN
================================ */
.sidebar-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-radius: 8px;
  text-decoration: none;
  color: #444444c9;
  transition: all 0.25s ease;
}

/* Hover */
.sidebar-link:hover {
  background-color: rgb(13, 109, 253);
  padding-left: 18px;
  color: white;
}

/* ===============================
   LEFT
================================ */
.left {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Icônes */
.left :deep(svg),
.chevron :deep(svg) {
  transition: transform 0.3s ease;
}

/* Animation icône */
.sidebar-link:hover :deep(svg) {
  transform: scale(1.15);
}

/* ===============================
   CHEVRON
================================ */
.chevron {
  transition: transform 0.3s ease;
}

a[aria-expanded="true"] .chevron {
  transform: rotate(90deg);
}

/* ===============================
   SOUS-MENU
================================ */
.submenu {
  margin-top: 6px;
  padding-left: 14px;
  border-left: 2px solid rgba(13, 110, 253, 0.3);
}

/* ===============================
   ACTIVE
================================ */
.active {
  background-color: #5858fd;
  color: white !important;
  font-weight: 600;
}

/* .active :deep(svg) {
  color: white;
} */
</style>
