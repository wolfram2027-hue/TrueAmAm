<template>
  <div class="admin-orders">
    <button class="back" @click="$router.push('/admin')">Назад</button>
    <h1 class="page-title">Заказы</h1>

    <div class="toolbar">
      <select v-model="filter">
        <option value="">Все статусы</option>
        <option value="new">Новые</option>
        <option value="in_progress">В работе</option>
        <option value="delivered">Доставленные</option>
        <option value="cancelled">Отменённые</option>
      </select>
    </div>

    <div class="orders-list">
      <div v-for="o in filtered" :key="o.id" class="order-card" @click="open(o)">
        <div class="head">
          <span class="num">Заказ #{{ o.id }}</span>
          <span class="date">{{ formatDate(o.createdAt) }}</span>
        </div>
        <div class="status" :class="o.status">{{ statusText(o.status) }}</div>
        <div class="sum">{{ o.total }} ₽</div>
      </div>
    </div>

    <div v-if="selected" class="modal-overlay" @click.self="selected = null">
      <div class="modal">
        <h2>Заказ #{{ selected.id }}</h2>
        <p><strong>Клиент:</strong> {{ selected.clientName }}</p>
        <p><strong>Телефон:</strong> {{ selected.clientPhone }}</p>
        <p><strong>Адрес:</strong> {{ selected.address }}</p>
        <p><strong>Сумма:</strong> {{ selected.total }} ₽</p>
        <p><strong>Статус:</strong> <span class="status" :class="selected.status">{{ statusText(selected.status) }}</span></p>

        <h3>Состав заказа</h3>
        <ul class="items">
          <li v-for="i in selected.items" :key="i.id">
            {{ i.name }} × {{ i.quantity }} = <strong>{{ i.price * i.quantity }} ₽</strong>
          </li>
        </ul>

        <div class="field">
          <label>Назначить курьера</label>
          <select v-model="courierId">
            <option :value="null">Не выбран</option>
            <option v-for="c in couriers" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
          <button class="btn small" @click="assign">Назначить</button>
        </div>

        <div class="field">
          <label>Изменить статус</label>
          <select v-model="newStatus">
            <option value="new">Новый</option>
            <option value="in_progress">В работе</option>
            <option value="delivered">Доставлен</option>
            <option value="cancelled">Отменён</option>
          </select>
          <button class="btn small" @click="changeStatus">Применить</button>
        </div>

        <div v-if="newStatus === 'cancelled'" class="field">
          <label>Причина отмены</label>
          <input v-model="cancelReason">
        </div>

        <button class="btn danger" @click="cancel" v-if="selected.status !== 'cancelled'">
          Отменить заказ
        </button>
        <button class="btn ghost" @click="selected = null">Закрыть</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminOrders',
  data() {
    return {
      orders: [
        {
          id: 3001, createdAt: '2026-12-19T12:00:00', total: 540, status: 'new',
          address: 'ул. Ленина, 10', clientName: 'Иван', clientPhone: '+79001111111',
          courierId: null, cancelReason: null,
          items: [{ id: 1, name: 'Шаурма классическая', price: 250, quantity: 2 }, { id: 7, name: 'Картофель фри', price: 120, quantity: 1 }]
        },
        {
          id: 3002, createdAt: '2026-12-18T18:30:00', total: 320, status: 'in_progress',
          address: 'ул. Мира, 5', clientName: 'Мария', clientPhone: '+79002222222',
          courierId: 1, cancelReason: null,
          items: [{ id: 6, name: 'Бургер Дамас', price: 320, quantity: 1 }]
        },
        {
          id: 3003, createdAt: '2026-12-17T14:00:00', total: 250, status: 'delivered',
          address: 'ул. Пушкина, 3', clientName: 'Пётр', clientPhone: '+79003333333',
          courierId: 2, cancelReason: null,
          items: [{ id: 1, name: 'Шаурма классическая', price: 250, quantity: 1 }]
        },
        {
          id: 3004, createdAt: '2026-12-16T10:00:00', total: 290, status: 'cancelled',
          address: 'ул. Садовая, 7', clientName: 'Анна', clientPhone: '+79004444444',
          courierId: null, cancelReason: 'Клиент отменил заказ',
          items: [{ id: 2, name: 'Шаурма с сыром', price: 290, quantity: 1 }]
        }
      ],
      couriers: [
        { id: 1, name: 'Курьер Алексей' },
        { id: 2, name: 'Курьер Дмитрий' }
      ],
      filter: '',
      selected: null,
      courierId: null,
      newStatus: '',
      cancelReason: ''
    }
  },
  computed: {
    filtered() {
      return this.filter ? this.orders.filter(o => o.status === this.filter) : this.orders
    }
  },
  methods: {
    statusText(s) {
      return { new: 'Новый', in_progress: 'В работе', delivered: 'Доставлен', cancelled: 'Отменён' }[s] || s
    },
    formatDate(d) { return new Date(d).toLocaleString('ru-RU') },
    open(o) {
      this.selected = o
      this.newStatus = o.status
      this.courierId = o.courierId
      this.cancelReason = o.cancelReason || ''
    },
    assign() {
      this.selected.courierId = this.courierId
    },
    changeStatus() {
      this.selected.status = this.newStatus
      if (this.newStatus === 'cancelled' && this.cancelReason) {
        this.selected.cancelReason = this.cancelReason
      }
    },
    cancel() {
      if (!this.cancelReason) { alert('Укажите причину отмены'); return }
      if (!confirm('Отменить заказ?')) return
      this.newStatus = 'cancelled'
      this.changeStatus()
    }
  }
}
</script>

