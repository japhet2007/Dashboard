
<template>
  <div class="container mt-5 pt-5">
    <!-- En-tête -->
    <div
      class="btn-primary text-white p-1 py-3 rounded-2 mb-4 d-flex justify-content-between align-items-center"
    >
      <div class="row w-100">
        <div class="col-12 col-lg-8">
          <h2 class="mb-0">
            <fa icon="layer-group" class="me-2" />
            Gestion des niveaux
          </h2>
        </div>
        <div class="col-12 col-lg-4 py-2 text-end">
          <router-link to="/levels" class="btn btn-light text-light mx-2 py-2 px-3">
            <fa icon="list" /> Liste des Niveaux
          </router-link>
        </div>
      </div>
    </div>

    <!-- Carte formulaire -->
    <div class="card shadow-sm border-0 py-3">
      <div class="card-header bg-transparent border-0 pb-0">
        <h3 class="card-title my-3">
          <fa icon="circle-plus" class="me-2 text-dark" />
          Création d’un nouveau niveau
        </h3>
        <p class="text-muted mb-0">
          Renseignez les informations nécessaires pour créer un niveau hiérarchique
        </p>
      </div>

      <div class="card-body">
        <form>
          <!-- Ligne 1 : libellé + ordre -->
          <div class="row g-3 mb-3">
            <div class="col-md-8">
              <div class="form-floating">
                <input
                  type="text"
                  class="form-control"
                  id="libelle"
                  placeholder="Nom du niveau"
                  v-model="niveau.libelle"
                />
                <label for="libelle">
                  <fa icon="tag" class="me-2" />
                  Nom du niveau
                </label>
              </div>
            </div>

            <div class="col-md-4">
              <div class="form-floating">
                <input type="number" class="form-control" id="ordre" placeholder="Ordre" v-model="niveau.ordre" />
                <label for="ordre">
                  <fa icon="sort-numeric-up" class="me-2" />
                  Ordre
                </label>
              </div>
            </div>
          </div>

          <!-- Ligne 2 : Responsable -->
          <div class="mb-3">
            <label class="form-label fw-semibold">
              <fa icon="user-gear" class="me-2" />
              Responsable du niveau
            </label>

            <select class="form-select py-3" v-model="niveau.responsable_id">
              <option selected>Choisir un responsable</option>
              <option v-for="traitant in responsables" :key="traitant.id" :value="traitant.id">{{ traitant.nom[0].toUpperCase()+traitant.nom.slice(1) +' ' + traitant.prenom }}</option>
            </select>
          </div>

          <!-- Ligne 3 : Département -->
          <div class="mb-4">
            <label class="form-label fw-semibold">
              <fa icon="building" class="me-2" />
              Département d’appartenance
            </label>

            <select class="form-select py-3" v-model="niveau.departement_id">
              <option selected disabled>Choisir un département</option>
              <option v-for="depart in dep" :key="depart.id" :value="depart.id">{{ depart.libelle }}</option>
              
            </select>
          </div>

          <!-- Actions -->
          <div class="d-flex justify-content-start gap-3">
            <button type="button" @click="addNiveaux" class="btn-primary border-0 rounded text-white px-4">
              <fa icon="circle-plus" class="me-2" />
              Ajouter le niveau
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
</template>
<script setup>
import { useToast } from 'vue-toastification'
// import '@/assets/css/addLevel.css';
import departementAPI from '@/Services/DepartementAPI';
import traitantAPI from '@/Services/TraitantAPI';
import levelApi from '@/Services/levelAPI';
import { onMounted, ref } from 'vue';

let dep=ref([]);
let responsables=ref([]);

const niveau=ref({
  libelle:'',
  ordre:'',
  responsable_id: null,
  departement_id: null,
})
const toast = useToast();


onMounted(()=>{
  loadDepartements();
  loadTraitants();
})

const addNiveaux = async () =>{
  try {
    const response = await levelApi.create(niveau.value);
    toast.success('Niveau ajouté avec succès');

    niveau.value.libelle='';
    niveau.value.ordre='';
    niveau.value.responsable_id='';
    niveau.value.departement_id='';

    console.log(response);

  } catch (error) {
    toast.error('Erreur lors de l\'ajout du niveau');
}

}

const loadDepartements = async () => {
  try {
    const response = await departementAPI.getAll();
    dep.value = response.data;
  } catch (error) {
    toast.error('Erreur lors du chargement des départements');
  }
}
const loadTraitants = async () => {
  try {
    const response = await traitantAPI.getAll();
    responsables.value = response.data.traitants;
    // responsables.value.map((e)=> console.log(e));
    console.log("Chargement des traitants: "+responsables.value[0]);
  } catch (error) {
    toast.error('Erreur lors du chargement des traitants')
  }
}
</script>