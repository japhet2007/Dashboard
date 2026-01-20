<template>
  <div class="container my-5">
    <!-- En-tête avec statistiques -->
    <div class="row my-4">
      <div class="col-12">
        <div class="d-flex justify-content-between bg-white align-items-center my-4 p-3 rounded-3">
          <div>
            <h2 class="fw-bold mb-1">
              <fa icon="list-check" class="me-2 text-primary" />
              Liste des Requêtes
            </h2>
            <p class="text-muted mb-0">Gérez et suivez toutes vos requêtes</p>
          </div>
          <router-link class="btn btn-primary btn-lg shadow-sm" to="/addRequest">
            <fa icon="plus-circle" class="me-2" />
            Nouvelle requête
          </router-link>
        </div>

        <!-- Cards statistiques -->
        <div class="row g-3 mb-4">
          <div class="col-md-3">
            <div class="stat-card stat-total">
              <div class="stat-icon">
                <fa icon="inbox" />
              </div>
              <div>
                <div class="stat-value">{{ stats.total }}</div>
                <div class="stat-label">Total</div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-pending">
              <div class="stat-icon">
                <fa icon="clock" />
              </div>
              <div>
                <div class="stat-value">{{ stats.enAttente }}</div>
                <div class="stat-label">En attente</div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-progress">
              <div class="stat-icon">
                <fa icon="spinner" />
              </div>
              <div>
                <div class="stat-value">{{ stats.enCours }}</div>
                <div class="stat-label">En cours</div>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stat-card stat-completed">
              <div class="stat-icon">
                <fa icon="circle-check" />
              </div>
              <div>
                <div class="stat-value">{{ stats.traitees }}</div>
                <div class="stat-label">Traitées</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtres -->
    <div class="card border-0 shadow-sm mb-4">
      <div class="card-body p-4">
        <div class="d-flex align-items-center mb-3">
          <fa icon="filter" class="text-primary me-2 fs-5" />
          <h5 class="mb-0 fw-bold">Filtres</h5>
          <button
            v-if="hasActiveFilters"
            class="btn btn-sm btn-outline-secondary ms-auto"
            @click="resetFilters"
          >
            <fa icon="xmark" class="me-1" />
            Réinitialiser
          </button>
        </div>

        <div class="row g-3">
          <!-- Filtre par urgence -->
          <div class="col-md-3">
            <label class="form-label fw-semibold small">
              <fa icon="gauge-high" class="me-1" />
              Niveau d'urgence
            </label>
            <select v-model="filters.urgence" class="form-select">
              <option value="">Tous les niveaux</option>
              <option value="faible"><fa icon="face-smile" /> Faible</option>
              <option value="moyenne">Moyenne</option>
              <option value="elevee">Élevée</option>
            </select>
          </div>

          <!-- Filtre par statut -->
          <div class="col-md-3">
            <label class="form-label fw-semibold small">
              <fa icon="circle-dot" class="me-1" />
              Statut
            </label>
            <select v-model="filters.statut" class="form-select">
              <option value="">Tous les statuts</option>
              <option value="en_attente">En attente</option>
              <option value="en_cours">En cours</option>
              <option value="traitee">Traitée</option>
              <option value="rejetee">Rejetée</option>
            </select>
          </div>

          <!-- Filtre par date -->
          <div class="col-md-3">
            <label class="form-label fw-semibold small">
              <fa icon="calendar-days" class="me-1" />
              Date d'envoi
            </label>
            <select v-model="filters.periode" class="form-select" @change="handlePeriodeChange">
              <option value="">Toutes les dates</option>
              <option value="aujourd_hui">Aujourd'hui</option>
              <option value="cette_semaine">Cette semaine</option>
              <option value="ce_mois">Ce mois</option>
              <option value="personnalisee">Période personnalisée</option>
            </select>
          </div>

          <!-- Recherche -->
          <div class="col-md-3">
            <label class="form-label fw-semibold small">
              <fa icon="magnifying-glass" class="me-1" />
              Rechercher
            </label>
            <div class="input-group">
              <span class="input-group-text bg-white">
                <fa icon="search" class="text-muted" />
              </span>
              <input
                v-model="filters.recherche"
                type="text"
                class="form-control"
                placeholder="Titre, motif..."
              />
            </div>
          </div>
        </div>

        <!-- Plage de dates personnalisée -->
        <div v-if="filters.periode === 'personnalisee'" class="row g-3 mt-2">
          <div class="col-md-3">
            <label class="form-label fw-semibold small">Date début</label>
            <input v-model="filters.dateDebut" type="date" class="form-control" />
          </div>
          <div class="col-md-3">
            <label class="form-label fw-semibold small">Date fin</label>
            <input v-model="filters.dateFin" type="date" class="form-control" />
          </div>
        </div>
      </div>
    </div>

    <!-- Résultats -->
    <div class="card border-0 shadow-sm">
      <div class="card-header bg-white border-bottom py-3">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <strong>{{ filteredRequetes.length }}</strong> requête(s) trouvée(s)
          </div>
          <div class="btn-group btn-group-sm">
            <button
              class="btn btn-outline-secondary"
              :class="{ active: viewMode === 'card' }"
              @click="viewMode = 'card'"
            >
              <fa icon="grid" />
            </button>
            <button
              class="btn btn-outline-secondary"
              :class="{ active: viewMode === 'list' }"
              @click="viewMode = 'list'"
            >
              <fa icon="list" />
            </button>
          </div>
        </div>
      </div>

      <div class="card-body p-4">
        <!-- Mode Carte -->
        <div v-if="viewMode === 'card'" class="row g-4">
          <div v-for="requete in paginatedRequetes" :key="requete.id" class="col-md-6 col-lg-4">
            <div class="requete-card" @click="voirDetails(requete.id)">
              <div class="requete-card-header">
                <div class="d-flex justify-content-between align-items-start">
                  <span class="badge" :class="getStatutBadgeClass(requete.statut)">
                    <fa :icon="getStatutIcon(requete.statut)" class="me-1" />
                    {{ getStatutLabel(requete.statut) }}
                  </span>
                  <span class="badge" :class="getUrgenceBadgeClass(requete.urgence)">
                    <fa :icon="getUrgenceIcon(requete.urgence)" class="me-1" />
                    {{ requete.urgence }}
                  </span>
                </div>
              </div>

              <div class="requete-card-body">
                <h5 class="requete-title">{{ requete.titre }}</h5>
                <p class="requete-motif">
                  <fa icon="bullseye" class="me-1 text-primary" />
                  {{ requete.motif }}
                </p>
                <p class="requete-preview">{{ requete.contenu }}</p>

                <div class="requete-meta">
                  
                  <div class="meta-item">
                    <fa icon="paperclip" class="me-1" />
                    {{ requete.nombrePieces }} pièce(s)
                  </div>
                </div>
              </div>

              <div class="requete-card-footer">
                <button class="btn btn-sm btn-outline-primary w-100">
                  <fa icon="eye" class="me-1" />
                  Voir les détails
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Mode Liste -->
        <div v-if="viewMode === 'list'" class="table-responsive">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>Titre</th>
                <th>Motif</th>
                <th>Statut</th>
                <th>Urgence</th>
                <th>Pièces</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="requete in paginatedRequetes"
                :key="requete.id"
                class="cursor-pointer"
                @click="voirDetails(requete.id)"
              >
                <td class="fw-semibold">{{ requete.titre }}</td>
                <td>
                  <fa icon="bullseye" class="me-1 text-primary" />
                  {{ requete.motif }}
                </td>
                <td>
                  <span class="badge" :class="getStatutBadgeClass(requete.statut)">
                    <fa :icon="getStatutIcon(requete.statut)" class="me-1" />
                    {{ getStatutLabel(requete.statut) }}
                  </span>
                </td>
                <td>
                  <span class="badge" :class="getUrgenceBadgeClass(requete.urgence)">
                    <fa :icon="getUrgenceIcon(requete.urgence)" class="me-1" />
                    {{ requete.urgence }}
                  </span>
                </td>
                
                <td>
                  <fa icon="paperclip" class="me-1 text-muted" />
                  {{ requete.nombrePieces }}
                </td>
                <td class="d-flex ">

                  <button
                    class="btn btn-sm btn-outline-info "
                    @click.stop="voirDetails(requete.id)"
                  >
                    <fa icon="eye" />
                  </button>

                  <button
                    class="btn btn-sm btn-outline-primary mx-1"
                    @click.stop="Modifier(requete.id)"
                  >
                    <fa icon="edit" />
                  </button>

                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click.stop="supprimer(requete.id)"
                  >
                    <fa icon="trash" />
                  </button>
                  
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Message si aucun résultat -->
        <div v-if="filteredRequetes.length === 0" class="text-center py-5">
          <div class="mb-3">
            <fa icon="inbox" class="text-muted" style="font-size: 4rem" />
          </div>
          <h5 class="text-muted">Aucune requête trouvée</h5>
          <p class="text-muted">Essayez de modifier vos filtres ou créez une nouvelle requête</p>
          <button class="btn btn-primary mt-3" @click="goToAddRequete">
            <fa icon="plus-circle" class="me-2" />
            Créer une requête
          </button>
        </div>

        <!-- Pagination -->
        <div
          v-if="filteredRequetes.length > 0"
          class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top"
        >
          <div class="text-muted small">
            Affichage de {{ startIndex + 1 }} à {{ endIndex }} sur
            {{ filteredRequetes.length }} requête(s)
          </div>
          <nav>
            <ul class="pagination pagination-sm mb-0">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <a class="page-link" href="#" @click.prevent="currentPage--">
                  <fa icon="chevron-left" />
                </a>
              </li>
              <li
                v-for="page in totalPages"
                :key="page"
                class="page-item"
                :class="{ active: currentPage === page }"
              >
                <a class="page-link" href="#" @click.prevent="currentPage = page">
                  {{ page }}
                </a>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <a class="page-link" href="#" @click.prevent="currentPage++">
                  <fa icon="chevron-right" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import '@/assets/css/listRequest.css'

