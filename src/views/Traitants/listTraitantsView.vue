<template>
  <div class="container mt-5 pt-5">
    <!-- En-tête -->
    <div
      class="btn-primary text-white p-3 rounded-2 mb-4 d-flex justify-content-between align-items-center"
    >
      <h2 class="mb-0">
        <fa icon="user-gear" class="me-2" />
        Gestion des traitants
      </h2>

      <SidebarItem icon="list" label="Lister les traitants" route="/workers" />
    </div>

    <!-- Tableau des traitants -->
    <div class="card bg-white shadow-sm border-0 p-3">
      <!-- Stats -->
      <div class="row g-3 mb-4 d-none d-lg-flex">
        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon bg-primary">
              <fa icon="users" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.total ? stats.total : 'Aucun' }}</h3>
              <p class="mb-0 text-muted">Traitants trouvés</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon" style="background-color: brown">
              <fa icon="user-shield" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.admin ? stats.admin : 'Aucun' }}</h3>
              <p class="mb-0 text-muted">Nombre Admin</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-lg-4 col-12">
          <div class="stat-card">
            <div class="stat-icon" style="background-color: green">
              <fa icon="user-tie" />
            </div>
            <div>
              <h3 class="mb-0">{{ stats.traitant ? stats.traitant : 'Aucun' }}</h3>
              <p class="mb-0 text-muted">Nombre Traitant</p>
            </div>
          </div>
        </div>
      </div>
      <div class="card-body">
        <!-- En-tête colonnes -->
        <div class="row fw-semibold bg-gray py-3 text-muted border-bottom pb-2 mb-3">
          <div class="col-md-1 text-center">#</div>
          <div class="col-md-2">
            <fa icon="tag" class="me-1" />
            Nom
          </div>
          <div class="col-md-2">
            <fa icon="tag" class="me-1" />
            Prenom
          </div>
          <div class="col-md-2">
            <fa icon="file-lines" class="me-1" />
            Email
          </div>
          <div class="col-md-3 text-center">
            <fa icon="users" class="me-1" />
            Role
          </div>
          <div class="col-md-2 text-center">Actions</div>
        </div>

        <!-- Ligne département -->
        <div
          v-for="(traitant, index) in traitants"
          :key="traitant.id"
          class="row align-items-center py-2 border-bottom"
        >
          <div class="col-md-1 text-center">
            <span>{{ index + 1 }}</span>
          </div>

          <div class="col-md-2 fw-semibold">{{ traitant.nom }}</div>
          <div class="col-md-2 fw-semibold">{{ traitant.prenom }}</div>
          <div class="col-md-3 fw-semibold">{{ traitant.email }}</div>
          <div class="col-md-2 fw-semibold">{{ traitant.role }}</div>
          <div class="col-md-2 text-center">
            <div class="dropdown">
              <button class="btn btn-sm btn-dark" data-bs-toggle="dropdown">
                <fa icon="ellipsis-vertical" />
              </button>

              <ul class="dropdown-menu dropdown-menu-end">
                <!-- <li>
                  <a class="dropdown-item" href="#">
                    <fa icon="eye" class="me-2" />
                    Voir
                  </a>
                </li> -->
                <li>
                  <a class="dropdown-item" @click="openDetailModal(traitant)">
                    <fa icon="eye" class="me-2" />
                    Voir Details
                  </a>
                </li>
                <li>
                  <hr class="dropdown-divider" />
                </li>
                <li>
                  <a class="dropdown-item">
                    <fa icon="pen" class="me-2" />
                    Modifier
                  </a>
                </li>
                <li>
                  <hr class="dropdown-divider" />
                </li>
                <li>
                  <a class="dropdown-item">
                    <fa icon="file-lines" class="me-2" />
                    Voir les requetes
                  </a>
                </li>
                <li>
                  <hr class="dropdown-divider" />
                </li>
                <li>
                  <a class="dropdown-item">
                    <fa icon="layer-group" class="me-2" />
                    Niveaux Suivis
                  </a>
                </li>

                <li>
                  <hr class="dropdown-divider" />
                </li>
                <li>
                  <a
                    class="dropdown-item text-danger"
                    data-id="dep.id"
                    @click.prevent="deleteTraitant(traitant.id)"
                  >
                    <fa icon="trash" class="me-2" />
                    Supprimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Exemple si aucun département -->
        <!-- <div class="text-center text-muted py-4">
                <fa icon="circle-info" class="me-2" />
                Aucun département enregistré
            </div> -->
      </div>
    </div>
  </div>

  <!-- Modal de details -->
  <div
    v-if="isModalOpened"
    class="modal fade d-block"
    tabindex="-1"
    :class="{ show: isModalOpened }"
  >
    <div class="modal-dialog modal-dialog-centered rounded-0">
      <div class="modal-content border-0 rounded-2">
        <!-- HEADER -->
        <div class="modal-header bg-primary text-white py-3">
          <h5 class="modal-title fw-semibold">
            <fa icon="user" class="me-2" />
            Détails du traitant
          </h5>
          <button type="button" class="btn-close bg-white" @click="isModalOpened = false"></button>
        </div>

        <!-- BODY -->
        <div class="modal-body px-4 py-4">
          <div class="row">
            <div class="col-4 p-0">
              <div class="row">
                <div class="col-12">
                  <img
                    v-if="traitant.photo"
                    :src="`${baseURL}storage/${traitant.photo}`"
                    class="profile-img mb-3"
                    alt="Photo du Traitant"
                  />
                  <div class="fw-bold mb-0">{{ traitant.nom.toUpperCase() }} {{ traitant.prenom[0].toUpperCase()+ traitant.prenom.slice(1)}}</div>
                  <small class="text-center">Profil du traitant</small>
                </div>
              </div>
              <div class="row py-2">
                <div class="col-12">
                  <span class="text-white bg-primary p-2 rounded-3">
                   {{ traitant.role }}
                  </span>
                </div>
              </div>
            </div>
            <div class="col-8">
              <div class="row">
                <h6 class="text-primary fw-bold">
                  <fa icon="user" class="mx-2" /> <span>Informations personnelles</span>
                </h6>
                <hr class="border-4" />
              </div>
              <div class="row gy-4">
                <span><span class="fw-bold">Nom:</span> {{ traitant.nom.toUpperCase() }}</span>
                <span><span class="fw-bold">Prenom:</span> <span>{{ traitant.prenom[0].toUpperCase()+ traitant.prenom.slice(1)  }}</span></span>
                <span><span class="fw-bold">Date de naissance:</span> {{ traitant.date_naissance }}</span>
                <span><span class="fw-bold">Email:</span> {{ traitant.email }}</span>
                <span><span class="fw-bold">Telephone:</span> {{ traitant.telephone }}</span>
              </div>
            </div>
          </div>
          <div class="row d-flex justify-content-start w-100">
            <hr class="border-4" />
            <div class="col-7 py-2 d-flex justify-content-around">
               <button
                class="btn p-2 border shadow-sm bg-primary text-white"
                
              >
                <fa icon="file" class="me-1" />
                Activite
              </button>
              <button
                class="btn p-2 border shadow-sm bg-dark text-white shadow-sm"
                @click="isModalOpened = false"
              >
                <fa icon="times" class="me-1" />
                Fermer
              </button>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import TraitantAPI from '@/Services/TraitantAPI'
