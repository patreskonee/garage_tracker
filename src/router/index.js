import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import CarsView from '../views/CarsView.vue'
import FuelView from '../views/FuelView.vue'
import ServiceView from '../views/ServiceView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import CostsView from '../views/CostsView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/cars', name: 'cars', component: CarsView },
    { path: '/fuel', name: 'fuel', component: FuelView },
    { path: '/service', name: 'service', component: ServiceView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
    { path: '/costs', name: 'costs', component: CostsView },
  ],
})

export default router
