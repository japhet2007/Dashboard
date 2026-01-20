<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { uiStore } from '@/stores/uiStore'

import '@/assets/css/navbar.css'

// States pour dropdowns
const showNotifications = ref(false)
const showProfile = ref(false)

// Fermer les dropdowns
function closeAll() {
  showNotifications.value = false
  showProfile.value = false
}

// Fermer quand on clique à l'extérieur
function handleClickOutside(e) {
  if (!e.target.closest('.dropdown')) {
    closeAll()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <nav class="navbar bg-white fixed-top border-0 py-3 shadow-sm px-3 custom-navbar">
    <div class="container-fluid d-flex align-items-center justify-content-between">

      <!-- GAUCHE -->
      <div class="d-flex align-items-center gap-3">
        <!-- Hamburger UNIQUE -->
        <button
          class="sidebar-burger"
          @click="uiStore.toggleSidebar"
          aria-label="Toggle sidebar"
        >
          <fa icon="bars" />
        </button>

        <!-- Logo -->
        <a class="navbar-brand fw-bold text-primary d-flex align-items-center gap-2 m-0">
          <fa icon="layer-group" />
          <span class="brand-text">Skydash</span>
        </a>
      </div>

      <!-- CENTRE : Recherche -->
      <form class="search-box">
        <fa icon="magnifying-glass" class="search-icon" />
        <input type="search" placeholder="Rechercher..." />
      </form>

      <!-- DROITE -->
      <ul class="navbar-nav d-flex flex-row align-items-center gap-3 mb-0">

        <!-- Notifications -->
        <li class="nav-item dropdown position-relative">
          <button
            class="nav-link position-relative p-2 bg-transparent border-0"
            @click.stop="showNotifications = !showNotifications"
          >
            <fa icon="bell" class="fs-5 text-secondary" />
            <span class="badge bg-danger">3</span>
          </button>

          <!-- Dropdown Notifications -->
          <ul
            v-if="showNotifications"
            class="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-3 notification-dropdown show"
          >
            <!-- En-tête -->
            <li class="px-4 py-3 border-bottom bg-white">
              <div class="d-flex justify-content-between align-items-center">
                <h6 class="mb-0 fw-bold">Notifications</h6>
                <span class="badge bg-primary rounded-pill">3 nouvelles</span>
              </div>
            </li>

            <!-- Notification 1 -->
            <li>
              <a class="dropdown-item px-4 py-3 border-bottom">
                <div class="d-flex gap-3 align-items-center">
                  <div class="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                    <fa icon="user-plus" class="text-primary" />
                  </div>
                  <div>
                    <p class="mb-1 fw-semibold text-dark">Nouvel utilisateur inscrit</p>
                    <p class="mb-1 small text-muted">Marie Dupont vient de créer un compte</p>
                    <small class="text-primary">Il y a 5 minutes</small>
                  </div>
                </div>
              </a>
            </li>

            <!-- Notification 2 -->
            <li>
              <a class="dropdown-item px-4 py-3">
                <div class="d-flex gap-3 align-items-center">
                  <div class="rounded-circle bg-info bg-opacity-10 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                    <fa icon="comment" class="text-info" />
                  </div>
                  <div>
                    <p class="mb-1 fw-semibold text-dark">Nouveau commentaire</p>
                    <p class="mb-1 small text-muted">Paul Martin a commenté votre publication</p>
                    <small class="text-muted">Il y a 3 heures</small>
                  </div>
                </div>
              </a>
            </li>

            <!-- Footer -->
            <li class="px-4 py-3 border-top bg-light text-center">
              <router-link to="/notifications" class="fw-semibold text-primary small">
                Voir toutes les notifications
              </router-link>
            </li>
          </ul>
        </li>

        <!-- Profil utilisateur -->
        <li class="nav-item dropdown position-relative">
          <button
            class="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill border-0 bg-transparent profile-btn"
            @click.stop="showProfile = !showProfile"
          >
            <!-- <img
              src="https://ui-avatars.com/api/?name=Tchoupou+Aimé&background=0d6efd&color=fff"
              class="rounded-circle"
              width="32"
              height="32"
            /> -->
            <span class="fw-semibold username">Tchoupou Aimé</span>
          </button>

          <ul
            v-if="showProfile"
            class="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-3 show profile-dropdown"
          >
            <li class="px-3 py-2 border-bottom">
              <small class="text-muted">Connecté en tant que</small>
              <p class="mb-0 fw-semibold">Tchoupou Aimé</p>
            </li>
            <li>
              <a class="dropdown-item py-2 px-3"><fa icon="user" class="me-2 text-primary" /> Mon Profil</a>
            </li>
            <li>
              <a class="dropdown-item py-2 px-3"><fa icon="gear" class="me-2 text-secondary" /> Paramètres</a>
            </li>
            <li>
              <a class="dropdown-item py-2 px-3 text-danger"><fa icon="right-from-bracket" class="me-2" /> Déconnexion</a>
            </li>
          </ul>
        </li>

      </ul>
    </div>
  </nav>
</template>


