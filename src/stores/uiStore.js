import { reactive } from 'vue'

export const uiStore = reactive({
  isCollapsed: false,
  isMobileOpen: false,


  toggleSidebar() {
    if (window.innerWidth < 992) {
      this.isMobileOpen = !this.isMobileOpen
    } else {
      this.isCollapsed = !this.isCollapsed
    }
  }
})
