<template>
  <div>
    <h1 class="text-dark">Tableau de bord</h1>
    <div class="row align-items-center mt-5 ms-2">
      <!-- Titre -->
      <div class="col-md-6">
        <h1 class="dashboard-title mb-0">Tableau de bord</h1>
      </div>

      <!-- Breadcrumb / fil d'ariane -->
      <div class="col-md-6 text-md-end">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb justify-content-end mb-0">
            <li class="breadcrumb-item">
              <a href="/" class="text-primary text-decoration-none">Accueil</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Dashboard</li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- Cartes KPI -->
    <div class="row my-3 ms-2">
      <Card v-for="(value, index) in cardList" :key="index" v-bind="value" />
    </div>

    <!-- Graphiques -->
    <div class="row mt-4 ms-2">
      <div class="col-md-6 col-12 mb-4">
        <div class="card shadow-sm border-0 ">
          <div class="card-header fw-bold border-0 bg-primary text-white py-3">
            <fa :icon="['fas', 'chart-bar']" class="me-2" size="2x" />
            Répartition des requêtes
          </div>
          <div class="card-body">
            <canvas ref="repartitionChart"></canvas>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-12">
        <div class="table-responsive">
          <div class="card dashboard-card h-100">
            <div
              class="card-header dashboard-card-header fw-bold border-0 bg-primary text-white py-3 d-flex justify-content-between align-items-center"
            >
              <span><fa :icon="['fas', 'history']" class="me-2" />Dernières requêtes</span>
              <span class="badge bg-primary text-white">3 récentes</span>
            </div>

            <div class="card-body p-0">
              <table class="table align-middle mb-0">
                <thead class="bg-white">
                  <tr>
                    <th>#</th>
                    <th>Titre</th>
                    <th>Statut</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(req, index) in lastRequests" :key="req.id">
                    <td class="fw-semibold">{{ index + 1 }}</td>

                    <td>
                      <div class="fw-semibold text-dark">{{ req.titre }}</div>
                      <small class="text-muted">{{ req.categorie }}</small>
                    </td>

                    <td>
                      <span class="badge rounded-pill" :class="statusClass(req.statut)">
                        {{ req.statut }}
                      </span>
                    </td>

                    <td class="text-muted">
                      {{ req.date }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

import { ref, onMounted, onUnmounted } from 'vue'

// Import of cards
import Card from '../components/card.vue'

//css style of the dashboard
import '@/assets/css/dashboard.css'

// Chart.js
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

// ==================
// Cartes KPI
// ==================

const lastRequests = [
  {
    id: 1,
    titre: 'Problème de connexion',
    categorie: 'Technique',
    statut: 'En attente',
    date: '05 Jan 2026',
  },
  {
    id: 2,
    titre: 'Erreur de facturation',
    categorie: 'Finance',
    statut: 'En cours',
    date: '04 Jan 2026',
  },
  {
    id: 3,
    titre: 'Demande d’information',
    categorie: 'Support',
    statut: 'Terminée',
    date: '03 Jan 2026',
  },
]

// Couleur des statuts 
const statusClass = (statut) => {
  switch (statut) {
    case 'En attente':
      return 'bg-primary py-2 text-white'
    case 'En cours':
      return 'bg-dark py-2 text-white'
    case 'Terminée':
      return 'bg-success py-2 text-white'
    default:
      return 'bg-secondary py-2 text-secondary'
  }
}

// Tableaux des cards
const cardList = [
  {
    icon: 'file-signature',
    number: 15,
    subtitle: 'Requêtes en attente',
    bg: 'blue',
    color: 'blue',
  },
  {
    icon: 'check-circle',
    number: 120,
    subtitle: 'Requêtes terminées',
    bg: 'lightgreen',
  },
  {
    icon: 'users',
    number: 45,
    subtitle: 'Traitants',
    bg: 'crimson',
  },
  {
    icon: 'chart-bar',
    number: 75,
    subtitle: 'Requêtes en cours',
    bg: 'coral',
  },
]

// ==================
// Chart.js
// ==================
const repartitionChart = ref(null)
let chartInstance = null

// Chargement du chart js
onMounted(() => {
  chartInstance = new Chart(repartitionChart.value, {
    type: 'bar',
    data: {
      labels: ['En attente', 'En cours', 'Terminées'],
      datasets: [
        {
          data: [15, 75, 120],
          backgroundColor: [
            '#96C9DC', // bleu
            '#0D1321', // orange
            '#1A8FE3', // vert
          ],
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
        },
      },
    },
  })
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
</script>

