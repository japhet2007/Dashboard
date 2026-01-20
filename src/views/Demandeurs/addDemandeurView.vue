<template>
  <div class="container py-5 my-5">
    <div class="page-header">
      <div>
        <h2 class="mb-2 fw-bold">
          <fa icon="plus-circle" class="me-2" />
          Ajouter des Demandeurs
        </h2>
        <p class="mb-0 opacity-75">Ajouter un nouveau demandeur</p>
      </div>
      <button class="btn btn-light text-white py-3" @click="this.$router.push('/demandeurs')">
        <fa icon="circle-plus" class="me-2" />
        Liste des Demandeurs
      </button>
    </div>

    <div class="row justify-content-center">
      <div class="col-12 col-lg-10 col-xl-8">
        <div class="form-container">
          <div class="form-header">
            <fa icon="user-circle" style="font-size: 3rem" />
            <h2 class="mt-3 mb-2 fw-bold">Nouveau Demandeur</h2>
            <p class="mb-0 opacity-75">Remplissez les informations ci-dessous</p>
          </div>

          <div class="form-body">
            <form>
              <!-- Photo Upload -->
              <div class="text-center mb-4">
                <div class="photo-upload" @click="$refs.photoInput.click()">
                  <img v-if="previewPhoto" :src="previewPhoto" class="photo-preview" alt="Photo" />
                  <div v-else class="photo-placeholder">
                    <fa icon="camera" style="font-size: 3rem" />
                    <p class="mb-0 mt-2 small">Ajouter une photo</p>
                  </div>
                </div>
                <input
                  type="file"
                  ref="photoInput"
                  @change="handlePhotoChange"
                  accept="image/*"
                  class="d-none"
                />
              </div>

              <div class="row g-3">
                <!-- Nom -->
                <div class="col-md-6">
                  <label class="form-label">Nom <span class="required">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="user" />
                    </span>
                    <input
                      type="text"
                      class="form-control"
                      v-model="formData.nom"
                      :class="{ 'is-invalid': errors.nom }"
                      placeholder="Entrez le nom"
                    />
                  </div>
                  <div v-if="errors.nom" class="invalid-feedback">{{ errors.nom }}</div>
                </div>

                <!-- Prénom -->
                <div class="col-md-6">
                  <label class="form-label">Prénom <span class="required">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="user" />
                    </span>
                    <input
                      type="text"
                      class="form-control"
                      v-model="formData.prenom"
                      :class="{ 'is-invalid': errors.prenom }"
                      placeholder="Entrez le prénom"
                    />
                  </div>
                  <div v-if="errors.prenom" class="invalid-feedback">{{ errors.prenom }}</div>
                </div>

                <!-- Email -->
                <div class="col-12">
                  <label class="form-label">Email <span class="required">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="envelope" />
                    </span>
                    <input
                      type="email"
                      class="form-control"
                      v-model="formData.email"
                      :class="{ 'is-invalid': errors.email }"
                      placeholder="exemple@email.com"
                    />
                  </div>
                  <div v-if="errors.email" class="invalid-feedback">{{ errors.email }}</div>
                </div>

                <!-- Mot de passe -->
                <div class="col-md-6">
                  <label class="form-label">Mot de passe <span class="required">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="lock" />
                    </span>
                    <input
                      :type="showPassword ? 'text' : 'password'"
                      class="form-control"
                      v-model="formData.mdp"
                      :class="{ 'is-invalid': errors.mdp }"
                      placeholder="••••••••"
                    />
                    <button
                      class="btn btn-outline-secondary"
                      type="button"
                      @click="showPassword = !showPassword"
                    >
                      <fa :icon="showPassword ? 'eye-slash' : 'eye'" />
                    </button>
                  </div>
                  <div v-if="errors.mdp" class="invalid-feedback">{{ errors.mdp }}</div>
                </div>

                <!-- Confirmation -->
                <div class="col-md-6">
                  <label class="form-label"
                    >Confirmer le mot de passe <span class="required">*</span></label
                  >
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="lock" />
                    </span>
                    <input
                      :type="showConfirmPassword ? 'text' : 'password'"
                      class="form-control"
                      v-model="formData.confirmMdp"
                      :class="{ 'is-invalid': errors.confirmMdp }"
                      placeholder="••••••••"
                    />
                    <button
                      class="btn btn-outline-secondary"
                      type="button"
                      @click="showConfirmPassword = !showConfirmPassword"
                    >
                      <fa :icon="showConfirmPassword ? 'eye-slash' : 'eye'" />
                    </button>
                  </div>
                  <div v-if="errors.confirmMdp" class="invalid-feedback">
                    {{ errors.confirmMdp }}
                  </div>
                </div>

                <!-- Niveau -->
                <div class="col-12">
                  <label class="form-label">Niveau scolaire <span class="required">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">
                      <fa icon="graduation-cap" />
                    </span>
                    <select
                      class="form-select"
                      v-model="formData.niveauScolaire"
                      :class="{ 'is-invalid': errors.niveauScolaire }"
                    >
                      <option value="">Sélectionnez un niveau</option>
                      <option v-for="niveau in niveaux" :key="niveau.id" :value="niveau.id" class="text-dark">
                        {{ niveau.libelle + niveau.ordre }}
                      </option>
                    </select>
                  </div>
                  <div v-if="errors.niveauScolaire" class="invalid-feedback">
                    {{ errors.niveauScolaire }}
                  </div>
                </div>
              </div>

              <!-- Boutons -->
              <div class="d-flex gap-3 mt-4">
                <button type="button" class="btn btn-primary flex-fill" @click="submitForm">
                  <fa icon="check-circle" class="me-2" />
                  Enregistrer
                </button>
                <button type="button" class="btn btn-outline-danger" @click="resetForm">
                  <fa icon="times-circle" class="me-2" />
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

