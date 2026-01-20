<template>
  <div class="my-5 pt-5">
    <div class="page-header">
      <div>
        <h2 class="mb-2 fw-bold"><fa icon="plus-circle" class="me-2" />Ajouter une requete</h2>
        <p class="mb-0 opacity-75">Ajoutez une requete et resolvez vos problemes</p>
      </div>
      <div class="d-flex gap-2">
        <router-link class="btn btn-light text-light" to="/requests">
          <fa icon="bars" class="me-2" />Liste des requetes
        </router-link>
        <!-- <button class="btn btn-danger" @click="confirmDeleteAll">
            <fa icon="trash" class="me-2" />Tout supprimer
          </button> -->
      </div>
    </div>
    <!-- <div class=" bg-white d-flex justify-content-center mx-auto rounded-3 mb-3 py-3" >
            <button class="btn btn-primary mx-4 px-3 py-2">
                <fa icon="plus-circle" /> Ajouter une requete
            </button>
            <button class="btn btn-primary mx-3 px-3 py-2">
                <fa icon="list" /> Lister les requetes
            </button>
        </div> -->

    <div class="card shadow-sm border-0 rounded-4 p-0 py-3">
      <div class="d-flex align-items-center mx-1">
        <div class="label-icon" style="margin-left: 12px">
          <fa icon="file-circle-plus" />
        </div>
        <div>
          <h3 class="mb-1 fw-bold fs-5">Nouvelle Requête</h3>
          <p class="mb-0 opacity-50">Remplissez soigneusement les informations</p>
        </div>
      </div>

      <div class="card-body">
        <!-- MOTIF DE REQUÊTE -->
        <div class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-3">
            <div class="label-icon text-ciel">
              <fa icon="bullseye" />
            </div>
            Motif de la requête
          </label>
          <select
            class="form-select form-select-lg border-3"
            v-model="selectedMotif"
            @change="updatePiecesObligatoires(selectedMotif)"
          >
            <option value="">-- Choisir un motif --</option>
            <option v-for="motif in motifs" :key="motif.id" :value="motif">
              {{ motif.intitule }}
            </option>
          </select>
          <div
            v-if="selectedMotif"
            class="mt-3 alert alert-info border-0 shadow-sm d-flex align-items-center"
          >
            <fa icon="info-circle" class="me-2 fs-5" />
            <span
              >Ce motif nécessite
              <strong>{{ piecesObligatoires.length }} pièce(s)</strong> jointe(s)
              obligatoire(s)</span
            >
          </div>
        </div>

        <!-- PIÈCES OBLIGATOIRES DYNAMIQUES -->
        <div v-if="piecesObligatoires.length > 0" class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-4">
            <div class="label-icon bg-primary">
              <fa icon="paperclip" />
            </div>
            Pièces jointes obligatoires
          </label>

          <div class="row g-4">
            <div v-for="(piece, index) in piecesObligatoires" :key="index" class="col-md-6">
              <div class="upload-card" :class="{ uploaded: piece.uploadedFile }">
                <div class="upload-card-header">
                  <div class="d-flex align-items-center justify-content-between">
                    <div class="d-flex align-items-center gap-2">
                      <div class="file-icon">
                        <fa icon="file-lines" />
                      </div>
                      <h6 class="mb-0 fw-bold">{{ piece.intitule }}</h6>
                    </div>
                    <span class="rounded-pill p-1 bg-danger-subtle text-danger">
                      <fa icon="asterisk" class="me-1" style="font-size: 8px" />
                      Obligatoire
                    </span>
                  </div>
                </div>

                <div class="upload-card-body">
                  <input
                    type="file"
                    :id="'piece_' + index"
                    @change="handleFileUpload(index, $event)"
                    class="file-input-hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />

                  <label
                    :for="'piece_' + index"
                    class="upload-zone"
                    :class="{ 'has-file': piece.uploadedFile }"
                  >
                    <div v-if="!piece.uploadedFile" class="upload-placeholder">
                      <div class="upload-icon mb-3">
                        <fa icon="cloud-arrow-up" class="fs-1" />
                      </div>
                      <p class="mb-2 fw-semibold">Cliquez pour sélectionner</p>
                      <p class="text-muted small mb-0">
                        <fa icon="file-pdf" class="me-1" />
                        PDF, JPG, PNG, DOC (Max 5MB)
                      </p>
                    </div>

                    <div v-else class="file-preview">
                      <div class="file-preview-icon mb-2">
                        <fa icon="circle-check" class="text-success fs-1" />
                      </div>
                      <p class="mb-1 fw-semibold text-success">Fichier sélectionné</p>
                      <p class="text-truncate small mb-2" style="max-width: 200px">
                        {{ piece.uploadedFile.name }}
                      </p>
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-danger"
                        @click.prevent="removeFile(index)"
                      >
                        <fa icon="trash-can" class="me-1" />
                        Supprimer
                      </button>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-4">
            <div class="d-flex text-ciel justify-content-between align-items-center mb-2">
              <span class="fw-semibold">Progression</span>
              <span class="text-ciel">{{ piecesUploaded }}/{{ piecesObligatoires.length }}</span>
            </div>
            <div class="progress" style="height: 12px">
              <div
                class="progress-bar text-ciel progress-bar-animated"
                :style="{ width: uploadProgress + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- TITRE DE LA REQUÊTE -->
        <div class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-3">
            <div class="label-icon text-ciel">
              <fa icon="heading" />
            </div>
            Titre de la requête
          </label>
          <div class="input-group input-group-lg">
            <span class="input-group-text bg-white border-end-0">
              <fa icon="pen-to-square" class="text-muted" />
            </span>
            <input
              type="text"
              class="form-control border-start-0"
              v-model="titreRequete"
              placeholder="Ex: Demande d'attestation de travail"
            />
          </div>
        </div>

        <!-- MODE DE SOUMISSION -->
        <div class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-4">
            <div class="label-icon text-ciel">
              <fa icon="list-check" />
            </div>
            Mode de soumission
          </label>

          <div class="row g-4">
            <div class="col-md-6">
              <div
                class="mode-card"
                :class="{ active: modeSoumission === 'saisie' }"
                @click="modeSoumission = 'saisie'"
              >
                <div class="mode-icon">
                  <fa icon="keyboard" />
                </div>
                <h5 class="mode-title">Saisie directe</h5>
                <p class="mode-description">Rédigez votre requête directement dans la plateforme</p>
                <div class="mode-check">
                  <fa icon="circle-check" v-if="modeSoumission === 'saisie'" />
                </div>
              </div>
            </div>

            <div class="col-md-6">
              <div
                class="mode-card"
                :class="{ active: modeSoumission === 'upload' }"
                @click="modeSoumission = 'upload'"
              >
                <div class="mode-icon">
                  <fa icon="cloud-arrow-up" />
                </div>
                <h5 class="mode-title">Upload de document</h5>
                <p class="mode-description">Téléchargez un document contenant votre requête</p>
                <div class="mode-check">
                  <fa icon="circle-check" v-if="modeSoumission === 'upload'" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CONTENU SAISI -->
        <div v-if="modeSoumission === 'saisie'" class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-3">
            <div class="label-icon text-ciel">
              <fa icon="align-left" />
            </div>
            Contenu de la requête
          </label>
          <textarea
            class="form-control form-control-lg shadow-sm"
            rows="7"
            v-model="contenuSaisie"
            placeholder="Décrivez votre requête de manière détaillée..."
          ></textarea>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <small class="text-muted">
              <fa icon="circle-info" class="me-1" />
              Soyez le plus précis possible
            </small>
            <small class="text-muted">{{ contenuSaisie.length }}/2000 caractères</small>
          </div>
        </div>

        <!-- UPLOAD DE DOCUMENT -->
        <div v-if="modeSoumission === 'upload'" class="mb-5">
          <label class="form-label text-ciel fw-bold fs-5 d-flex align-items-center mb-3">
            <div class="label-icon text-ciel">
              <fa icon="file-arrow-up" />
            </div>
            Document de la requête
          </label>

          <input
            ref="requeteFileInput"
            type="file"
            class="file-input-hidden"
            @change="handleRequeteFileSelect"
            accept=".pdf,.doc,.docx"
          />

          <div
            class="upload-zone-main"
            :class="{ 'has-file': requeteFile }"
            @dragover.prevent
            @drop="handleRequeteDrop"
            @click="openFileSelector"
          >
            <div v-if="!requeteFile" class="upload-main-placeholder">
              <div class="upload-main-icon mb-4">
                <fa icon="cloud-arrow-up" />
              </div>
              <h4 class="mb-2">Glissez-déposez votre fichier ici</h4>
              <p class="text-muted mb-4">ou cliquez pour parcourir</p>
              <button type="button" class="btn btn-primary btn-lg">
                <fa icon="folder-open" class="me-2" />
                Sélectionner un fichier
              </button>
              <p class="text-muted small mt-3 mb-0">
                <fa icon="file-pdf" class="me-1" />
                Formats acceptés: PDF, DOC, DOCX (Max 10MB)
              </p>
            </div>

            <div v-else class="file-preview-main">
              <div class="file-preview-main-icon mb-3">
                <fa icon="file-circle-check" class="text-success" />
              </div>
              <h5 class="mb-2 text-success">Fichier chargé avec succès</h5>
              <p class="mb-4">{{ requeteFile.name }}</p>
              <button type="button" class="btn btn-outline-danger" @click.stop="requeteFile = null">
                <fa icon="trash-can" class="me-2" />
                Supprimer et choisir un autre
              </button>
            </div>
          </div>
        </div>

        <!-- BOUTONS D'ACTION -->
        <div class="d-flex justify-content-start gap-3 pt-4 border-top">
          <button
            class="btn btn-primary btn-lg px-5 shadow-lg"
            @click="soumettreRequete"
            :disabled="!formValide"
          >
            <fa icon="paper-plane" class="me-2" />
            Soumettre la requête
          </button>
          <button class="btn btn-outline-danger btn-lg px-4" @click="resetForm">
            <fa icon="xmark" class="me-2" />
            Annuler
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'

