<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-secondary bg-opacity-10">
    <div class="row w-100 justify-content-center">
      <div class="col-12 col-md-8 col-lg-5 col-xl-4">

        <div class="card shadow border-0 rounded-3 p-4">

          <!-- Titre -->
          <transition name="fade-slide" mode="out-in">
            <h4 class="text-center fw-bold mb-4" :key="isLogin ? 'login' : 'register'">
              <fa :icon="isLogin ? 'sign-in-alt' : 'user-graduate'" class="me-2 text-primary" />
              {{ isLogin ? 'Connexion' : "S'inscrire" }}
            </h4>
          </transition>

          <!-- Formulaire -->
          <form @submit.prevent="handleSubmit">
            <transition-group name="list">

              <!-- Nom -->
              <div v-if="!isLogin" class="mb-3" key="nom">
                <label class="form-label">
                  <fa icon="user" class="me-2" /> Nom complet
                </label>
                <input type="text" class="form-control form-control-lg rounded-3" v-model="form.nom"
                  placeholder="Votre nom" />
              </div>

              <!-- Photo -->
              <div v-if="!isLogin" class="mb-3" key="photo">
                <label class="form-label">
                  <fa icon="camera" class="me-2" /> Photo de profil
                </label>

                <div
                  class="border border-2 border-dashed rounded-3 px-3 py-2 d-flex align-items-center gap-3 cursor-pointer"
                  role="button" @click="triggerFile">
                  <fa icon="upload" />
                  <span class="text-muted small">
                    {{ form.photo ? form.photo.name : 'Choisir une image' }}
                  </span>
                </div>

                <input ref="fileInput" type="file" class="d-none" accept="image/*" @change="handleFileUpload" />
              </div>

              <!-- Téléphone -->
              <div v-if="!isLogin" class="mb-3" key="tel">
                <label class="form-label">
                  <fa icon="phone" class="me-2" /> Téléphone
                </label>
                <input type="tel" class="form-control form-control-lg rounded-3" v-model="form.telephone"
                  placeholder="06 00 00 00 00" />
              </div>

              <!-- Email -->
              <div class="mb-3" key="email">
                <label class="form-label">
                  <fa icon="envelope" class="me-2" /> Email
                </label>
                <input type="email" class="form-control form-control-lg rounded-3" v-model="form.email"
                  placeholder="exemple@mail.com" required />
              </div>

              <!-- Mot de passe -->
              <div class="mb-3" key="password">
                <label class="form-label">
                  <fa icon="lock" class="me-2" /> Mot de passe
                </label>
                <input type="password" class="form-control form-control-lg rounded-3" v-model="form.password"
                  placeholder="••••••••" required />
              </div>

              <!-- Aperçu photo -->
              <div v-if="form.photo" class="text-center mb-3" key="preview">
                <img :src="previewURL" class="rounded-circle border"
                  style="width: 90px; height: 90px; object-fit: cover" />
              </div>

            </transition-group>

            <!-- Bouton -->
            <button class="btn btn-primary btn-lg w-100 rounded-3 mt-3">
              <fa :icon="isLogin ? 'sign-in-alt' : 'user-plus'" class="me-2" />
              {{ isLogin ? 'Se connecter' : 'Créer mon compte' }}
            </button>
          </form>

          <!-- Divider -->
          <div class="text-center position-relative">
            <hr />
            <span class="position-absolute top-50 start-50 translate-middle bg-white px-3 small text-muted">
              OU
            </span>
          </div>

          <!-- Google -->
          <div class="text-center">
            <button class="btn btn-prinary rounded-circle shadow-sm" style="width: 48px; height: 48px"
              title="Connexion avec Google">
              <img src="/src/assets/images/google.svg" width="22" />
            </button>
          </div>

          <!-- Switch -->
          <p class="text-center small text-muted">
            {{ isLogin ? "Vous n'avez pas de compte ?" : "Déjà inscrit ?" }}
            <span class="text-primary fw-bold ms-1 cursor-pointer" role="button" @click="toggleMode">
              {{ isLogin ? "Créer un compte" : "Se connecter" }}
            </span>
          </p>

        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'

const isLogin = ref(true)
const fileInput = ref(null)
const previewURL = ref(null)

const form = reactive({
  nom: '',
  email: '',
  password: '',
  telephone: '',
  photo: null,
})

function toggleMode() {
  isLogin.value = !isLogin.value
}

function triggerFile() {
  fileInput.value.click()
}

function handleFileUpload(e) {
  const file = e.target.files[0]
  if (file) {
    form.photo = file
    previewURL.value = URL.createObjectURL(file)
  }
}

function handleSubmit() {
  console.log(isLogin.value ? 'Connexion' : 'Inscription', { ...form })
}
</script>
<style scoped>
.border-dashed {
  border-style: dashed !important;
}

.cursor-pointer {
  cursor: pointer;
}

/* Animations */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: scale(0.97);
}

.list-leave-to {
  opacity: 0;
  position: absolute;
  transform: scale(0.97);
}
</style>