<template>
  <div class="cart-page">
    <h1 class="page-title">Корзина</h1>

    <div v-if="cart.length === 0" class="empty">
      <p>Ваша корзина пуста</p>
      <router-link to="/" class="btn">Перейти в каталог</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in cart" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-img">
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="item-price">{{ item.price }} ₽ за единицу</p>
          </div>
          <div class="item-qty">
            <button class="qty-btn" @click="changeQty(item.id, item.quantity - 1)">−</button>
            <span class="qty-value">{{ item.quantity }}</span>
            <button class="qty-btn" @click="changeQty(item.id, item.quantity + 1)">+</button>
          </div>
          <div class="item-sum">
            {{ item.price * item.quantity }} ₽
          </div>
          <button class="remove-btn" @click="remove(item.id)">Удалить</button>
        </div>
      </div>

      <div class="checkout">
        <div class="checkout-total">
          Итого к оплате: <strong>{{ cartTotal }} ₽</strong>
        </div>

        <div class="checkout-fields">
          <div class="field">
            <label>Адрес доставки *</label>
            <input v-model="address" type="text" placeholder="Улица, дом, квартира">
            <span v-if="addressError" class="field-error">{{ addressError }}</span>
          </div>

          <div class="field">
            <label>Комментарий к заказу</label>
            <textarea v-model="comment" rows="3" placeholder="Например: не звонить в дверь"></textarea>
          </div>
        </div>

        <button class="btn btn-large" @click="submitOrder" :disabled="submitting">
          {{ submitting ? 'Оформление...' : 'Оформить заказ' }}
        </button>
      </div>
    </div>

    <div v-if="confirmOrder" class="modal-overlay" @click.self="closeConfirm">
      <div class="modal confirm-modal">
        <h2>Заказ оформлен</h2>
        <div class="confirm-info">
          <p><strong>Номер заказа:</strong> #{{ confirmOrder.id }}</p>
          <p><strong>Статус:</strong> <span class="status" :class="confirmOrder.status">{{ statusText(confirmOrder.status) }}</span></p>
          <p><strong>Адрес доставки:</strong> {{ confirmOrder.address }}</p>
          <p v-if="confirmOrder.comment"><strong>Комментарий:</strong> {{ confirmOrder.comment }}</p>
        </div>

        <h3>Состав заказа</h3>
        <ul class="items-list">
          <li v-for="i in confirmOrder.items" :key="i.id">
            <span>{{ i.name }} × {{ i.quantity }}</span>
            <span><strong>{{ i.price * i.quantity }} ₽</strong></span>
          </li>
        </ul>

        <div class="confirm-total">
          Итого: <strong>{{ confirmOrder.total }} ₽</strong>
        </div>

        <div class="modal-actions">
          <button class="btn" @click="closeConfirm">Подтвердить</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Cart',
  data() {
    return {
      address: '',
      comment: '',
      addressError: '',
      submitting: false,
      confirmOrder: null,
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
    cartTotal() { return store.cartTotal.value }
  },
  methods: {
    changeQty(id, qty) {
      if (qty < 1) return
      store.updateQuantity(id, qty)
    },
    remove(id) {
      store.removeFromCart(id)
    },
    submitOrder() {
      this.addressError = ''
      if (!this.address.trim()) {
        this.addressError = 'Укажите адрес доставки'
        return
      }
      if (this.cart.length === 0) return

      this.submitting = true

      setTimeout(() => {
        const order = {
          id: 1000 + this.orders.length + 1,
          createdAt: new Date().toISOString(),
          status: 'new',
          address: this.address.trim(),
          comment: this.comment.trim(),
          total: this.cartTotal,
          courier: null,
          cancelReason: null,
          items: JSON.parse(JSON.stringify(this.cart))
        }

        this.orders.unshift(order)
        store.clearCart()
        this.address = ''
        this.comment = ''
        this.submitting = false
        this.confirmOrder = order
      }, 600)
    },
    closeConfirm() {
      this.confirmOrder = null
      this.$router.push('/profile')
    },
    statusText(s) {
      return {
        new: 'Новый',
        in_progress: 'В работе',
        delivered: 'Доставлен',
        cancelled: 'Отменён'
      }[s] || s
    }
  }
}
</script>

<style scoped>
.cart-page { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }

.cart-items { display: flex; flex-direction: column; gap: 1rem; }
.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  gap: 1rem;
  align-items: center;
  background: #222;
  color: white;
  padding: 1rem;
  border-radius: 12px;
}
.item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 10px; }
.item-info h3 { margin: 0 0 0.3rem 0; color: white; font-size: 1.1rem; }
.item-price { color: #aaa; margin: 0; font-size: 0.9rem; }
.item-qty { display: flex; align-items: center; gap: 0.5rem; }
.qty-btn {
  width: 32px; height: 32px;
  border: none; background: #eb860a; color: white;
  border-radius: 50%; cursor: pointer; font-weight: 700; font-size: 1.1rem;
}
.qty-btn:hover { background: #e85d04; }
.qty-value { min-width: 24px; text-align: center; font-weight: 600; }
.item-sum { font-size: 1.2rem; font-weight: 700; color: #eb860a; min-width: 80px; text-align: right; }
.remove-btn {
  background: none; border: 1px solid #c0392b; color: #c0392b;
  padding: 6px 12px; border-radius: 12px; cursor: pointer; font-size: 0.85rem;
}
.remove-btn:hover { background: #c0392b; color: white; }

.checkout {
  margin-top: 2rem;
  background: #222;
  color: white;
  padding: 1.5rem;
  border-radius: 12px;
}
.checkout-total {
  font-size: 1.4rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #444;
}
.checkout-total strong { color: #eb860a; }
.checkout-fields { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem; }
.field label { display: block; margin-bottom: 0.4rem; font-weight: 600; }
.field input, .field textarea {
  width: 100%; padding: 10px 14px;
  border: 2px solid #444; border-radius: 10px;
  background: #333; color: white; font-family: inherit; font-size: 1rem;
}
.field input:focus, .field textarea:focus { outline: none; border-color: #eb860a; }
.field-error { color: #e74c3c; font-size: 0.85rem; margin-top: 0.3rem; display: block; }

.btn { padding: 10px 20px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; text-decoration: none; display: inline-block; }
.btn-large { width: 100%; padding: 14px; font-size: 1.1rem; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }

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
.confirm-info { background: #333; padding: 1rem; border-radius: 10px; margin: 1rem 0; }
.confirm-total { font-size: 1.5rem; font-weight: 700; text-align: center; margin: 1.5rem 0; color: #eb860a; }
.modal-actions { display: flex; justify-content: center; margin-top: 1rem; }
.status { padding: 4px 10px; border-radius: 10px; font-size: 0.85rem; color: white; }
.status.new { background: #3498db; }

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 60px 1fr;
    gap: 0.5rem;
  }
  .item-img { width: 60px; height: 60px; }
  .item-qty, .item-sum, .remove-btn { grid-column: 2; }
  .item-sum { text-align: left; }
}
</style>