import '@/assets/css/addRequest.css'
import motifApi from '@/Services/motifAPI'
import { RouterLink } from 'vue-router'
import { useToast } from 'vue-toastification'

const toast = useToast()
// Références réactives
const selectedMotif = ref('')
const titreRequete = ref('')
const modeSoumission = ref('saisie')
const contenuSaisie = ref('')
const requeteFile = ref(null)
const requeteFileInput = ref(null)
const motifs = ref([])

onMounted(() => {
  loadMotifs()
})

const loadMotifs = async () => {
  try {
    const response = await motifApi.getAll()
    motifs.value = response.data
    console.log(motifs.value)
  } catch (error) {
    toast.error('Erreur lors du chargement des motifs')
    console.error('Erreur lors du chargement des motifs', error)
  }
}

// Données pour les motifs

// Pièces obligatoires dynamiques
const piecesObligatoires = ref([])

// Computed properties
const piecesUploaded = computed(() => {
  return piecesObligatoires.value.filter((p) => p.uploadedFile).length
})

const uploadProgress = computed(() => {
  if (piecesObligatoires.value.length === 0) return 0
  return (piecesUploaded.value / piecesObligatoires.value.length) * 100
})

const formValide = computed(() => {
  if (!selectedMotif.value || !titreRequete.value.trim()) return false
  if (piecesObligatoires.value.some((p) => !p.uploadedFile)) return false
  if (modeSoumission.value === 'saisie' && !contenuSaisie.value.trim()) return false
  if (modeSoumission.value === 'upload' && !requeteFile.value) return false
  return true
})

