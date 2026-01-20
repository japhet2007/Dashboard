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

    <!-- Carte formulaire -->
    <div class="card shadow-sm border-0">
      <div class="card-header bg-transparent border-0 pb-0">
        <h2 class="card-title">
          <fa icon="circle-plus" class="me-2" />
          Ajout d’un traitant
        </h2>
      </div>

      <div class="card-body">
        <form>
          <!-- Informations personnelles -->
          <h6 class="text-muted mb-3">
            <fa icon="id-card" class="me-2" />
            Informations personnelles
          </h6>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <div class="form-floating">
                <input
                  type="text"
                  class="form-control"
                  id="nom"
                  v-model="form.nom"
                  placeholder="Nom"
                  required
                />
                <label for="nom"> <fa icon="user" class="me-2" /> Nom </label>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-floating">
                <input
                  type="text"
                  class="form-control"
                  id="prenom"
                  v-model="form.prenom"
                  placeholder="Prénom"
                  required
                />
                <label for="prenom"> <fa icon="user" class="me-2" /> Prénom </label>
              </div>
            </div>
          </div>

          <div class="row g-3 mb-3">
            <!-- Date de naissance avec Datepicker -->
            <div class="col-md-4">
              <div class="form-floating">
                <input
                  type="date"
                  name="date_naissance"
                  id="date_naissance"
                  class="form-control"
                  v-model="form.date_naissance"
                />
                <label class="form-label fw-semibold">
                  <fa icon="calendar-days" class="me-2" /> Date de naissance
                </label>
              </div>

              <!-- <vue-datepicker v-model="form.date_naissance" :format="'dd/MM/yyyy'" placeholder="Choisir une date" /> -->
            </div>

            <!-- Email -->
            <div class="col-md-4">
              <div class="form-floating">
                <input
                  type="email"
                  class="form-control"
                  id="email"
                  v-model="form.email"
                  placeholder="Email"
                  required
                />
                <label for="email"> <fa icon="envelope" class="me-2" /> Email </label>
              </div>
            </div>

            <!-- Téléphone avec indicatif pays -->
            <div class="col-md-4">
              <div class="form-floating">
                <input type="text" name="phone" id="phone" class="form-control" v-model="form.telephone"/>
                <label class="form-label fw-semibold">
                  <fa icon="phone" class="me-2" /> Téléphone
                </label>
              </div>
            </div>
          </div>

          <!-- Rôle avec select2 -->
          <div class="mb-3">
            <label class="form-label fw-semibold">
              <fa icon="user-shield" class="me-2" /> Rôle du traitant
            </label>
            <Multiselect
              v-model="selectedRole"
              :options="roles"
              track-by="value"
              placeholder="Choisir un rôle"
              :clear-on-select="true"
              :show-labels="true"
              class=""
            />
          </div>

          <!-- Upload photo -->
          <div class="mb-4">
            <label class="form-label fw-semibold">
              <fa icon="image" class="me-2" /> Photo de profil
            </label>
            <div class="upload-photo-wrapper" @click="triggerPhotoUpload">
              <div v-if="!photoPreview" class="upload-zone text-center">
                <fa icon="cloud-arrow-up" class="fs-2 text-primary mb-2" />
                <p>Glisser-déposer ou cliquez pour sélectionner une image</p>
              </div>
              <div v-else class="text-center uploaded-preview">
                <img :src="photoPreview" alt="Aperçu photo" class="img-thumbnail mb-2" />
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger"
                  @click.stop="removePhoto"
                >
                  <fa icon="trash-can" /> Supprimer
                </button>
              </div>
              <input
                type="file"
                ref="photoInput"
                accept="image/*"
                @change="handlePhotoUpload"
                hidden
              />
            </div>
          </div>

          <!-- Sécurité du compte -->
          <h6 class="text-muted mt-4 mb-3"><fa icon="lock" class="me-2" /> Sécurité du compte</h6>
          <div class="row g-3 mb-4">
            <div class="col-md-6">
              <div class="form-floating">
                <input
                  type="password"
                  class="form-control"
                  id="password"
                  v-model="form.mdp"
                  placeholder="Mot de passe"
                  @input="checkPasswordStrength"
                  required
                />
                <label for="password"> <fa icon="key" class="me-2" /> Mot de passe </label>
                <div class="password-strength mt-1">
                  <div
                    class="strength-bar"
                    :style="{ width: passwordStrength + '%', background: passwordColor }"
                  ></div>
                </div>
              </div>
              <small class="text-muted"
                >8 caractères minimum avec majuscules, minuscules et caractères spéciaux</small
              >
            </div>

            <div class="col-md-6">
              <div class="form-floating">
                <input
                  type="password"
                  class="form-control"
                  id="password_confirmation"
                  v-model="form.password_confirmation"
                  placeholder="Confirmation"
                  required
                />
                <label for="password_confirmation">
                  <fa icon="key" class="me-2" /> Confirmer le mot de passe
                </label>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="d-flex justify-content-start gap-3">
            <button type="button" class="btn btn-primary px-4" @click="submitForm">
              <fa icon="user-plus" class="me-2" /> Ajouter le traitant
            </button>
            <button type="reset" class="btn btn-outline-danger px-4" @click="resetForm">
              <fa icon="xmark" class="me-2" /> Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
