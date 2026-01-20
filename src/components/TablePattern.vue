<template>
  <div>
    <div class="card bg-light border-0">
      <div class="bg-blue p-2 border-3">
        <h3 class="text-white">Liste des Traitants</h3>
      </div>
      <div class="card-body">
        <DataTable
          :data="data"
          class="nowrap table table-striped table-bordered"
          :options="options"
          style="width: 100%"
        >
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
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from 'datatables.net-vue3'
import fa from 'fontawesome'
import Swal from 'sweetalert2'

// Chaque ligne est un tableau correspondant aux colonnes du thead
const data = ref([
  [1, 'Dupont', 'Alice', 'alica@gmail.com', '0601020304'],
  [2, 'Martin', 'Lucas', 'lucas@gmail.com', '0601020305'],
  [3, 'Bernard', 'Sofia', 'sofia@gmail.com', '0601020306'],
  [4, 'Moreau', 'Ethan', 'ethan@gmail.com', '0601020307'],
])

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
