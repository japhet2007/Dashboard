<template>
  <div class="container mt-5 pt-5">
    <!-- En-tête -->
    <div
      class="btn-primary text-white p-3 rounded-2 mb-4 d-flex justify-content-between align-items-center"
    >
      <h2 class="mb-0">
        <fa icon="building" class="me-2" />
        Gestion des départements
      </h2>

      <SidebarItem icon="list" label="Lister les départements" route="/departments" />
    </div>

    <!-- Carte formulaire -->
    <div class="card shadow-sm border-0">
      <div class="card-header bg-transparent border-0 pb-0 py-3">
        <h4 class="card-title">
          <fa icon="circle-plus" class="me-2" />
          <span v-if="updating == false">Création d’un département</span>
          <span v-else>Mise a jour d’un département</span>
        </h4>
        <p class="text-muted mb-0">Renseignez le nom du département à enregistrer</p>
      </div>

      <div class="card-body">
        <form method="post" @submit.prevent="addDepartement">
          <!-- Libellé -->
          <div class="mb-4">
            <div class="form-floating">
              <input
                type="text"
                class="form-control bg-gray"
                id="libelle"
                name="libelle"
                placeholder="Nom du département"
                v-model="departement.libelle"
                @input="verifSize()"
                
              />
              <label for="libelle">
                <fa icon="tag" class="me-2" />
                Libellé du département
              </label>
            </div>
            <span class="text-danger py-3" v-if="error"
              ><fa icon="warning" /> Veuillez remplir ce champs !</span
            >
          </div>

          <!-- Actions -->
          <div class="d-flex justify-content-start gap-3">
            <button
              type="button"
              v-if="updating == false"
              class="btn btn-primary px-4"
              @click.prevent="addDepartement()"
            >
              <fa icon="circle-plus" class="me-2" />
              <span>Ajouter un departement</span>
            </button>
            <button
              type="button"
              v-else
              class="btn btn-primary px-4"
              @click.prevent="modifierDepartement(departement.id, departement.libelle)"
            >
              <fa icon="edit" class="me-2" />
              <span>Enregistrer la modification</span>
            </button>

            <button type="reset" class="btn btn-outline-danger px-4">
              <fa icon="xmark" class="me-2" />
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <div class="container py-3">
    <!-- Carte liste -->
    <div class="card shadow-sm border-0">
      <!-- Header carte -->
      <div class="card-header bg-transparent border-0 pb-0 my-3">
        <h2 class="card-title">
          <fa icon="list" class="me-2" />
          Liste des départements
        </h2>
        <!-- <p class="text-muted mb-0">
                Consultez et gérez les départements enregistrés
            </p> -->
      </div>

      <div class="card-body">
        <!-- En-tête colonnes -->
        <div class="row fw-semibold bg-gray py-3 text-muted border-bottom pb-2 mb-3">
          <div class="col-md-1 text-center">#</div>
          <div class="col-md-8">
            <fa icon="tag" class="me-1" />
            Libellé
          </div>
          <div class="col-md-3 text-center">Actions</div>
        </div>

        <!-- Ligne département -->
        <div
          v-for="(dep, index) in departements"
          :key="dep.id"
          class="row align-items-center py-2 border-bottom"
        >
          <div class="col-md-1 text-center">
            <span>{{ index + 1 }}</span>
          </div>

          <div class="col-md-8 fw-semibold">{{ dep.libelle.toUpperCase() }}</div>

          <div class="col-md-3 text-center">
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
                  <a class="dropdown-item" @click.prevent="fillForm(dep.id, dep)">
                    <fa icon="pen" class="me-2" />
                    Modifier
                  </a>
                </li>
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <a
                    class="dropdown-item text-danger"
                    data-id="dep.id"
                    @click.prevent="deleteDepartement(dep.id)"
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
</template>
<script setup>
import { ref } from 'vue'
import { onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import departementAPI from '@/Services/DepartementAPI'
import Swal from 'sweetalert2'

//Initialisation du tost
const toast = useToast()
const error = ref(false)


const verifSize=()=>{
    if(departement.value.libelle.length>0){
        error.value=false;
    }
}


// Swal.fire("hello");
//Tableau de departements
let departements = ref([])

let updating = ref(false)

//Departement
const departement = ref({
  id: '',
  libelle: '',
})

//Modification d'un departement
const fillForm = async (id, dep) => {
  updating = true
  departement.value.libelle = dep.libelle
  departement.value.id = id
  // updateLib.value=dep.libelle;
  console.log(id)
  console.log(dep)
}
const resetForm = () => {
  departement.value.libelle = null
}
const modifierDepartement = async () => {
  console.log(departement.value.id)
  console.log(departement.value.libelle)
  try {
    await departementAPI.update({ libelle: departement.value.libelle }, departement.value.id)
    toast.success(`Departement ${departement.value.libelle} mis a jour avec succes`)
    loadDepartements()
    resetForm()
  } catch (error) {
    console.error("Erreur lors de l'a mise a jour du departement", error)
    toast.error(`Erreur lors de l'a mise a jour du departement ${error}`)
  }
  updating = false

  // console.log('Département à modifier')
}

//Suppression d'un departement
const deleteDepartement = async (id) => {
  console.log(`id=${id}`)

  //confirmation
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: 'Cette action est irréversible !',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler',
  })
  if (result.isConfirmed) {
    //Suppression
    try {
      await departementAPI.delete(id)
      toast.success(`Departement supprime avec succes`)
      loadDepartements()
    } catch (error) {
      console.error('Erreur lors de la suppression du departement')
      toast.error('Erreur lors de la suppression du departement')
    }
  }
}

const loadDepartements = async () => {
  try {
    const response = await departementAPI.getAll()
    departements.value = response.data
  } catch (error) {
    toast.error('Erreur lors du chargement des départements')
  }
}

const verification = () => {
  if (!departement.value.libelle) {
    error.value = true;
    return false;
  }
  return true;
}

// alert();
//Ajout dans la bd
const addDepartement = async () => {
  if (verification()) {
    updating = false
    console.log('Département à ajouter:', departement.value)
    try {
      await departementAPI.create(departement.value)
      toast.success('Element ajoute avec succes')
      loadDepartements()
      resetForm()
      // alert("Département ajouté avec succès")
    } catch (error) {
      toast.error("Erreur lors de l'ajout du département")
      console.error("Erreur lors de l'ajout du département:", error)
    }
  } else {
    error.value = true;
  }
}

onMounted(() => {
  loadDepartements()
})
</script>
