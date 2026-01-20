<template>
  <div>
    <div class="card bg-white border-0">
      <div class="card-header d-flex justify-content-between">
        <div class="left">Liste des Traitants</div>
        <div class="right">
          <RouterLink class="btn btn-primary" to="/AddTraitant">Ajouter un Traitant</RouterLink>
        </div>
      </div>
      <div class="card-body">
        <DataTable class="nowrap table" :options="options" style="width: 100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>email</th>
              <th>telephone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in data" :key="t.id">
              <td>{{ t[0] }}</td>
              <td>{{ t[1] }}</td>
              <td>{{ t[2] }}</td>
              <td>{{ t[3] }}</td>
              <td>{{ t[4] }}</td>
              <td>
                <button type="button" class="btn p-2 btn-primary text-white rounded-3 mx-3">
                  Modifier
                </button>
                <button type="button" class="btn btn-danger bg-blue">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from 'datatables.net-vue3'
const goToAddTraitant = () => {
  router.push('/addTraitant')
}
// Chaque ligne est un tableau correspondant aux colonnes du thead
const data = ref([
  [1, 'Dupont', 'Alice', 'qwerty@gmail.com', 78756475],
  [2, 'Martin', 'Lucas', 'qwerty@gmail.com', 78756475],
  [3, 'Bernard', 'Sofia', 'qwerty@gmail.com', 78756475],
])

// Handle delegated clicks from action buttons rendered as HTML inside cells

// let btnUpdate=document.getElementById("btnUpdate");
// btnUpdate.addEventListener("click", ()=>{
//     showAlert();
// })
// const showAlert = () => {
//     Swal.fire({
//         title: "Succes",
//         icon: "success",
//         text: "Felicitation vous venez de cliquer !!!",
//         confirmButtonText: "D'accord Merci!"
//     })
// }

const options = ref({
  paging: true,
  searching: true,
  info: false,
  responsive: true,
  language: {
    processing: 'Traitement en cours...',
    search: 'Rechercher&nbsp;:',
    lengthMenu: 'Afficher _MENU_ éléments',
    info: 'Affichage de l’élément _START_ à _END_ sur _TOTAL_ éléments',
    infoEmpty: 'Affichage de l’élément 0 à 0 sur 0 élément',
    infoFiltered: '(filtré de _MAX_ éléments au total)',
    loadingRecords: 'Chargement en cours...',
    zeroRecords: 'Aucun élément à afficher',
    emptyTable: 'Aucune donnée disponible dans le tableau',
    paginate: {
      // first: "Premier",
      previous: 'Précédent',
      next: 'Suivant',
      // last: "Dernier"
    },
  },
  pageLength: 5, // nombre d’éléments par défaut
  lengthMenu: [5, 10, 25, 50], // choix dans le select
  select: {
    style: 'multi',
  },
})
</script>
