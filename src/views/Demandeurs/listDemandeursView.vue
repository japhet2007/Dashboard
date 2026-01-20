<template>
  <div class="container py-5 mt-5">
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h2 class="mb-2 fw-bold">
            <fa icon="users" class="me-2" />
            Liste des Demandeurs
          </h2>
          <p class="mb-0 opacity-75">Gérez tous les demandeurs enregistrés</p>
        </div>
        <button class="btn btn-light text-white py-3" @click="this.$router.push('/addDemandeur')">
          <fa icon="circle-plus" class="me-2" />
          Nouveau Demandeur
        </button>
      </div>

      <!-- Filtres et Recherche -->
      <div class="filters-section bg-white shadow">
        <div class="row g-3">
          <div class="col-md-6 d-md-flex d-none">
            <div class="search-box bg-light">
              <!-- <fa icon="magnifying-glass" /> -->
              <input
                type="text"
                class="form-control"
                v-model="searchQuery"
                placeholder="Rechercher par nom, prénom ou email..."
              />
            </div>
          </div>

          <div class="col-lg-3 col-md-6 col-12">
            <select class="form-select" v-model="filterNiveau">
              <option value="">Tous les niveaux</option>
              <option v-for="niveau in niveaux" :key="niveau.id" :value="niveau.id">
                {{ niveau.label }}
              </option>
            </select>
          </div>

          <div class="col-lg-3 col-md-6 col-12">
            <select class="form-select" v-model="sortBy">
              <option value="nom">Trier par Nom</option>
              <option value="prenom">Trier par Prénom</option>
              <option value="email">Trier par Email</option>
              <option value="date">Plus récents</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="row g-3 mb-4 d-none d-lg-flex">
        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-primary">
              <fa icon="users" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.total == 0 ? 'Aucun' : stats.total }}</h3>
              <p class="mb-0 text-muted">Demandeurs trouvés</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-success">
              <fa icon="circle-check" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.actif == 0 ? 'Aucun' : stats.actif }}</h3>
              <p class="mb-0 text-muted">Demandeurs actifs</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-danger bg-gradient">
              <fa icon="graduation-cap" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.inactif == 0 ? 'Aucun' : stats.inactif }}</h3>
              <p class="mb-0 text-muted">Demandeurs inactifs</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Liste des demandeurs -->
      <div class="card-body py-3 border px-3">
        <!-- En-tête colonnes -->
        <div class="row fw-semibold bg-gray py-2 text-muted border-bottom pb-2 mb-3">
          <div class="col-md-1 text-center">#</div>
          <div class="col-md-3">
            <fa icon="tag" class="me-1" />
            Nom
          </div>
          <div class="col-md-2">
            <fa icon="sort-numeric-up" class="me-1" />
            Prenom
          </div>
          <div class="col-md-3">
            <fa icon="box" class="me-1" />
            Email
          </div>
          <div class="col-md-2">
            <fa icon="user-gear" class="me-1" />
            Etat
          </div>
          <div class="col-md-1 text-center">Actions</div>
        </div>

        <!-- Ligne niveau -->
        <div class="row border-bottom py-2" v-for="(dem, index) in demandeurs" :key="dem.id">
          <!-- <div class="col-md-1 text-center">
            <span class="badge text-dark">jkhjkjkj</span>
          </div> -->

          <div class="col-md-1 fw-semibold">{{ index + 1 }}</div>
          <div class="col-md-3 fw-semibold">{{ dem.nom }}</div>

          <div class="col-md-2 fw-semibold">{{ dem.prenom }}</div>

          <div class="col-md-3 fw-semibold">{{ dem.email }}</div>

          <div class="col-md-2 fw-semibold">
            <span
              :class="
                dem.etat
                  ? 'text-white rounded-pill px-2  py-1 btn-primary'
                  : 'text-white rounded-pill px-2  py-1 bg-danger'
              "
            >
              {{ dem.etat ? 'Actif' : 'Inactif' }}
            </span>
          </div>

          <div class="col-md-1 text-center">
            <div class="dropdown">
              <button class="btn btn-sm btn-dark" data-bs-toggle="dropdown">
                <fa icon="ellipsis-vertical" />
              </button>

              <ul class="dropdown-menu dropdown-menu-end">
                <li>
                  <a class="dropdown-item" @click="openDetailModal(dem)">
                    <fa icon="eye" class="me-2" />
                    Voir
                  </a>
                </li>
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <a class="dropdown-item">
                    <fa icon="file-lines" class="me-2 text-secondary" />
                    Afficher les requetes
                  </a>
                </li>
                <!-- <li>
                  <a class="dropdown-item" href="#">
                    <fa icon="pen" class="me-2" />
                    Modifier
                  </a>
                </li> -->
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <a class="dropdown-item text-danger" @click="supprimerDemandeur(dem.id)">
                    <fa icon="trash" class="me-2" />
                    Supprimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Bootstrap detail modal -->

        <div
          v-if="isModalOpened"
          class="modal fade d-block show modal-overlay"
          :class="{ show: isModalOpened }"
          tabindex="-1"
        >
          <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content shadow-lg border-0 rounded-4">
              <!-- HEADER -->
              <div class="modal-header bg-primary text-white py-3 rounded-top-4">
                <h5 class="modal-title fw-semibold">
                  <fa icon="user" class="me-2" />
                  Détails du demandeur
                </h5>
                <button
                  type="button"
                  class="btn-close bg-white"
                  @click="isModalOpened = false"
                ></button>
              </div>

              <!-- BODY -->
              <div class="modal-body px-4 py-4">
                <!-- PHOTO + NOM -->
                <div class="text-center mb-4">
                  <img
                    v-if="demandeur.photo"
                    :src="`${baseURL}storage/${demandeur.photo}`"
                    class="profile-img mb-3"
                    alt="Photo du demandeur"
                  />
                  <h5 class="fw-bold mb-0">{{ demandeur.nom }} {{ demandeur.prenom }}</h5>
                  <small class="text-muted">Profil du demandeur</small>
                </div>

                <hr />

                <!-- INFORMATIONS -->
                <div class="row g-3">
                  <div class="col-md-6">
                    <div class="info-box">
                      <fa icon="envelope" class="text-primary me-2" />
                      <strong>Email :</strong>
                      <div class="text-muted">{{ demandeur.email }}</div>
                    </div>
                  </div>

                  <div class="col-md-6">
                    <div class="info-box">
                      <fa icon="layer-group" class="text-primary me-2" />
                      <strong>Filiere :</strong>
                      <div class="text-muted">
                          {{ demandeur.niveau?.libelle?? '—' }}{{ demandeur.niveau?.ordre }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- FOOTER -->
              <div class="modal-footer bg-light rounded-bottom-4">
                <button class="btn-primary text-white" @click="isModalOpened = false">
                  <fa icon="times" class="me-1" />
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Exemple ligne vide -->
        <!-- <div class="text-center text-muted py-4">
                <fa icon="circle-info" class="me-2" />
                Aucun autre niveau enregistré
            </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import demandeurAPI from '@/Services/DemandeurAPI'
import { useToast } from 'vue-toastification'
const toast = useToast()
import Swal from 'sweetalert2'

const baseURL = ref('http://localhost:8000/')
const demandeur = ref({})

const stats = ref({
  total: 0,
  actif: 0,
  inactif: 0,
})

const isModalOpened = ref(false)
const searchQuery = ref('')
const sortBy = ref('nom')
const filterNiveau = ref('')

const demandeurs = ref([])

const openDetailModal = (dem) => {
  isModalOpened.value = true
  demandeur.value = dem
}

// const getDemandeur = async (id) => {
//   try {
//     const response = await demandeurAPI.get(id)
//     demandeur.value = response.data
//     console.log(demandeur.value)
//   } catch (error) {
//     toast.error('Erreur lors du chargement du demandeur')
//   }
// }
onMounted(() => {
  loadDemandeurs()
})
const supprimerDemandeur = async (id) => {
  console.log(`id=${id}`)

  //confirmation
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: 'Cette action est irréversible !',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#1F47BB',
    cancelButtonColor: '#FF5252',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler',
  })
  if (result.isConfirmed) {
    //Suppression
    try {
      await demandeurAPI.delete(id)
      toast.success(`Demandeur supprime avec succes`);

      const index = demandeurs.value.findIndex((d) => d.id === id);
      if (index !== -1) {

        // Mise à jour de la liste
        demandeurs.value.splice(index, 1);

        // Mise à jour automatique des stats
        stats.value.total = demandeurs.value.length;
        stats.value.actif = demandeurs.value.filter((d) => d.etat === 1).length;
        stats.value.inactif = demandeurs.value.filter((d) => d.etat === 0).length;
      }

    } catch (error) {
      console.error('Erreur lors de la suppression du demandeur')
      toast.error('Erreur lors de la suppression du demandeur')
    }
  }
}

