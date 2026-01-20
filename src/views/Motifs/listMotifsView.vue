<template>

  <div class="container mt-5 py-5">
    <!-- ================== ONGLET DE GESTION ================== -->
    <div class="card border-0 shadow-sm mb-4">
      <div class="card-body d-flex justify-content-center gap-3">
        <button
          class="btn px-4 fw-semibold"
          :class="activeTab === 'motif' ? 'btn-primary' : 'btn-outline-primary'"
          @click="activeTab = 'motif'"
        >
          <fa icon="file-lines" class="me-2" />
          Gestion des motifs
        </button>

        <button
          class="btn px-4 fw-semibold"
          :class="activeTab === 'piece' ? 'btn-primary' : 'btn-outline-primary'"
          @click="activeTab = 'piece'"
        >
          <fa icon="paperclip" class="me-2" />
          Gestion des pièces
        </button>
      </div>
    </div>

    <!-- ================== GESTION MOTIFS ================== -->
    <div v-if="activeTab === 'motif'">
      <!-- FORMULAIRE MOTIF -->
      <div class="card shadow-sm border-0 mb-4 mx-auto">
        <!-- Header -->
        <div class="card-header btn-primary text-white fw-bold py-3 text-center">
          <fa icon="plus-circle" class="me-2" />
          Ajout / modification d’un motif
        </div>

        <!-- Body -->
        <div class="card-body px-4 py-4">
          <!-- Intitulé -->
          <div class="mb-4">
            <label class="form-label fw-semibold"> Intitulé du motif </label>
            <input
              v-model="motifForm.intitule"
              class="form-control form-control-lg"
              placeholder="Ex: Perte de pièce d’identité"
            />
          </div>

          <!-- Niveau urgence -->
          <div class="mb-4">
            <label class="form-label fw-semibold"> Niveau d’urgence </label>
            <select v-model="motifForm.niveau_urgence" class="form-select form-select-lg">
              <option value="">Sélectionner un niveau</option>
              <option value="faible">Faible</option>
              <option value="moyenne">Moyenne</option>
              <option value="haute">Haute</option>
            </select>
          </div>

          <!-- Pièces -->
          <div class="mb-4">
            <label class="form-label fw-semibold"> Pièces exigées </label>
            <select
              v-model="motifForm.pieces"
              class="form-select"
              id="listPiece"
              multiple
              style="min-height: 140px"
            >
              <option v-for="p in pieces" :key="p.id" :value="p.id">
                {{ p.intitule }}
              </option>
            </select>
            <small class="text-muted"> Maintenez Ctrl pour sélectionner plusieurs pièces </small>
          </div>

          <!-- Bouton -->
          <div class="d-grid mt-4">
            <button
              class="btn btn-primary btn-lg"
              @click="saveMotif"
              :disabled="
                !motifForm.intitule || !motifForm.niveau_urgence || motifForm.pieces.length === 0
              "
            >
              <fa icon="save" class="me-2" />
              {{ motifForm.id ? 'Modifier le motif' : 'Enregistrer le motif' }}
            </button>
          </div>
        </div>
      </div>

      <!-- LISTE MOTIFS -->
      <div class="card shadow-sm border-0 bg-white">
        <div class="card-header fw-bold bg-white py-3">
          <fa icon="list" class="me-2" />
          Liste des motifs
        </div>

        <table class="table table-hover align-middle mb-0">
          <thead class="table-white">
            <tr>
              <th>Motif</th>
              <th>Urgence</th>
              <th>Pièces</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in motifs" :key="m.id">
              <td class="fw-semibold">{{ m.intitule }}</td>
              <td>
                {{ m.niveau_urgence }}
              </td>
              <td>
                <span
                  v-for="p in m.pieces"
                  :key="p.id"
                  class="bg-dark text-white rounded-pill px-2 py-1 me-1"
                >
                  {{ p.intitule }}
                </span>
              </td>
              <td class="text-end">
                <button class="btn btn-sm btn-outline-info me-1" @click="editMotif(m)">
                  <fa icon="eye" />
                </button>
                <button class="btn btn-sm btn-outline-primary me-1" @click="editMotif(m)">
                  <fa icon="pen" />
                </button>

                <button class="btn btn-sm btn-outline-danger" @click="deleteMotif(m.id)">
                  <fa icon="trash" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ================== GESTION PIÈCES ================== -->
    <div v-if="activeTab === 'piece'">
      <!-- FORMULAIRE PIÈCE -->
      <div class="card shadow-sm border-0 mb-4">
        <div class="card-header btn-primary text-white fw-bold">
          <fa icon="plus-circle" class="me-2" />
          Ajout / modification d’une pièce
        </div>

        <div class="card-body d-flex gap-2 ">
          <div class="row w-100">
            <div class="col-10 p-0">
                <input
            v-model="pieceForm.intitule"
            class="form-control"
            placeholder="Intitulé de la pièce"
          />
            </div>
            <div class="col-2 text-end">
              <button type="button" class="btn btn-primary p-3" @click="savePiece">
            <fa icon="plus-circle" class="me-2 text-white" />
            {{ pieceForm.id ? 'Modifier' : 'Ajouter' }}
          </button>
            </div>
          </div>
          
          
        </div>
      </div>

      <!-- LISTE PIÈCES -->
      <div class="card shadow-sm border-0">
        <div class="card-header bg-light fw-bold">
          <fa icon="list" class="me-2" />
          Liste des pièces
        </div>

        <ul class="list-group list-group-flush">
          <li
            v-for="p in pieces"
            :key="p.id"
            class="list-group-item d-flex justify-content-between align-items-center"
          >
            {{ p.intitule }}
            <div>
              <button class="btn btn-sm btn-outline-primary me-1" @click="editPiece(p)">
                <fa icon="pen" />
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="deletePiece(p.id)">
                <fa icon="trash" />
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import pieceApi from '@/Services/PieceAPI'
import { useToast } from 'vue-toastification'
import Swal from 'sweetalert2'
import motifApi from '@/Services/motifAPI'
// import '@/assets/js/multi-select-tag.min.js'


