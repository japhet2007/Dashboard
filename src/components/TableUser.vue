<script setup>
import { ref, computed } from 'vue'

// Colonne
const columns = [
  { label: 'ID', field: 'id', sortable: true },
  { label: 'Name', field: 'name', sortable: true },
  { label: 'Email', field: 'email', sortable: true },
  { label: 'Role', field: 'role', sortable: true },
]

const rows = ref([
  { id: 1, name: 'John Doe', email: 'trsdff@gmail.com', role: 'Admin' },
  { id: 2, name: 'Tablio Einstein', email: 'Tablio@gmail.com', role: 'Client' },
  { id: 3, name: 'Tablio Einstein', email: 'Tablio@gmail.com', role: 'Visiteur' },
  { id: 4, name: 'Tablio Einstein', email: 'Tablio@gmail.com', role: 'Arrivant' },
  { id: 5, name: 'Tablio Einstein', email: 'Tablio@gmail.com', role: 'Client' },
  { id: 6, name: 'Tablio Einstein', email: 'Tablio@gmail.com', role: 'Voleur' },
])

// Convert non-string values to strings so the datatable's built-in
// filtering (which calls `toLowerCase`) doesn't throw on numbers/objects.
</script>
<template>
  <div class="table-wrapper">
    <div class="container my-4">
      <h3>Liste des clients</h3>

      <!-- Filtres -->
      <div class="row g-2 mb-3">
        <div class="col-md-4">
          <input id="filter-name" type="text" class="form-control" placeholder="Filtrer par nom" />
        </div>
        <div class="col-md-4">
          <input
            id="filter-email"
            type="text"
            class="form-control"
            placeholder="Filtrer par email"
          />
        </div>
      </div>

      <!-- Tableau responsive -->
      <div class="table-responsive">
        <table class="table table-striped table-danger table-bordered align-middle">
          <thead class="table-light">
            <tr>
              <th>#</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="clients-body">
            <tr v-for="rows in row" :key="row.id">
              <td>{{ row.id }}</td>
              <td>{{ row.name }}</td>
              <td>{{ row.email }}</td>
              <td>{{ row.role }}</td>
              <td>
                <button class="btn btn-danger">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <nav aria-label="Pagination clients">
        <ul id="clients-pagination" class="pagination justify-content-center mb-0">
          <!-- Liens générés en JS -->
        </ul>
      </nav>
    </div>
  </div>
</template>

<!-- <script>
    // Données clients (remplace par tes données réelles)
const clients = [
  { id: 1, name: 'Jean Dupont', email: 'jean.dupont@example.com', phone: '690000001' },
  { id: 2, name: 'Marie Martin', email: 'marie.martin@example.com', phone: '690000002' },
  // ...
];

const rowsPerPage = 5;
let currentPage = 1;
let currentNameFilter = '';
let currentEmailFilter = '';

const tbody = document.getElementById('clients-body');
const pagination = document.getElementById('clients-pagination');
const filterNameInput = document.getElementById('filter-name');
const filterEmailInput = document.getElementById('filter-email');

function getFilteredData() {
  return clients.filter(c => {
    const matchName = c.name.toLowerCase().includes(currentNameFilter.toLowerCase());
    const matchEmail = c.email.toLowerCase().includes(currentEmailFilter.toLowerCase());
    return matchName && matchEmail;
  });
}

function renderTable() {
  const data = getFilteredData();
  const start = (currentPage - 1) * rowsPerPage;
  const pageData = data.slice(start, start + rowsPerPage);

  tbody.innerHTML = '';
  pageData.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.id}</td>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
    `;
    tbody.appendChild(tr);
  });

  renderPagination(data.length);
}

function renderPagination(totalItems) {
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  if (currentPage > totalPages) currentPage = totalPages;

  pagination.innerHTML = '';

  const createPageItem = (page, label = page, disabled = false, active = false) => {
    const li = document.createElement('li');
    li.className = `page-item${disabled ? ' disabled' : ''}${active ? ' active' : ''}`;
    const a = document.createElement('a');
    a.className = 'page-link';
    a.href = '#';
    a.textContent = label;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (!disabled && currentPage !== page) {
        currentPage = page;
        renderTable();
      }
    });
    li.appendChild(a);
    return li;
  };

  // Précédent
  pagination.appendChild(
    createPageItem(currentPage - 1, 'Précédent', currentPage === 1)
  );

  for (let p = 1; p <= totalPages; p++) {
    pagination.appendChild(createPageItem(p, p, false, p === currentPage));
  }

  // Suivant
  pagination.appendChild(
    createPageItem(currentPage + 1, 'Suivant', currentPage === totalPages)
  );
}

// Événements sur les filtres
filterNameInput.addEventListener('input', () => {
  currentNameFilter = filterNameInput.value;
  currentPage = 1;
  renderTable();
});

filterEmailInput.addEventListener('input', () => {
  currentEmailFilter = filterEmailInput.value;
  currentPage = 1;
  renderTable();
});

// Initialisation
renderTable();

</script> -->