const router = useRouter()

// État
const requetes = ref([])
const viewMode = ref('card')
const currentPage = ref(1)
const itemsPerPage = ref(9)

// Filtres
const filters = ref({
  urgence: '',
  statut: '',
  periode: '',
  dateDebut: '',
  dateFin: '',
  recherche: '',
})

// Computed
const hasActiveFilters = computed(() => {
  return (
    filters.value.urgence ||
    filters.value.statut ||
    filters.value.periode ||
    filters.value.recherche
  )
})

const stats = computed(() => {
  return {
    total: requetes.value.length,
    enAttente: requetes.value.filter((r) => r.statut === 'en_attente').length,
    enCours: requetes.value.filter((r) => r.statut === 'en_cours').length,
    traitees: requetes.value.filter((r) => r.statut === 'traitee').length,
  }
})

const filteredRequetes = computed(() => {
  let result = [...requetes.value]

  // Filtre par urgence
  if (filters.value.urgence) {
    result = result.filter((r) => r.urgence === filters.value.urgence)
  }

  // Filtre par statut
  if (filters.value.statut) {
    result = result.filter((r) => r.statut === filters.value.statut)
  }

  // Filtre par période
  if (filters.value.periode && filters.value.periode !== 'personnalisee') {
    const now = new Date()
    result = result.filter((r) => {
      const dateEnvoi = new Date(r.dateEnvoi)

      switch (filters.value.periode) {
        case 'aujourd_hui':
          return dateEnvoi.toDateString() === now.toDateString()
        case 'cette_semaine':
          const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
          return dateEnvoi >= weekStart
        case 'ce_mois':
          return (
            dateEnvoi.getMonth() === now.getMonth() && dateEnvoi.getFullYear() === now.getFullYear()
          )
        default:
          return true
      }
    })
  }

  // Filtre par dates personnalisées
  if (filters.value.dateDebut) {
    result = result.filter((r) => new Date(r.dateEnvoi) >= new Date(filters.value.dateDebut))
  }
  if (filters.value.dateFin) {
    result = result.filter((r) => new Date(r.dateEnvoi) <= new Date(filters.value.dateFin))
  }

  // Filtre par recherche
  if (filters.value.recherche) {
    const search = filters.value.recherche.toLowerCase()
    result = result.filter(
      (r) =>
        r.titre.toLowerCase().includes(search) ||
        r.motif.toLowerCase().includes(search) ||
        r.contenu.toLowerCase().includes(search),
    )
  }

  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredRequetes.value.length / itemsPerPage.value)
})

