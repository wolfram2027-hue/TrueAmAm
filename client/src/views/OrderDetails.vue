<template>
  <div class="details">
    <button class="back" @click="$router.back()">Назад</button>
    <h1>Заказ #{{ order.id }}</h1>
    <div class="meta">
      <p><strong>Дата:</strong> {{ formatDate(order.createdAt) }}</p>
      <p>
        <strong>Статус:</strong>
        <span class="status" :class="order.status">{{ statusText(order.status) }}</span>
      </p>
      <p><strong>Адрес:</strong> {{ order.address }}</p>
      <p v-if="order.comment"><strong>Комментарий:</strong> {{ order.comment }}</p>
      <p v-if="order.courier">
        <strong>Курьер:</strong> {{ order.courier.name }} ({{ order.courier.phone }})
      </p>
      <p v-if="order.cancelReason" class="cancel-reason">
        <strong>Причина отмены:</strong> {{ order.cancelReason }}
      </p>
    </div>
    <h2>Состав заказа</h2>
    <ul class="items">
      <li v-for="i in order.items" :key="i.id">
        {{ i.name }} × {{ i.quantity }} = <strong>{{ i.price * i.quantity }} ₽</strong>
      </li>
    </ul>
    <div class="total">Итого: {{ order.total }} ₽</div>
  </div>
</template>

<script>
export default {
  name: 'OrderDetails',
  data() {
    return {
      order: {
        id: this.$route.params.id || 1001,
        createdAt: '2026-12-19T12:00:00',
        status: 'in_progress',
        address: 'ул. Ленина, 10',
        comment: 'Позвонить за 5 минут',
        total: 540,
        courier: { name: 'Алексей', phone: '+79001111111' },
        cancelReason: null,
        items: [
          { id: 1, name: 'Шаурма классическая', price: 250, quantity: 2 },
          { id: 7, name: 'Картофель фри', price: 120, quantity: 1 }
        ]
      }
    }
  },
  methods: {
    statusText(s) {
      return { new: 'Новый', in_progress: 'В работе', delivered: 'Доставлен', cancelled: 'Отменён' }[s] || s
    },
    formatDate(d) { return new Date(d).toLocaleString('ru-RU') }
  }
}
</script>

<style scoped>
.details { padding: 3rem 40px; max-width: 900px; margin: 0 auto; }
.back { background: none; border: none; color: #eb860a; font-size: 1rem; cursor: pointer; margin-bottom: 1rem; }
.details h1 { margin-bottom: 1rem; }
.meta { background: #222; color: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; }
.meta p { margin: 0.5rem 0; }
.status { padding: 4px 12px; border-radius: 12px; font-size: 0.85rem; color: white; }
.status.new { background: #3498db; }
.status.in_progress { background: #f39c12; }
.status.delivered { background: #27ae60; }
.status.cancelled { background: #c0392b; }
.cancel-reason { color: #e74c3c; }
.details h2 { margin-bottom: 1rem; }
.items { list-style: none; padding: 0; }
.items li { background: #222; color: white; padding: 1rem; margin-bottom: 0.5rem; border-radius: 10px; display: flex; justify-content: space-between; }
.total { font-size: 1.5rem; font-weight: 700; text-align: right; margin-top: 1rem; color: #eb860a; }
</style>