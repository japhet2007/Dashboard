<template>
  <div class="">
    <!-- En-tête -->
    <div
      class="d-flex justify-content-between align-items-center mb-2 bg-primary rounded-4 py-3 px-5"
    >
      <div class="row">
        <div class="col-12 col-lg-12">
          <h1 class="h2 fw-bold text-white">
            <fa icon="tags" class="me-2"></fa>Gestion des motifs
          </h1>
          <p class="text-white opacity-75">
            Créez et gérez les motifs de requêtes avec leurs pièces associées
          </p>
        </div>
      </div>
    </div>

    <!-- Section principale avec onglets Vue -->
    <div class="card shadow-sm border-0">
      <div class="card-body p-0">
        <!-- Navigation par onglets -->
        <div class="border-0">
          <ul class="nav nav-pills nav-fill px-3 pt-3">
            <li class="nav-item">
              <button
                class="btn-primary text-white"
                :class="{ active: activeTab === 'add' }"
                @click="activeTab = 'add'"
              >
                <fa icon="plus-circle" />
                Ajouter un motif
              </button>
            </li>
            <li class="nav-item">
              <button
                class="btn-primary text-white"
                :class="{ active: activeTab === 'list' }"
                @click="activeTab = 'list'"
              >
                <fa icon="list-ul" />
                Liste des motifs
              </button>
            </li>
          </ul>
        </div>

        <!-- Contenu des onglets -->
        <div class="p-4">
          <!-- Onglet Ajout -->
          <div v-if="activeTab === 'add'" class="fade-in">
            <div class="row">
              <div class="col-lg-8">
                <!-- Formulaire d'ajout -->
                <h3 class="h5 mb-4 text-dark">
                  <fa icon="file-earmark-plus" class="text-primary me-2" />
                  Nouveau motif
                </h3>

                <form @submit.prevent="addMotif" class="needs-validation" novalidate>
                  <!-- Intitulé -->
                  <div class="mb-4">
                    <label class="form-label fw-semibold"> Intitulé du motif * </label>
                    <div class="input-group">
                      <span class="input-group-text">
                        <fa icon="pencil-square" class="bi bi-pencil-square" />
                      </span>
                      <input
                        type="text"
                        class="form-control"
                        v-model="newMotif.name"
                        placeholder="Ex: Demande de congé, Certificat médical..."
                        required
                      />
                    </div>
                  </div>

                  <!-- Niveau d'urgence -->
                  <div class="mb-4">
                    <label class="form-label fw-semibold mb-3"> Niveau d'urgence * </label>
                    <div class="row g-3">
                      <div
                        v-for="level in urgencyLevels"
                        :key="level.id"
                        class="col-md-6 col-12 col-lg-4"
                      >
                        <div
                          class="urgency-card card h-100 border-2 cursor-pointer"
                          :class="{
                            'border-primary': newMotif.urgency === level.id,
                            'border-light': newMotif.urgency !== level.id,
                          }"
                          @click="newMotif.urgency = level.id"
                        >
                          <div class="card-body text-center p-3">
                            <div class="mb-3">
                              <span
                                class="rounded-circle d-inline-flex align-items-center justify-content-center"
                                :class="level.class"
                                style="width: 60px; height: 60px"
                              >
                                <fa :icon="level.icon" class="text-white fs-5" />
                              </span>
                            </div>
                            <strong class="d-block">{{ level.label }}</strong>
                            <small class="text-muted">{{ level.description }}</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Pièces nécessaires avec multiselect amélioré -->
                  <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                      <label class="form-label fw-semibold"> Pièces nécessaires </label>
                      <small class="text-muted">
                        {{ newMotif.pieces.length }} sélectionnée(s)
                      </small>
                    </div>

                    <!-- Multiselect personnalisé -->
                    <div class="multiselect-container">
                      <div
                        class="multiselect-input form-control d-flex flex-wrap align-items-center gap-2 p-2"
                        @click="showDropdown = !showDropdown"
                      >
                        <template v-if="newMotif.pieces.length > 0">
                          <span
                            v-for="piece in selectedPiecesList"
                            :key="piece.id"
                            class="badge bg-primary d-flex align-items-center gap-1"
                          >
                            {{ piece.name }}
                            <button
                              type="button"
                              class="btn-close btn-close-white btn-close-sm"
                              @click.stop="removePiece(piece.id)"
                            ></button>
                          </span>
                        </template>
                        <span v-else class="text-muted"> Sélectionnez des pièces... </span>
                        <div class="ms-auto">
                          <fa icon="chevron-down"></fa>
                        </div>
                      </div>

                      <!-- Dropdown des pièces -->
                      <div
                        v-if="showDropdown"
                        class="multiselect-dropdown shadow border rounded mt-1"
                      >
                        <div class="p-2 border-bottom">
                          <div class="input-group input-group-sm">
                            <span class="input-group-text">
                              <fa icon="search"></fa>
                            </span>
                            <input
                              type="text"
                              class="form-control"
                              v-model="searchTerm"
                              placeholder="Rechercher une pièce..."
                              @click.stop
                            />
                          </div>
                        </div>

                        <div class="dropdown-items" style="max-height: 200px; overflow-y: auto">
                          <div
                            v-for="piece in filteredPieces"
                            :key="piece.id"
                            class="dropdown-item d-flex align-items-center justify-content-between p-3"
                            :class="{ 'bg-light': newMotif.pieces.includes(piece.id) }"
                            @click.stop="togglePiece(piece.id)"
                          >
                            <div>
                              <fa icon="file-earmark-text" class="me-2"></fa>
                              {{ piece.name }}
                            </div>
                            <fa
                              v-if="newMotif.pieces.includes(piece.id)"
                              icon="check-lg"
                              class="text-primary"
                            ></fa>
                          </div>

                          <div
                            v-if="filteredPieces.length === 0"
                            class="text-center p-3 text-muted"
                          >
                            Aucune pièce trouvée
                          </div>
                        </div>
                      </div>
                    </div>

                    <small class="text-muted mt-2 d-block">
                      <fa icon="info-circle" class="me-1" />
                      Sélectionnez les pièces requises pour ce motif
                    </small>
                  </div>

                  <!-- Boutons d'action -->
                  <div class="d-flex gap-2 pt-3">
                    <button type="submit" class="btn btn-primary px-4">
                      <fa icon="save" class="me-1"></fa>
                      Enregistrer le motif
                    </button>
                    <button type="button" class="btn btn-outline-danger px-4" @click="resetForm">
                      <fa icon="close" class="me-1"></fa>
                      Réinitialiser
                    </button>
                  </div>
                </form>
              </div>

              <!-- Aperçu en temps réel -->
              <div class="col-lg-4 d-md-flex d-none">
                <div class="card border-0 bg-light h-100">
                  <div class="card-body">
                    <h4 class="h6 mb-3 text-dark"><i class="bi bi-eye me-2"></i>Aperçu du motif</h4>

                    <div class="preview-card">
                      <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 class="fw-bold mb-1">
                            {{ newMotif.name || 'Nom du motif' }}
                          </h5>
                          <div v-if="newMotif.urgency" class="mt-2">
                            <span class="badge" :class="urgencyBadgeClass">
                              {{ urgencyLabel }}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div v-if="selectedPiecesList.length > 0" class="mt-4">
                        <h6 class="fw-semibold mb-2">
                          <i class="bi bi-paperclip me-1"></i>
                          Pièces requises
                        </h6>
                        <ul class="list-group list-group-flush">
                          <li
                            v-for="piece in selectedPiecesList"
                            :key="piece.id"
                            class="list-group-item bg-transparent border-0 px-0 py-1"
                          >
                            <i class="bi bi-check-circle text-success me-2"></i>
                            {{ piece.name }}
                          </li>
                        </ul>
                      </div>

                      <div v-else class="mt-4 text-center text-muted py-4">
                        <fa icon="folder-x" class="fs-4 d-block mb-2"></fa>
                        Aucune pièce sélectionnée
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Onglet Liste -->
          <div v-else class="fade-in">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <div class="row w-100 d-flex align-items-center">
                <div class="col-12 col-lg-5 mb-2">
                  <h3 class="h5 mb-0 text-dark">
                    <fa icon="list" />
                    Tous les motifs ({{ motifs.length }})
                  </h3>
                </div>
                <div class="col-lg-7 col-12 text-end">
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="search"></fa>
                    </span>
                    <input
                      type="search"
                      class="form-control"
                      v-model="searchQuery"
                      placeholder="Rechercher un motif..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Liste des motifs -->
            <div class="table-responsive">
              <table class="table table-hover align-middle">
                <thead>
                  <tr>
                    <th width="60">#</th>
                    <th>Motif</th>
                    <th>Urgence</th>
                    <th>Pièces</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="motif in filteredMotifs" :key="motif.id">
                    <td class="fw-bold text-muted">{{ motif.id }}</td>
                    <td>
                      <div class="fw-semibold">{{ motif.name }}</div>
                    </td>
                    <td>
                      <span class="badge" :class="getUrgencyBadgeClass(motif.urgency)">
                        {{ getUrgencyLabel(motif.urgency) }}
                      </span>
                    </td>
                    <td>
                      <div class="d-flex flex-wrap gap-1">
                        <span
                          v-for="pieceId in motif.pieces.slice(0, 3)"
                          :key="pieceId"
                          class="badge bg-light text-dark border"
                        >
                          {{ getPieceName(pieceId) }}
                        </span>
                        <span v-if="motif.pieces.length > 3" class="badge bg-secondary">
                          +{{ motif.pieces.length - 3 }}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div class="btn-group btn-group-sm">
                        <button class="btn btn-primary mx-1 rounded-4" @click="editMotif(motif)">
                          <fa icon="pencil"></fa>
                        </button>
                        <button
                          class="btn btn-outline-danger rounded-4"
                          @click="deleteMotif(motif.id)"
                        >
                          <fa icon="trash"></fa>
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr v-if="filteredMotifs.length === 0">
                    <td colspan="5" class="text-center py-5 text-muted">
                      <fa icon="inbox" class="fs-1 d-block mb-3" />
                      Aucun motif trouvé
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

  <!-- Modal pour ajouter une nouvelle pièce -->
  <div class="modal" id="addPieceModal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow-lg">
        <div class="modal-header border-0 pb-0">
          <h5 class="modal-title">
            <fa icon="plus-circle" class="text-primary me-2"></fa>
            Nouvelle pièce
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="addNewPiece">
            <div class="mb-3">
              <label class="form-label fw-semibold">Nom de la pièce *</label>
              <input
                type="text"
                class="form-control"
                v-model="newPieceName"
                placeholder="Ex: Carte d'identité, Justificatif de domicile..."
                maxlength="100"
                required
              />
              <small class="text-muted mt-1 d-block"> Maximum 100 caractères </small>
            </div>
            <div class="d-flex justify-content-end gap-2 pt-3">
              <button type="button" class="btn btn-outline-secondary" @click="showModal = false">
                Annuler
              </button>
              <button type="submit" class="btn btn-primary">
                <i class="bi bi-save me-1"></i>
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import fa from 'fontawesome'
import { ref, computed, onMounted, onUnmounted } from 'vue'

