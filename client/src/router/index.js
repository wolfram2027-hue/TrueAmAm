import { createRouter, createWebHistory } from 'vue-router'
import { store } from '../store'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/about', name: 'About', component: () => import('../views/About.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/Login.vue') },
  { path: '/register', name: 'Register', component: () => import('../views/Register.vue') },
  { path: '/cart', name: 'Cart', component: () => import('../views/Cart.vue') },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { auth: true }
  },
  {
    path: '/orders/:id',
    name: 'OrderDetails',
    component: () => import('../views/OrderDetails.vue'),
    meta: { auth: true }
  },
  {
    path: '/courier',
    name: 'Courier',
    component: () => import('../views/Courier.vue'),
    meta: { role: 'courier' }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/Admin.vue'),
    meta: { role: 'admin' }
  },
  {
    path: '/admin/products',
    name: 'AdminProducts',
    component: () => import('../views/AdminProducts.vue'),
    meta: { role: 'admin' }
  },
  {
    path: '/admin/orders',
    name: 'AdminOrders',
    component: () => import('../views/AdminOrders.vue'),
    meta: { role: 'admin' }
  },
  { path: '/403', name: 'Forbidden', component: () => import('../views/Forbidden.vue') },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('../views/NotFound.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from, next) => {
  const user = store.state.user

  if (to.meta.auth && !user) return next({ name: 'Login' })
  if (to.meta.role && user?.role !== to.meta.role) return next({ name: 'Forbidden' })
  next()
})

export default router