// import VueDatepicker from '@vuepic/vue-datepicker'
// import '@vuepic/vue-datepicker/dist/main.css'

import { useToast } from 'vue-toastification'
import '@/assets/css/addTraitant.css'
import Multiselect from 'vue-multiselect'
import 'vue-multiselect/dist/vue-multiselect.css'
import TraitantAPI from '@/Services/TraitantAPI'

const toast = useToast()
// import VueTelInput from 'vue3-tel-input'
// import 'vue3-tel-input/dist/vue3-tel-input.css'

const form = reactive({
  nom: '',
  prenom: '',
  date_naissance: null,
  email: '',
  telephone: '',
  role: null,
  mdp: '',
  password_confirmation: '',
  photo: null,
})

const roles = ['ADMIN', 'TRAITANT']

// Upload photo
const photoFile = ref(null)
const photoPreview = ref(null)
const photoInput = ref(null)
const selectedRole = ref(null)


const triggerPhotoUpload = () => {
  photoInput.value.click()
}
const handlePhotoUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    photoFile.value = file
    photoPreview.value = URL.createObjectURL(file)
  }
}
const removePhoto = () => {
  photoFile.value = null
  photoPreview.value = null
  photoInput.value.value = ''
}

// Mot de passe
const passwordStrength = ref(0)
const passwordColor = ref('red')
const checkPasswordStrength = () => {
  const val = form.mdp
  let score = 0
  if (val.length >= 8) score += 30
  if (/[A-Z]/.test(val)) score += 20
  if (/[a-z]/.test(val)) score += 20
  if (/[0-9]/.test(val)) score += 15
  if (/[\W]/.test(val)) score += 15
  passwordStrength.value = Math.min(score, 100)
  if (score < 40) passwordColor.value = 'red'
  else if (score < 70) passwordColor.value = 'orange'
  else passwordColor.value = 'green'
}

// Submit
const submitForm = () => {
  if (form.mdp !== form.password_confirmation) {
    toast.error('Les mots de passe ne correspondent pas')
    return
  }
  
  console.log(form);
  try {
    const formData = new FormData();
    formData.append('nom', form.nom)
    formData.append('prenom', form.prenom)
    formData.append('date_naissance', form.date_naissance)
    formData.append('email', form.email)
    formData.append('telephone', form.telephone)
    formData.append('role', selectedRole.value)
    formData.append('mdp', form.password)
    if (photoFile.value) {
      formData.append('photo', photoFile.value)
    }

    const response=TraitantAPI.create(formData);
      // formData.delete();
          toast.success('Traitant ajouté avec succès');
          resetForm();
  } catch (error) {
    toast.error('Erreur lors de l\'ajout du traitant'+ error);
    console.error(`Erreur lors de l\'ajout du traitant ${error}`);
  }
}

// Reset
const resetForm = () => {
  form.nom = ''
  form.prenom = ''
  form.date_naissance = null
  form.email = ''
  form.telephone = ''
  form.role = null
  form.mdp = ''
  form.password_confirmation = ''
  removePhoto()
  passwordStrength.value = 0
}
</script>
