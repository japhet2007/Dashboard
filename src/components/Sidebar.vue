<style>
  .gradient {
background: linear-gradient(180deg, #fcfcfd 0%, #ffffff 100%)
}
</style>
<script setup>
import SidebarItem from './SidebarItem.vue'
import { uiStore } from '@/stores/uiStore'


const sidebarItems = [
  { icon: 'gauge-high', label: 'Tableau de bord', route: '/' },

  {
    icon: 'user-gear',
    label: 'Traitants',
    children: [
      { icon: 'circle-plus', label: 'Nouveau traitant', route: '/addTraitant' },
      { icon: 'list', label: 'Liste des traitants', route: '/workers' },
    ],
  },

  { 
    icon: 'layer-group',
    label: 'Niveaux', 
    route: '/levels',
    children: [
      { icon: 'circle-plus', label: 'Nouveau niveau', route: '/addLevel' },
      { icon: 'list', label: 'Liste des niveaux', route: '/levels' },
    ],
   },

  { 
    icon: 'user', 
    label: 'Demandeurs',
     route: '/asker' ,
    children: [
      { icon: 'circle-plus', label: 'Nouveau demandeur', route: '/addDemandeur' },
      { icon: 'list', label: 'Liste des demandeurs', route: '/demandeurs' },
    ],
    },
     {
    icon: 'inbox',
    label: 'Requêtes',
    children: [
      { icon: 'circle-plus', label: 'Nouvelle requête', route: '/addRequest' },
      { icon: 'list', label: 'Liste des requêtes', route: '/requests' },
    ],
  },
    { 
    icon: 'building', 
    label: 'Départements', 
    route: '/departments'
   },
  { 
    icon: 'bell',
    label: 'Notifications', 
    route: '/notifications' 
  },
  { 
    icon: 'tags',
    label: 'Motifs', 
    route: '/motifs' 
  },
  { 
    icon: 'right-from-bracket', 
    label: 'Déconnexion', 
    route: '/logout' 
  },
]
</script>

<template>
<div
  class="position-fixed vh-100 shadow py-5 mt-5 overflow-scroll gradient" :class="[uiStore.isCollapsed ? 'col-1' : 'col-2',{
      collapsed: uiStore.isCollapsed,
      mobileOpen: uiStore.isMobileOpen
    }
  ]"
id="sidebar">
 
    <ul class="nav flex-column" id="sidebarAccordion">
      <SidebarItem
        v-for="(value, index) in sidebarItems"
        :key="index"
        v-bind="value"
        :collapsed="uiStore.isCollapsed"
      />
    </ul>
  </div>
</template>

<style scoped>
#sidebar {
  scrollbar-width: thin;
  scrollbar-color: #ffffff transparent;
}

#sidebar::-webkit-scrollbar {
  width: 5px;
}

#sidebar::-webkit-scrollbar-thumb {
  background-color: #fd0d7d;
  border-radius: 10px;
}

</style>
