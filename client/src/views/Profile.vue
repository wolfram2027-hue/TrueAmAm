<template>
  <div class="profile">
    <h1 class="page-title">Личный кабинет</h1>

    <div class="tabs">
      <button :class="{ active: tab === 'cart' }" @click="tab = 'cart'">
        Корзина ({{ cartCount }})
      </button>
      <button :class="{ active: tab === 'orders' }" @click="tab = 'orders'">
        Мои заказы
      </button>
    </div>

    <div v-if="tab === 'cart'">
      <div v-if="cart.length === 0" class="empty">
        <p>Корзина пуста</p>
        <router-link to="/" class="btn">Перейти в каталог</router-link>
      </div>
      <div v-else>
        <div class="cart-items">
          <div v-for="item in cart" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" class="item-img">
            <div class="item-info">
              <h3>{{ item.name }}</h3>
              <p class="price">{{ item.price }} ₽ × {{ item.quantity }} = {{ item.price * item.quantity }} ₽</p>
            </div>
            <div class="qty">
              <button @click="changeQty(item.id, item.quantity - 1)">−</button>
              <span>{{ item.quantity }}</span>
              <button @click="changeQty(item.id, item.quantity + 1)">+</button>
            </div>
            <button class="remove" @click="remove(item.id)">✕</button>
          </div>
        </div>

        <div class="checkout">
          <div class="total">Итого: <strong>{{ total }} ₽</strong></div>
          <textarea v-model="comment" placeholder="Комментарий к заказу" rows="2"></textarea>
          <input v-model="address" placeholder="Адрес доставки" class="address">
          <button class="btn" @click="checkout" :disabled="loading">
            {{ loading ? 'Оформление...' : 'Оформить заказ' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="tab === 'orders'">
      <div class="filter-bar">
        <select v-model="statusFilter">
          <option value="">Все статусы</option>
          <option value="new">Новые</option>
          <option value="in_progress">В работе</option>
          <option value="delivered">Доставленные</option>
          <option value="cancelled">Отменённые</option>
        </select>
      </div>

      <div v-if="filteredOrders.length === 0" class="empty">Заказов нет</div>
      <div v-else class="orders-list">
        <div v-for="o in filteredOrders" :key="o.id" class="order-card">
          <div class="order-head">
            <span class="order-num">Заказ #{{ o.id }}</span>
            <span class="order-date">{{ formatDate(o.createdAt) }}</span>
          </div>
          <div class="order-status" :class="o.status">{{ statusText(o.status) }}</div>
          <div class="order-sum">{{ o.total }} ₽</div>
          <button class="btn small" @click="openOrder(o)">Подробности</button>
        </div>
      </div>
    </div>

    <div v-if="selectedOrder" class="modal-overlay" @click.self="selectedOrder = null">
      <div class="modal">
        <h2>Заказ #{{ selectedOrder.id }}</h2>
        <p><strong>Дата:</strong> {{ formatDate(selectedOrder.createdAt) }}</p>
        <p><strong>Статус:</strong> <span class="status" :class="selectedOrder.status">{{ statusText(selectedOrder.status) }}</span></p>
        <p><strong>Адрес:</strong> {{ selectedOrder.address }}</p>
        <p v-if="selectedOrder.comment"><strong>Комментарий:</strong> {{ selectedOrder.comment }}</p>
        <p v-if="selectedOrder.courier"><strong>Курьер:</strong> {{ selectedOrder.courier.name }} ({{ selectedOrder.courier.phone }})</p>
        <p v-if="selectedOrder.cancelReason" class="cancel-reason"><strong>Причина отмены:</strong> {{ selectedOrder.cancelReason }}</p>

        <h3>Состав заказа</h3>
        <ul class="items">
          <li v-for="i in selectedOrder.items" :key="i.id">
            {{ i.name }} × {{ i.quantity }} = <strong>{{ i.price * i.quantity }} ₽</strong>
          </li>
        </ul>
        <div class="total">Итого: {{ selectedOrder.total }} ₽</div>
        <button class="btn" @click="selectedOrder = null">Закрыть</button>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Profile',
  data() {
    return {
      tab: 'cart',
      comment: '',
      address: '',
      loading: false,
      selectedOrder: null,
      statusFilter: '',
      orders: [
        {
          id: 1001,
          createdAt: '2026-12-19T12:00:00',
          status: 'new',
          address: 'ул. Ленина, 10',
          comment: 'Позвонить за 5 минут',
          total: 540,
          courier: null,
          cancelReason: null,
          items: [
            { id: 1, name: 'Шаурма классическая', price: 250, quantity: 2 },
            { id: 7, name: 'Картофель фри', price: 120, quantity: 1 }
          ]
        },
        {
          id: 1002,
          createdAt: '2026-12-18T18:30:00',
          status: 'delivered',
          address: 'ул. Мира, 5',
          comment: '',
          total: 320,
          courier: { name: 'Алексей', phone: '+79001111111' },
          cancelReason: null,
          items: [
            { id: 6, name: 'Бургер Дамас', price: 320, quantity: 1 }
          ]
        }
      ]
    }
  },
  computed: {
    cart() { return store.state.cart },
    cartCount() { return store.cartCount.value },
    total() { return store.cartTotal.value },
    filteredOrders() {
      if (!this.statusFilter) return this.orders
      return this.orders.filter(o => o.status === this.statusFilter)
    }
  },
  methods: {
    changeQty(id, qty) { store.updateQuantity(id, qty) },
    remove(id) { store.removeFromCart(id) },
    checkout() {
      if (!this.address) { alert('Укажите адрес доставки'); return }
      this.loading = true
      setTimeout(() => {
        const order = {
          id: 1000 + this.orders.length + 1,
          createdAt: new Date().toISOString(),
          status: 'new',
          address: this.address,
          comment: this.comment,
          total: this.total,
          courier: null,
          cancelReason: null,
          items: JSON.parse(JSON.stringify(this.cart))
        }
        this.orders.unshift(order)
        store.clearCart()
        this.comment = ''
        this.address = ''
        this.loading = false
        this.tab = 'orders'
      }, 600)
    },
    openOrder(o) { this.selectedOrder = o },
    statusText(s) {
      return { new: 'Новый', in_progress: 'В работе', delivered: 'Доставлен', cancelled: 'Отменён' }[s] || s
    },
    formatDate(d) { return new Date(d).toLocaleString('ru-RU') }
  }
}
</script>

<style scoped>
.profile { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }
.tabs { display: flex; gap: 1rem; justify-content: center; margin-bottom: 2rem; }
.tabs button { padding: 10px 24px; background: #222; color: white; border: none; border-radius: 20px; cursor: pointer; font-size: 1rem; }
.tabs button.active { background: #eb860a; }

.cart-items { display: flex; flex-direction: column; gap: 1rem; }
.cart-item { display: flex; align-items: center; gap: 1rem; background: #222; color: white; padding: 1rem; border-radius: 12px; }
.item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 10px; }
.item-info { flex: 1; }
.item-info h3 { margin: 0 0 0.3rem 0; color: white; }
.price { color: #eb860a; font-weight: 700; }
.qty { display: flex; align-items: center; gap: 0.5rem; }
.qty button { width: 30px; height: 30px; border: none; background: #eb860a; color: white; border-radius: 50%; cursor: pointer; font-weight: 700; }
.remove { background: none; border: none; color: #c0392b; font-size: 1.3rem; cursor: pointer; }

.checkout { margin-top: 2rem; background: #222; color: white; padding: 1.5rem; border-radius: 12px; }
.total { font-size: 1.3rem; margin-bottom: 1rem; }
.checkout textarea, .checkout .address { width: 100%; padding: 10px; border: 2px solid #444; border-radius: 10px; margin-bottom: 1rem; font-family: inherit; background: #333; color: white; }
.btn { padding: 12px 24px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; text-decoration: none; display: inline-block; }
.btn.small { padding: 6px 14px; font-size: 0.85rem; }
.btn:disabled { opacity: 0.6; }

.filter-bar { margin-bottom: 1.5rem; }
.filter-bar select { padding: 10px 16px; border: 2px solid #222; border-radius: 20px; font-size: 1rem; }
.orders-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
.order-card { background: #222; color: white; padding: 1.2rem; border-radius: 12px; }
.order-head { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.order-num { font-weight: 700; }
.order-date { color: #aaa; font-size: 0.9rem; }
.order-status { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem; margin: 0.5rem 0; color: white; }
.order-status.new { background: #3498db; }
.order-status.in_progress { background: #f39c12; }
.order-status.delivered { background: #27ae60; }
.order-status.cancelled { background: #c0392b; }
.order-sum { font-size: 1.3rem; font-weight: 700; color: #eb860a; margin-bottom: 0.5rem; }

.empty { text-align: center; padding: 3rem; color: #666; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal { background: #222; color: white; padding: 2rem; border-radius: 16px; max-width: 500px; width: 90%; }
.modal h2 { margin-bottom: 1rem; color: #eb860a; }
.modal p { margin: 0.5rem 0; }
.modal h3 { margin: 1rem 0 0.5rem 0; color: #eb860a; }
.modal ul { list-style: none; padding: 0; margin: 1rem 0; }
.modal li { background: #333; padding: 0.8rem; margin-bottom: 0.5rem; border-radius: 8px; display: flex; justify-content: space-between; }
.cancel-reason { color: #e74c3c; }
.status { padding: 4px 10px; border-radius: 10px; font-size: 0.85rem; color: white; }
.status.new { background: #3498db; }
.status.in_progress { background: #f39c12; }
.status.delivered { background: #27ae60; }
.status.cancelled { background: #c0392b; }
</style>