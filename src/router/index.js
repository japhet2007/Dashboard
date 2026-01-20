import { createRouter, createWebHistory } from 'vue-router'

import DashboardLayout from '@/views/Layout/dashboardLayout.vue'
import PublicLayout from '@/views/Layout/publicLayout.vue'

import LoginView from '@/views/Auth/LoginView.vue'
import Dashboard from '@/views/DashboardView.vue'
import AllRequests from '@/views/AllRequests.vue'
import addLevelView from '@/views/Niveaux/addLevelView.vue'
import listLevels from '@/views/Niveaux/listLevels.vue'
import addDepartementView from '@/views/Departements/addDepartementView.vue'
import listDepartmentsView from '@/views/Departements/listDepartmentsView.vue'
import AddTraitantView from '@/views/Traitants/addTraitantView.vue'
import listTraitantsView from '@/views/Traitants/listTraitantsView.vue'
import listMotifsView from '@/views/Motifs/listMotifsView.vue'
import addRequestView from '@/views/Requetes/addRequestView.vue'
import listRequestsView from '@/views/Requetes/listRequestsView.vue'
import AddDemandeurView from '@/views/Demandeurs/addDemandeurView.vue'
import listDemandeursView from '@/views/Demandeurs/listDemandeursView.vue'
import AllNotificationsView from '@/views/Notifications/AllNotificationsView.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [

    // 🔓 PUBLIC
    {
      path: '/login',
      component: PublicLayout,
      children: [
        {
          path: '',
          name: 'login',
          component: LoginView
        }
      ]
    },

    // 🔐 DASHBOARD (UN SEUL LAYOUT)
    {
      path: '/',
      component: DashboardLayout,
      // meta: { requiresAuth: true },
      children: [

        { path: '', component: Dashboard },

        { path: 'addLevel', component: addLevelView, meta: { roles: ['admin'] } },
        { path: 'levels', component: listLevels },

        { path: 'addDepartment', component: addDepartementView },
        { path: 'departments', component: listDepartmentsView },

        { path: 'addTraitant', component: AddTraitantView },
        { path: 'workers', component: listTraitantsView },

        { path: 'motifs', component: listMotifsView },

        { path: 'addRequest', component: addRequestView },
        { path: 'requests', component: listRequestsView },

        { path: 'addDemandeur', component: AddDemandeurView },
        { path: 'demandeurs', component: listDemandeursView },

        { path: 'notifications', component: AllNotificationsView },
        
      ]
    }
  ]
})


// Guard de navigation pour rediriger vers login si non authentifié

// const user = reactive({
//   name: 'ali',
//   loggedIn: false,
//   role: 'admin',
//   token: '123456789',
// })
// localStorage.setItem('user', JSON.stringify(user))

// router.beforeEach((to, from, next) => {
//   const user = JSON.parse(localStorage.getItem('user'))

//   if (to.meta.requiresAuth && !user) {
//     return next('/login')
//   }

//   if (to.name === 'login' && user) {
//     return next('/')
//   }

//   if (to.meta.roles && !to.meta.roles.includes(user.role)) {
//     return next('/')
//   }

//   next()
// })


export default router