import '@/assets/css/motif.css'

export default {
  name: 'GestionMotifs',
  setup() {
    // États réactifs
    const activeTab = ref('add')
    const showModal = ref(false)
    const showDropdown = ref(false)
    const searchTerm = ref('')
    const searchQuery = ref('')
    const newPieceName = ref('')

    // Données
    const motifs = ref([
      { id: 1, name: 'Demande de congé', urgency: 2, pieces: [1, 2] },
      { id: 2, name: 'Certificat médical', urgency: 3, pieces: [3, 4] },
      { id: 3, name: 'Attestation de travail', urgency: 1, pieces: [2, 5] },
    ])

    const pieces = ref([
      { id: 1, name: 'Lettre manuscrite' },
      { id: 2, name: "Pièce d'identité" },
      { id: 3, name: 'Attestation de travail' },
      { id: 4, name: 'Certificat médical' },
      { id: 5, name: 'Décision administrative' },
      { id: 6, name: 'Justificatif de domicile' },
      { id: 7, name: "Avis d'imposition" },
    ])

    const newMotif = ref({
      id: null,
      name: '',
      urgency: 2,
      pieces: [],
    })

    // Niveaux d'urgence
    const urgencyLevels = [
      {
        id: 1,
        label: 'Faible',
        description: 'Pas pressé',
        class: 'bg-success',
        icon: 'check-circle',
      },
      {
        id: 2,
        label: 'Moyenne',
        description: 'À traiter vite',
        class: 'bg-warning',
        icon: 'hourglass',
      },
      {
        id: 3,
        label: 'Élevée',
        description: 'Urgent',
        class: 'bg-danger',
        icon: 'exclamation-triangle',
      },
    ]

    // Computed properties
    const selectedPiecesList = computed(() => {
      return pieces.value.filter((piece) => newMotif.value.pieces.includes(piece.id))
    })

    const filteredPieces = computed(() => {
      return pieces.value.filter((piece) =>
        piece.name.toLowerCase().includes(searchTerm.value.toLowerCase()),
      )
    })

    const filteredMotifs = computed(() => {
      if (!searchQuery.value) return motifs.value
      return motifs.value.filter((motif) =>
        motif.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
      )
    })

    const urgencyLabel = computed(() => {
      const level = urgencyLevels.find((l) => l.id === newMotif.value.urgency)
      return level ? level.label : ''
    })

    const urgencyBadgeClass = computed(() => {
      const level = urgencyLevels.find((l) => l.id === newMotif.value.urgency)
      return level ? level.class : 'bg-secondary'
    })

    // Méthodes
    const togglePiece = (pieceId) => {
      const index = newMotif.value.pieces.indexOf(pieceId)
      if (index === -1) {
        newMotif.value.pieces.push(pieceId)
      } else {
        newMotif.value.pieces.splice(index, 1)
      }
    }

    const removePiece = (pieceId) => {
      const index = newMotif.value.pieces.indexOf(pieceId)
      if (index !== -1) {
        newMotif.value.pieces.splice(index, 1)
      }
    }

    const addMotif = () => {
      if (!newMotif.value.name.trim()) {
        alert('Veuillez saisir un nom pour le motif')
        return
      }

      if (newMotif.value.id) {
        // Édition
        const index = motifs.value.findIndex((m) => m.id === newMotif.value.id)
        if (index !== -1) {
          motifs.value[index] = { ...newMotif.value }
        }
      } else {
        // Nouveau
        const newId = Math.max(...motifs.value.map((m) => m.id), 0) + 1
        motifs.value.push({
          id: newId,
          ...newMotif.value,
        })
      }

      resetForm()
      activeTab.value = 'list'
    }

    const editMotif = (motif) => {
      newMotif.value = { ...motif }
      activeTab.value = 'add'
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const deleteMotif = (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer ce motif ?')) {
        motifs.value = motifs.value.filter((m) => m.id !== id)
      }
    }

    const addNewPiece = () => {
      if (!newPieceName.value.trim()) {
        alert('Veuillez saisir un nom pour la pièce')
        return
      }

      const newId = Math.max(...pieces.value.map((p) => p.id), 0) + 1
      pieces.value.push({
        id: newId,
        name: newPieceName.value,
      })

      newPieceName.value = ''
      showModal.value = false
    }

    const resetForm = () => {
      newMotif.value = {
        id: null,
        name: '',
        urgency: 2,
        pieces: [],
      }
    }

    const getUrgencyLabel = (urgencyId) => {
      const level = urgencyLevels.find((l) => l.id === urgencyId)
      return level ? level.label : 'Non défini'
    }

    const getUrgencyBadgeClass = (urgencyId) => {
      const level = urgencyLevels.find((l) => l.id === urgencyId)
      return level ? level.class : 'bg-secondary'
    }

    const getPieceName = (pieceId) => {
      const piece = pieces.value.find((p) => p.id === pieceId)
      return piece ? piece.name : 'Pièce inconnue'
    }

    // Fermer le dropdown en cliquant à l'extérieur
    const handleClickOutside = (event) => {
      if (!event.target.closest('.multiselect-container')) {
        showDropdown.value = false
      }
    }

    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

    return {
      // États
      activeTab,
      showDropdown,
      searchTerm,
      searchQuery,
      newPieceName,

      // Données
      motifs,
      pieces,
      newMotif,
      urgencyLevels,

      // Computed
      selectedPiecesList,
      filteredPieces,
      filteredMotifs,
      urgencyLabel,
      urgencyBadgeClass,

      // Méthodes
      togglePiece,
      removePiece,
      addMotif,
      editMotif,
      deleteMotif,
      addNewPiece,
      resetForm,
      getUrgencyLabel,
      getUrgencyBadgeClass,
      getPieceName,
    }
  },
}
</script>