<style scoped>
.admin-orders { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.back { background: none; border: none; color: #eb860a; cursor: pointer; margin-bottom: 1rem; font-size: 1rem; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }
.toolbar { margin-bottom: 1.5rem; }
.toolbar select { padding: 10px 16px; border: 2px solid #222; border-radius: 20px; font-size: 1rem; }
.orders-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
.order-card { background: #222; color: white; padding: 1.2rem; border-radius: 12px; cursor: pointer; transition: transform 0.2s; }
.order-card:hover { transform: translateY(-2px); }
.head { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.num { font-weight: 700; }
.date { color: #aaa; font-size: 0.9rem; }
.status { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem; color: white; margin: 0.5rem 0; }
.status.new { background: #3498db; }
.status.in_progress { background: #f39c12; }
.status.delivered { background: #27ae60; }
.status.cancelled { background: #c0392b; }
.sum { font-size: 1.3rem; font-weight: 700; color: #eb860a; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal { background: #222; color: white; padding: 2rem; border-radius: 16px; max-width: 600px; width: 90%; max-height: 90vh; overflow-y: auto; }
.modal h2 { margin-bottom: 1rem; color: #eb860a; }
.modal h3 { margin: 1rem 0 0.5rem 0; color: #eb860a; }
.modal p { margin: 0.4rem 0; }
.modal ul { list-style: none; padding: 0; margin: 0.5rem 0 1rem 0; }
.modal li { background: #333; padding: 0.8rem; margin-bottom: 0.5rem; border-radius: 8px; display: flex; justify-content: space-between; }
.field { margin: 1rem 0; }
.field label { display: block; margin-bottom: 0.3rem; font-weight: 600; }
.field input, .field select { width: 100%; padding: 10px; border: 2px solid #444; border-radius: 10px; margin-bottom: 0.5rem; background: #333; color: white; font-family: inherit; }
.btn { padding: 10px 20px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; margin-right: 0.5rem; margin-top: 0.5rem; }
.btn.small { padding: 6px 14px; font-size: 0.85rem; }
.btn.danger { background: #c0392b; }
.btn.ghost { background: #555; }
</style>