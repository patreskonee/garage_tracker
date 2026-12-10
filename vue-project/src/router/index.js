import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import CarsView from '../views/CarsView.vue'
import FuelView from '../views/FuelView.vue'
import ServiceView from '../views/ServiceView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/cars', name: 'cars', component: CarsView },
    { path: '/fuel', name: 'fuel', component: FuelView },
    { path: '/service', name: 'service', component: ServiceView },
  ],
})

export default router