import '@/assets/css/addDemandeur.css'
import demandeurAPI from '@/Services/DemandeurAPI'
import levelApi from '@/Services/levelAPI'
import { useToast } from 'vue-toastification'

const formData = reactive({
  nom: '',
  prenom: '',
  email: '',
  mdp: '',
  confirmMdp: '',
  niveauScolaire: '',
  photo: null,
})

const toast = useToast()
const errors = reactive({})
const previewPhoto = ref(null)
const photoInput = ref(null)
const showPassword = ref(false)
const showConfirmPassword = ref(false)


const niveaux = ref([])

const handlePhotoChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    formData.photo = file
    const reader = new FileReader()
    reader.onload = (e) => {
      previewPhoto.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const validateForm = () => {
  Object.keys(errors).forEach((key) => delete errors[key])

  if (!formData.nom.trim()) errors.nom = 'Le nom est requis'
  if (!formData.prenom.trim()) errors.prenom = 'Le prénom est requis'

  if (!formData.email.trim()) {
    errors.email = "L'email est requis"
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Email invalide'
  }

  if (!formData.mdp) {
    errors.mdp = 'Le mot de passe est requis'
  } else if (formData.mdp.length < 6) {
    errors.mdp = 'Minimum 6 caractères'
  }

  if (formData.mdp !== formData.confirmMdp) {
    errors.confirmMdp = 'Les mots de passe ne correspondent pas'
  }

  if (!formData.niveauScolaire) {
    errors.niveauScolaire = 'Le niveau scolaire est requis'
  }

  return Object.keys(errors).length === 0
}

const submitForm = async() => {
  if (validateForm()) {
    const formDataToSend = new FormData()
    formDataToSend.append('nom', formData.nom)
    formDataToSend.append('prenom', formData.prenom)
    formDataToSend.append('email', formData.email)
    formDataToSend.append('mdp', formData.mdp)
    //  formDataToSend.append('confirmMdp', formData.confirmMdp);
    formDataToSend.append('niveau_id', formData.niveauScolaire)
    if(formData.photo){
      formDataToSend.append('photo', formData.photo)
    }
    
    console.log(formData.niveauScolaire);
    // Envoi des données au serveur
    try {
      await demandeurAPI.create(formDataToSend);
      toast.success('Demandeur ajouté avec succès!');
      resetForm();
    } catch (error) {
      toast.error("Erreur lors de l'ajout du demandeur "+ error);
      console.error(error);
    }

    // console.log('Données du formulaire:', formData)
    // Ici vous pouvez faire votre appel API
    // alert('Demandeur ajouté avec succès!')
    // resetForm()
  }
}
//Chargement des niveaux depuis la bd

onMounted(()=>{
  loadNiveaux();
  console.log(niveaux.value);
})


const loadNiveaux = async () => {
  try {
    const response = await levelApi.getAll();
    niveaux.value = response.data
  } catch (error) {
    toast.error('Erreur lors du chargement des départements')
  }
}
const resetForm = () => {
  formData.nom = ''
  formData.prenom = ''
  formData.email = ''
  formData.mdp = ''
  formData.confirmMdp = ''
  formData.niveauScolaire = ''
  formData.photo = null
  previewPhoto.value = null
  Object.keys(errors).forEach((key) => delete errors[key])
}
</script>