const startIndex = computed(() => {
  return (currentPage.value - 1) * itemsPerPage.value
})

const endIndex = computed(() => {
  return Math.min(startIndex.value + itemsPerPage.value, filteredRequetes.value.length)
})

const paginatedRequetes = computed(() => {
  return filteredRequetes.value.slice(startIndex.value, endIndex.value)
})

// Méthodes
const loadRequetes = async () => {
  // Simulation de données (remplacer par un appel API)
  requetes.value = [
    {
      id: 1,
      titre: "Demande d'attestation de travail",
      motif: 'Demande administrative',
      contenu: 'Je souhaite obtenir une attestation de travail pour...',
      statut: 'en_attente',
      urgence: 'moyenne',
      nombrePieces: 3,
    },
    {
      id: 2,
      titre: 'Réclamation de retard de salaire',
      motif: 'Réclamation',
      contenu: "Mon salaire du mois de novembre n'a pas encore...",
      statut: 'en_cours',
      urgence: 'elevee',
      nombrePieces: 5,
    },
    {
      id: 3,
      titre: 'Demande de congé exceptionnel',
      motif: 'Demande administrative',
      contenu: 'Je sollicite un congé exceptionnel pour raison familiale...',
      statut: 'traitee',
      urgence: 'faible',
      nombrePieces: 2,
    },
    {
      id: 4,
      titre: "Demande de modification d'horaires",
      motif: 'Autre demande',
      contenu: 'Suite à des contraintes personnelles, je souhaiterais...',
      statut: 'en_attente',
      urgence: 'moyenne',
      nombrePieces: 1,
    },
    {
      id: 5,
      titre: 'Réclamation matériel défectueux',
      motif: 'Réclamation',
      contenu: "L'ordinateur qui m'a été attribué présente des dysfonctionnements...",
      statut: 'en_cours',
      urgence: 'elevee',
      nombrePieces: 4,
    },
    {
      id: 6,
      titre: 'Demande de formation professionnelle',
      motif: 'Demande administrative',
      contenu: 'Je souhaite suivre une formation en gestion de projet...',
      statut: 'traitee',
      urgence: 'faible',
      nombrePieces: 2,
    },
  ]
}

