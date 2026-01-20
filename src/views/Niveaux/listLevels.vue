<template>
  <div class="container mt-5 pt-5">
    <!-- En-tête -->
    <div
      class="btn-primary text-white p-3 rounded-2 mb-4 d-flex justify-content-between align-items-center"
    >
      <h2 class="mb-0">
        <fa icon="layer-group" class="me-2" />
        Gestion des niveaux
      </h2>

      <SidebarItem icon="circle-plus" label="Nouveau niveau" route="/addLevel" />
    </div>

    <!-- Carte liste -->
    <div class="card shadow-sm border-0">
  <!-- Header -->
  <div class="text-dark py-3 px-3 d-flex justify-content-between align-items-center">
    <h2 class="card-title mb-0">
      <fa icon="layer-group" class="me-2" />
      Liste des niveaux
    </h2>

    <router-link to="/addLevel" class="btn btn-primary text-white">
      <fa icon="circle-plus" class="me-2" />
      Nouveau niveau
    </router-link>
  </div>

 <div class="card-body border"> 
  <!-- En-tête colonnes -->
  <div class="row fw-semibold text-muted border-bottom pb-2 mb-2 align-items-center ps-3">
    <div class="col-md-1 text-center">#</div>
    <div class="col-md-3">
      <fa icon="tag" class="me-1" />
      Libellé
    </div>
    <div class="col-md-3">
      <fa icon="building" class="me-1" />
      Département
    </div>
    <div class="col-md-3">
      <fa icon="user-gear" class="me-1" />
      Responsable
    </div>
    <div class="col-md-2 text-center">Actions</div>
  </div>

  <!-- Lignes -->
  <div
    v-for="(niveau, index) in niveaux"
    :key="niveau.id"
    class="row align-items-center border-bottom py-2"
  >
    <!-- Numéro -->
    <div class="col-md-1 text-center fw-semibold">
      {{ index + 1 }}
    </div>

    <!-- Libellé -->
    <div class="col-md-3 text-start fw-semibold">
      {{ niveau.libelle + ' ' + niveau.ordre }}
    </div>

    <!-- Département -->
    <div class="col-md-3 text-start">
      {{ niveau.departement?.libelle ?? '—' }}
    </div>

    <!-- Responsable -->
    <div class="col-md-3 text-start">
      <!-- <fa icon="user" class="me-1 text-muted" /> -->
      {{ 
        niveau.responsable
          ? niveau.responsable.nom.charAt(0).toUpperCase() + niveau.responsable.nom.slice(1)
            + ' ' +
            niveau.responsable.prenom.charAt(0).toUpperCase() + niveau.responsable.prenom.slice(1)
          : '—'
      }}
    </div>

    <!-- Actions -->
    <div class="col-md-2 text-center">
      <div class="dropdown">
        <button class="btn btn-sm btn-dark" data-bs-toggle="dropdown">
          <fa icon="ellipsis-vertical" />
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li>
            <a class="dropdown-item">
              <fa icon="pen" class="me-2" /> Modifier
            </a>
          </li>
          <li><hr class="dropdown-divider" /></li>
          <li>
            <a class="dropdown-item text-danger" @click="deleteNiveau(niveau.id)">
              <fa icon="trash" class="me-2" /> Supprimer
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

</div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import traitantAPI from '@/Services/TraitantAPI'
import '@/assets/css/listLevel.css'
import levelApi from '@/Services/levelAPI';
import { useToast } from 'vue-toastification';
import Swal from 'sweetalert2'

const toast = useToast();
const traitants = ref([]);
const niveaux=ref([]);


onMounted(() => {
  // loadTraitants();
  loadNiveaux();
})

const loadNiveaux=async()=>{
  try {
    const response = await levelApi.getAll();
    niveaux.value = response.data;
    console.log(niveaux.value);
  } catch (error) {
    toast.error('Erreur lors du chargement des niveaux');
  }
}

const deleteNiveau = async (id) => {
  console.log(`id=${id}`);
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: 'Cette action est irréversible !',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#1F47BB',
    cancelButtonColor: '#FF5252',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler',
  });

  if (result.isConfirmed) {
    try {
      await levelApi.delete(id);
      // Supprimer localement dans le tableau sans recharger
      niveaux.value = niveaux.value.filter(niveau => niveau.id !== id);
      toast.success('Niveau supprimé avec succès');
    } catch (error) {
      toast.error('Erreur lors de la suppression du niveau');
    }
  }
};



const loadTraitants = async () => {
  try {
    const response = await traitantAPI.getAll()
    traitants.value = response.data.traitants // 👈 IMPORTANT
  } catch (error) {
    console.error('Erreur chargement traitants', error)
  }
}
</script>

