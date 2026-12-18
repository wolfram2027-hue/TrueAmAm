const BASE_URL = 'http://localhost:3000'

function getToken() {
  return localStorage.getItem('token')
}

async function request(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json' }
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  })

  if (res.status === 401) {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Ошибка сервера' }))
    throw new Error(err.message || 'Ошибка запроса')
  }

  return res.json()
}

export const api = {
  // Товары
  getProducts: () => request('GET', '/api/products'),
  getProduct: (id) => request('GET', `/api/products/${id}`),
  createProduct: (data) => request('POST', '/api/products', data),
  updateProduct: (id, data) => request('PUT', `/api/products/${id}`, data),
  deleteProduct: (id) => request('DELETE', `/api/products/${id}`),

  // Auth
  register: (data) => request('POST', '/api/auth/register', data),
  login: (data) => request('POST', '/api/auth/login', data),
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
  me: () => request('GET', '/api/auth/me'),

  getOrders: () => request('GET', '/api/orders'),
  getOrder: (id) => request('GET', `/api/orders/${id}`),
  createOrder: (data) => request('POST', '/api/orders', data),
  updateOrderStatus: (id, data) => request('PATCH', `/api/orders/${id}`, data),
  assignCourier: (id, courierId) =>
    request('PATCH', `/api/orders/${id}/assign`, { courierId }),

  getCourierOrders: () => request('GET', '/api/courier/orders'),
  takeOrder: (id) => request('PATCH', `/api/courier/orders/${id}/take`),
  completeOrder: (id) => request('PATCH', `/api/courier/orders/${id}/complete`),

  getCouriers: () => request('GET', '/api/couriers'),

  getStats: () => request('GET', '/api/admin/stats')
}