import Swal from 'sweetalert2'
const baseURL = ref('http://localhost:8000/')

let isModalOpened = ref(false)
//Initialisation du tost
const toast = useToast()

// Swal.fire("hello");
//Tableau de departements
let traitants = ref([])

//Departement
const traitant = ref({})
const openDetailModal = (t) => {
  isModalOpened.value = true
  traitant.value = t
  console.log(traitant.value)
}
const stats = ref({
  total: 0,
  admin: 0,
  traitant: 0,
})
//Modification d'un departement
// const fillForm = async (id, dep) => {
//   updating = true
//   departement.value.libelle = dep.libelle
//   departement.value.id = id
//   // updateLib.value=dep.libelle;
//   console.log(id)
//   console.log(dep)
// }
// const resetForm = () => {
//   value.libelle = null
// }
// const modifierTraitant = async () => {
//   console.log(departement.value.id)
//   console.log(departement.value.libelle)
//   try {
//     await departementAPI.update({ libelle: departement.value.libelle }, departement.value.id)
//     toast.success(`Departement ${departement.value.libelle} mis a jour avec succes`)
//     loadDepartements()
//     resetForm()
//   } catch (error) {
//     console.error("Erreur lors de l'a mise a jour du departement", error)
//     toast.error(`Erreur lors de l'a mise a jour du departement ${error}`)
//   }
//   updating = false

//   // console.log('Département à modifier')
// }

//Suppression d'un traitant
const deleteTraitant = async (id) => {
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
      await TraitantAPI.delete(id)
      toast.success(`Traitant supprime avec succes`)
      loadTraitants()
    } catch (error) {
      console.error('Erreur lors de la suppression du traitant')
      toast.error('Erreur lors de la suppression du traitant')
    }
  }
}

const loadTraitants = async () => {
  try {
    const response = await TraitantAPI.getAll()
    traitants.value = response.data.traitants
    stats.value = response.data.stats
  } catch (error) {
    toast.error('Erreur lors du chargement des traitants')
  }
}

// const verification = () => {
//   if (!departement.value.libelle) {
//     error.value = true
//     return false
//   }
//   return true
// }

onMounted(() => {
  loadTraitants()
})
</script>

<style>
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
  border: 0;
  inset: 5px;
  box-shadow: 0 3px 4px rgba(185, 182, 182, 0.801);
}
</style>