// Méthodes
const updatePiecesObligatoires = async () => {
  if (!selectedMotif.value) {
    piecesObligatoires.value = []
    return
  }
  piecesObligatoires.value = selectedMotif.value.pieces
}

const handleFileUpload = (index, event) => {
  const file = event.target.files[0]
  if (file) {
    piecesObligatoires.value[index].uploadedFile = file
  }
}

const removeFile = (index) => {
  piecesObligatoires.value[index].uploadedFile = null
  const fileInput = document.getElementById(`piece_${index}`)
  if (fileInput) fileInput.value = ''
}

const handleRequeteDrop = (event) => {
  event.preventDefault()
  const file = event.dataTransfer.files[0]
  if (file && (file.type.includes('pdf') || file.name.match(/\.(doc|docx)$/))) {
    requeteFile.value = file
  }
}

const handleRequeteFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) requeteFile.value = file
}

const openFileSelector = () => {
  if (requeteFileInput.value) requeteFileInput.value.click()
}

//Generation du pdf lie au contenu
const invoice = () => {
  const doc = new jsPDF()

  const nomDemandeur = 'Jean'
  const prenomDemandeur = 'Paul'
  const date = new Date().toLocaleDateString()

  // En-tête
  doc.setFontSize(18)
  doc.text('REQUÊTE ADMINISTRATIVE', 105, 20, { align: 'center' })

  doc.setLineWidth(0.5)
  doc.line(20, 25, 190, 25)

  // Infos demandeur
  doc.setFontSize(12)
  doc.text(`Nom : ${nomDemandeur}`, 20, 40)
  doc.text(`Prénom : ${prenomDemandeur}`, 20, 48)
  doc.text(`Date : ${date}`, 150, 40)

  // Titre
  doc.setFontSize(14)
  doc.text('Objet :', 20, 65)

  doc.setFontSize(12)
  doc.text(titreRequete.value, 20, 75)

  // Contenu
  doc.setFontSize(14)
  doc.text('Contenu de la requête :', 20, 95)

  doc.setFontSize(11)

  const texte = doc.splitTextToSize(contenuSaisie.value, 170)
  doc.text(texte, 20, 105)

  // Signature
  const yFinal = 105 + texte.length * 6 + 20

  doc.text('Signature du demandeur', 140, yFinal)
  doc.line(130, yFinal + 2, 190, yFinal + 2)

  //Demande de confirmation

  doc.autoPrint()
  window.open(doc.output('bloburl'))

  // Proposition de sauvegarde
  setTimeout(() => {
    if (confirm('Voulez-vous télécharger une copie du PDF ?')) {
      doc.save(`requete_${Date.now()}.pdf`)
    }
  }, 1000)

  return doc
}

const soumettreRequete = async () => {
  if (!formValide.value) return

  // console.log('Soumission de la requête...'+ selectedMotif.value.id)
  // const formData = new FormData()
  // formData.append('motif_id', selectedMotif.value.id)
  // formData.append('titre', titreRequete.value)
  // formData.append('statut', 'en_attente');
  // //
  // if (modeSoumission.value === 'saisie') {
  //   formData.append('contenu', contenuSaisie.value)
  // } else {
  //   formData.append('document_requete', requeteFile.value)
  // }

  // piecesObligatoires.value.forEach((piece, index) => {
  //   if (piece.uploadedFile) {
  //     formData.append(`pieces_jointes[${index}]`, piece.uploadedFile)
  //   }
  // })

  // alert('Requête soumise avec succès!')
  // resetForm()
}

const resetForm = () => {
  selectedMotif.value = ''
  titreRequete.value = ''
  modeSoumission.value = 'saisie'
  contenuSaisie.value = ''
  niveauUrgence.value = 'moyenne'
  requeteFile.value = null
  piecesObligatoires.value = []
}

watch(selectedMotif, () => {
  if (selectedMotif.value) updatePiecesObligatoires()
})
</script>
