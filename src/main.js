// import './assets/main.css'
// import '@/assets/css/multi-select-tag.min.css'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'


import { createApp } from 'vue'
import { createPinia } from 'pinia'

import './assets/css/color.css'
import './assets/css/responsive.css'

//import of the .net datatable component and style
import 'datatables.net-dt/css/dataTables.dataTables.css'
import TableCore from 'datatables.net-dt'
import 'datatables.net-responsive-dt/css/responsive.dataTables.css'
import 'datatables.net-select-dt/css/select.dataTables.css'
import Select from 'datatables.net-select'
import 'datatables.net-responsive-dt'
import Buttons from 'datatables.net-buttons-dt'
// import 'datatables.net-buttons-dt/css/buttons.dataTables.css'
// import 'datatables.net-buttons/js/buttons.html5.js'
// import 'datatables.net-buttons/js/buttons.print.js'
TableCore.Buttons = Buttons
import Datatable from 'datatables.net-vue3'
Datatable.use(TableCore)
Datatable.use(Select)

// Import of bootstrap css and js
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle'

import './assets/js/toggle.js'

// Fontawesome imports
import { library } from '@fortawesome/fontawesome-svg-core'
import * as FAS from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'


// Import of main app and router
import App from './App.vue'
import router from './router'

//Installing of bootswatch theme
// import 'bootswatch/dist/superhero/bootstrap.min.css'

// Adding all icons to the library
for (const iconName in FAS) {
  if (iconName.startsWith('fa') && typeof FAS[iconName] === 'object') {
    library.add(FAS[iconName])
  }
}

// Create Vue app
const app = createApp(App);
app.use(Toast, {
    position: 'top-right',
    timeout: 3000,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  })

// Use datatable component
// MyTable.use(TableCore)
// app.use(createPinia())

// Register Fontawesome component
app.component('fa', FontAwesomeIcon)

// Use router
app.use(router)

//Global registration of datatable component

// Mount app
app.mount('#app')

