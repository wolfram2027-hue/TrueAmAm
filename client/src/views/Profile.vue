<template>
  <div class="profile">
    <h1 class="page-title">Мои заказы</h1>

    <div class="filter-bar">
      <select v-model="statusFilter">
        <option value="">Все статусы</option>
        <option value="new">Новые</option>
        <option value="in_progress">В работе</option>
        <option value="delivered">Доставленные</option>
        <option value="cancelled">Отменённые</option>
      </select>
    </div>

    <div v-if="filteredOrders.length === 0" class="empty">
      <p>У вас пока нет заказов</p>
      <router-link to="/" class="btn">Перейти в каталог</router-link>
    </div>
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
        <ul class="items-list">
          <li v-for="i in selectedOrder.items" :key="i.id">
            <span>{{ i.name }} × {{ i.quantity }}</span>
            <span><strong>{{ i.price * i.quantity }} ₽</strong></span>
          </li>
        </ul>
        <div class="modal-total">Итого: {{ selectedOrder.total }} ₽</div>
        <button class="btn" @click="selectedOrder = null">Закрыть</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Profile',
  data() {
    return {
      statusFilter: '',
      selectedOrder: null,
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
    filteredOrders() {
      if (!this.statusFilter) return this.orders
      return this.orders.filter(o => o.status === this.statusFilter)
    }
  },
  methods: {
    openOrder(o) {
      this.selectedOrder = o
    },
    statusText(s) {
      return {
        new: 'Новый',
        in_progress: 'В работе',
        delivered: 'Доставлен',
        cancelled: 'Отменён'
      }[s] || s
    },
    formatDate(d) {
      return new Date(d).toLocaleString('ru-RU')
    }
  }
}
</script>

<style scoped>
.profile { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }

.filter-bar { margin-bottom: 1.5rem; }
.filter-bar select { padding: 10px 16px; border: 2px solid #222; border-radius: 20px; font-size: 1rem; background: white; }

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

.btn { padding: 10px 20px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; text-decoration: none; display: inline-block; }
.btn.small { padding: 6px 14px; font-size: 0.85rem; }

.empty { text-align: center; padding: 3rem; color: #666; }
.empty p { font-size: 1.1rem; margin-bottom: 1.5rem; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.75); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal { background: #222; color: white; padding: 2rem; border-radius: 16px; max-width: 500px; width: 90%; max-height: 90vh; overflow-y: auto; }
.modal h2 { margin-bottom: 1rem; color: #eb860a; }
.modal h3 { margin: 1.5rem 0 0.5rem 0; color: #eb860a; font-size: 1.1rem; }
.modal p { margin: 0.4rem 0; }
.items-list { list-style: none; padding: 0; margin: 1rem 0; }
.items-list li {
  background: #333; padding: 0.8rem 1rem;
  margin-bottom: 0.5rem; border-radius: 8px;
  display: flex; justify-content: space-between; align-items: center;
}
.modal-total { font-size: 1.3rem; font-weight: 700; text-align: right; margin: 1rem 0; color: #eb860a; }
.cancel-reason { color: #e74c3c; }
.status { padding: 4px 10px; border-radius: 10px; font-size: 0.85rem; color: white; }
.status.new { background: #3498db; }
.status.in_progress { background: #f39c12; }
.status.delivered { background: #27ae60; }
.status.cancelled { background: #c0392b; }
</style>