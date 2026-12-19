<template>
  <div class="courier">
    <h1 class="page-title">Активные заказы</h1>
    <div v-if="orders.length === 0" class="empty">Нет активных заказов</div>
    <div v-else class="orders-grid">
      <div v-for="o in orders" :key="o.id" class="order-card">
        <h3>Заказ #{{ o.id }}</h3>
        <p><strong>Адрес:</strong> {{ o.address }}</p>
        <p><strong>Телефон:</strong> {{ o.clientPhone }}</p>
        <p>
          <strong>Статус:</strong>
          <span class="status" :class="o.status">{{ statusText(o.status) }}</span>
        </p>
        <div class="actions">
          <button
            v-if="o.status === 'new'"
            class="btn"
            @click="take(o.id)"
          >
            Взять в работу
          </button>
          <button
            v-if="o.status === 'in_progress'"
            class="btn success"
            @click="complete(o.id)"
          >
            Доставлено
          </button>
          <button
            v-if="o.status === 'delivered'"
            class="btn"
            disabled
          >
            Выполнено
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Courier',
  data() {
    return {
      orders: [
        { id: 2001, address: 'ул. Ленина, 10', clientPhone: '+79001111111', status: 'new' },
        { id: 2002, address: 'ул. Мира, 5', clientPhone: '+79002222222', status: 'in_progress' },
        { id: 2003, address: 'ул. Пушкина, 3', clientPhone: '+79003333333', status: 'new' },
        { id: 2004, address: 'пр. Мира, 12', clientPhone: '+79004444444', status: 'delivered' }
      ]
    }
  },
  methods: {
    statusText(s) {
      return { new: 'Новый', in_progress: 'В работе', delivered: 'Доставлен' }[s] || s
    },
    take(id) {
      const o = this.orders.find(x => x.id === id)
      if (o) o.status = 'in_progress'
    },
    complete(id) {
      const o = this.orders.find(x => x.id === id)
      if (o) o.status = 'delivered'
    }
  }
}
</script>

<style scoped>
.courier { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }
.orders-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
.order-card { background: #222; color: white; padding: 1.5rem; border-radius: 16px; }
.order-card h3 { margin: 0 0 0.5rem 0; color: #eb860a; }
.order-card p { margin: 0.4rem 0; }
.status { padding: 4px 10px; border-radius: 10px; font-size: 0.85rem; color: white; }
.status.new { background: #3498db; }
.status.in_progress { background: #f39c12; }
.status.delivered { background: #27ae60; }
.actions { margin-top: 1rem; }
.btn { padding: 10px 20px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; width: 100%; }
.btn.success { background: #27ae60; }
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
.empty { text-align: center; padding: 3rem; color: #666; }
</style>