const resetFilters = () => {
  filters.value = {
    urgence: '',
    statut: '',
    periode: '',
    dateDebut: '',
    dateFin: '',
    recherche: '',
  }
  currentPage.value = 1
}

const handlePeriodeChange = () => {
  if (filters.value.periode !== 'personnalisee') {
    filters.value.dateDebut = ''
    filters.value.dateFin = ''
  }
}

const voirDetails = (id) => {
  router.push(`/requetes/${id}`)
}



const formatDate = (date) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

const getStatutLabel = (statut) => {
  const labels = {
    en_attente: 'En attente',
    en_cours: 'En cours',
    traitee: 'Traitée',
    rejetee: 'Rejetée',
  }
  return labels[statut] || statut
}

const getStatutIcon = (statut) => {
  const icons = {
    en_attente: 'clock',
    en_cours: 'spinner',
    traitee: 'circle-check',
    rejetee: 'circle-xmark',
  }
  return icons[statut] || 'circle'
}

const getStatutBadgeClass = (statut) => {
  const classes = {
    en_attente: 'bg-warning text-dark',
    en_cours: 'bg-info text-white',
    traitee: 'bg-success text-white',
    rejetee: 'bg-danger text-white',
  }
  return classes[statut] || 'bg-secondary'
}

const getUrgenceIcon = (urgence) => {
  const icons = {
    faible: 'face-smile',
    moyenne: 'face-meh',
    elevee: 'face-frown',
  }
  return icons[urgence] || 'gauge'
}

const getUrgenceBadgeClass = (urgence) => {
  const classes = {
    faible: 'bg-dark text-white',
    moyenne: 'bg-warning text-white',
    elevee: 'bg-danger text-white',
  }
  return classes[urgence] || 'bg-secondary'
}

// Lifecycle
onMounted(() => {
  loadRequetes()
})
</script>