const toast = useToast()

const activeTab = ref('motif')

/* ===== PIÈCES ===== */
const pieces = ref([])
const pieceForm = reactive({ id: null, intitule: '' })

const loadPieces = async () => {
  const response = await pieceApi.getAll()
  pieces.value = response.data
  console.log(pieces)
}

const savePiece = async () => {
  if (!pieceForm.intitule) return

  try {
    const response = await pieceApi.create(pieceForm)

    console.log(response)

    toast.success('Piece ajoutée avec succès')

    pieces.value.push(response.data);

    pieceForm.id = null
    pieceForm.intitule = ''
  } catch (error) {
    console.log(error)
    toast.error("Erreur lors de l'ajout de la pièce")
  }
}

// const editPiece = p => Object.assign(pieceForm, p)
// const deletePiece = id => pieces.splice(pieces.findIndex(p => p.id === id), 1)

const deletePiece = async (id) => {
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
    try {
      await pieceApi.delete(id)
      toast.success('Pièce supprimée avec succès')

      loadPieces()
    } catch (error) {
      console.log(error)
      toast.error('Erreur lors de la suppression de la pièce')
    }
  }
}

/* ===== MOTIFS ===== */
const motifs = ref([])
// const motifPieces=ref([]);
const motifForm = ref({ id: null, intitule: '', niveau_urgence: '', pieces: [] })

const saveMotif = async () => {
  if (!motifForm.value.intitule || !motifForm.value.niveau_urgence) return

  if (!motifForm.value.pieces.length) return

  console.log(motifForm)

  try {
    const response = await motifApi.create(motifForm.value)
    console.log(response)

    toast.success('Motif ajouté avec succès')

    motifs.value.push(response.data)

    motifForm.value.id = null
    motifForm.value.intitule = ''
  } catch (error) {
    console.log(error)
    toast.error("Erreur lors de l'ajout du motif")
  }

  // resetMotifForm();
}

// Object.assign(motifForm, { id: null, intitule: '', urgence: '', pieces: [] })

const loadMotifs = async () => {
  try{
    const response = await motifApi.getAll()
  motifs.value = response.data
  console.log(motifs.value)
  }
  catch{
    toast.error("Erreur lors du chargement des motifs");
  }
  
}

const editMotif = (m) => Object.assign(motifForm, m)

const deleteMotif = async (id) => {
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
    try {
      const response = await motifApi.delete(id)
      toast.success('Motif supprimé avec succès')
      motifs.value = motifs.value.filter((m) => m.id !== id)
      loadMotifs()
    } catch (error) {
      toast.error('Erreur lors de la suppression du motif')
      console.log(error)
    }
  }
}

// const getPieces = ids => pieces.filter(p => ids.includes(p.id))

onMounted(() => {
  loadPieces()
  loadMotifs()
})

</script>
