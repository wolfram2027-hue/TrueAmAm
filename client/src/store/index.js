import { reactive, computed } from 'vue'

const state = reactive({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  cart: JSON.parse(localStorage.getItem('cart') || '[]'),
  token: localStorage.getItem('token')
})

export const store = {
  state,

  setUser(user) {
    state.user = user
    state.token = user?.token || null
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
      if (user.token) localStorage.setItem('token', user.token)
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    state.user = null
    state.token = null
    state.cart = []
    localStorage.removeItem('cart')
  },

  addToCart(product) {
    const existing = state.cart.find(i => i.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      state.cart.push({ ...product, quantity: 1 })
    }
    localStorage.setItem('cart', JSON.stringify(state.cart))
  },

  removeFromCart(id) {
    state.cart = state.cart.filter(i => i.id !== id)
    localStorage.setItem('cart', JSON.stringify(state.cart))
  },

  updateQuantity(id, qty) {
    const item = state.cart.find(i => i.id === id)
    if (item) {
      item.quantity = Math.max(1, qty)
      localStorage.setItem('cart', JSON.stringify(state.cart))
    }
  },

  clearCart() {
    state.cart = []
    localStorage.removeItem('cart')
  },

  cartTotal: computed(() =>
    state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  ),

  cartCount: computed(() =>
    state.cart.reduce((sum, i) => sum + i.quantity, 0)
  ),

  isAdmin: computed(() => state.user?.role === 'admin'),
  isCourier: computed(() => state.user?.role === 'courier'),
  isClient: computed(() => !state.user || state.user?.role === 'client')
}