const loadDemandeurs = async () => {
  try {
    const response = await demandeurAPI.getAll()
    console.log('reponse= ' + response.data)
    demandeurs.value = response.data.demandeurs
    stats.value = response.data.stats
    console.log(demandeurs.value)
    console.log(stats.value)
  } catch (error) {
    toast.error('Erreur lors du chargement des demandeurs')
  }
}

// const niveaux = ref([
//   { id: 1, label: 'Primaire' },
//   { id: 2, label: 'Collège' },
//   { id: 3, label: 'Lycée' },
//   { id: 4, label: 'Licence' },
//   { id: 5, label: 'Master' },
//   { id: 6, label: 'Doctorat' }
// ]);

// Données exemple - Remplacez par vos données réelles depuis l'API
</script>

<style scoped>
/* Fixer taille image modal */

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 20px;
}

.image-fixed {
  width: 120px; /* taille fixe */
  height: 80px;
  object-fit: cover; /* 🔥 clé */
  object-position: center;
}

.profile-img {
  width: 140px;
  height: 140px;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid #484c52;
  box-shadow: 0 8px 20px rgba(248, 246, 246, 0.15);
}

.info-box {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 15px;
  height: 100%;
}

.modal-content {
  animation: fadeInScale 0.3s ease-in-out;
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* End style modal */

.page-container {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(228, 227, 227, 0.1);
}

.page-header {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  color: white;
  padding: 30px;
  border-radius: 15px;
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.filters-section {
  background: #f8fafc;
  padding: 20px;
  border-radius: 15px;
  margin-bottom: 30px;
}

.search-box {
  position: relative;
}

.search-box i {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
}

.search-box .form-control {
  padding-left: 45px;
  border-radius: 10px;
  border: 2px solid #e2e8f0;
}

.search-box .form-control:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 0.2rem rgba(37, 99, 235, 0.25);
}

.form-select {
  border-radius: 10px;
  border: 2px solid #e2e8f0;
  padding: 10px 15px;
}

.form-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 0.2rem rgba(37, 99, 235, 0.25);
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 15px;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}

.stat-icon.bg-primary {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
}

.stat-icon.bg-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.stat-icon.bg-info {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.demandeur-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.demandeur-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.2);
  border-color: #2563eb;
}

.card-header-custom {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  padding: 30px;
  text-align: center;
  position: relative;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid white;
  object-fit: cover;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.badge-niveau {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.card-body-custom {
  padding: 20px;
}

.btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  border: none;
  border-radius: 10px;
  padding: 10px 25px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3);
}

.btn-sm {
  border-radius: 8px;
  font-weight: 500;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

/* .modal-content {
  background: white;
  border-radius: 20px;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
} */

/* .modal-header-custom {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  color: white;
  padding: 20px 30px;
  border-radius: 20px 20px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
} */

.btn-close-custom {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 5px;
  transition: transform 0.3s ease;
}

.btn-close-custom:hover {
  transform: rotate(90deg);
}

.modal-body-custom {
  padding: 30px;
}

.modal-footer-custom {
  padding: 20px 30px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-secondary,
.btn-danger {
  border-radius: 10px;
  padding: 10px 20px;
  font-weight: 600;
}
</style>
