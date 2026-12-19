<template>
  <div class="product-page">
    <button class="back" @click="$router.back()">Назад в каталог</button>

    <div v-if="product" class="product-layout">
      <div class="product-image-wrap">
        <img :src="product.image" :alt="product.name" class="product-image">
      </div>

      <div class="product-details">
        <h1 class="product-name">{{ product.name }}</h1>
        <p class="product-description">{{ product.description || 'Описание отсутствует' }}</p>
        <div class="product-price">{{ product.price }} ₽</div>

        <div class="quantity-selector">
          <label>Количество:</label>
          <div class="qty-controls">
            <button class="qty-btn" @click="decreaseQty">−</button>
            <span class="qty-value">{{ quantity }}</span>
            <button class="qty-btn" @click="increaseQty">+</button>
          </div>
        </div>

        <div class="product-total">
          Итого: <strong>{{ product.price * quantity }} ₽</strong>
        </div>

        <button class="btn btn-large" @click="addToCart">
          {{ added ? 'Добавлено в корзину' : 'Добавить в корзину' }}
        </button>

        <router-link to="/cart" class="link-cart">
  Перейти в корзину
</router-link>
      </div>
    </div>

    <div v-else class="empty">
      <p>Товар не найден</p>
      <router-link to="/" class="btn">В каталог</router-link>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'ProductPage',
  data() {
    return {
      quantity: 1,
      added: false
    }
  },
  computed: {
    product() {
      const id = parseInt(this.$route.params.id)
      return this.allProducts.find(p => p.id === id)
    },
    allProducts() {
      return [
        { id: 1, name: 'Шаурма классическая', price: 250, image: '/images/classic.jpg', description: 'Сочная курица, свежие овощи, фирменный соус в тонком лаваше' },
        { id: 2, name: 'Шаурма с сыром', price: 290, image: '/images/standart.jpg', description: 'Классическая шаурма с добавлением сыра чеддер' },
        { id: 3, name: 'Шаурма острая', price: 270, image: '/images/v-pite.jpg', description: 'Для любителей острого: перец халапеньо и острый соус' },
        { id: 4, name: 'Шаурма XXL', price: 350, image: '/images/arab.jpg', description: 'Увеличенная порция для самого голодного' },
        { id: 5, name: 'Лаваш с курицей', price: 200, image: '/images/burger.jpg', description: 'Куриное филе, овощи, соус в лаваше' },
        { id: 6, name: 'Бургер Дамас', price: 320, image: '/images/hot-dog.jpg', description: 'Фирменный бургер с котлетой из говядины' },
        { id: 7, name: 'Картофель фри', price: 120, image: '/images/king.jpg', description: 'Хрустящий картофель с фирменной приправой' },
        { id: 8, name: 'Напиток 0.5л', price: 80, image: '/images/sacura.jpg', description: 'Освежающий газированный напиток' }
      ]
    }
  },
  methods: {
    increaseQty() { this.quantity++ },
    decreaseQty() { if (this.quantity > 1) this.quantity-- },
    addToCart() {
      for (let i = 0; i < this.quantity; i++) {
        store.addToCart(this.product)
      }
      this.added = true
      setTimeout(() => { this.added = false }, 1500)
    }
  }
}
</script>

<style scoped>
.product-page { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.back { background: none; border: none; color: #eb860a; cursor: pointer; margin-bottom: 2rem; font-size: 1rem; }
.product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.product-image-wrap { border-radius: 16px; overflow: hidden; }
.product-image { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; border-radius: 16px; }
.product-name { font-size: 2rem; margin: 0 0 1rem 0; color: #222; }
.product-description { font-size: 1.1rem; color: #555; line-height: 1.6; margin-bottom: 1.5rem; }
.product-price { font-size: 2rem; font-weight: 700; color: #eb860a; margin-bottom: 2rem; }

.quantity-selector { margin-bottom: 1.5rem; }
.quantity-selector label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #222; }
.qty-controls { display: flex; align-items: center; gap: 1rem; }
.qty-btn { width: 40px; height: 40px; border: none; background: #222; color: white; border-radius: 50%; cursor: pointer; font-weight: 700; font-size: 1.2rem; }
.qty-btn:hover { background: #eb860a; }
.qty-value { font-size: 1.3rem; font-weight: 600; min-width: 30px; text-align: center; }

.product-total { font-size: 1.3rem; margin-bottom: 1.5rem; }
.product-total strong { color: #eb860a; }

.btn { padding: 12px 24px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; text-decoration: none; display: inline-block; }
.btn-large { width: 100%; padding: 16px; font-size: 1.1rem; margin-bottom: 1rem; }
.link-cart { display: block; text-align: center; color: #eb860a; text-decoration: none; font-weight: 600; }
.link-cart:hover { text-decoration: underline; }

.empty { text-align: center; padding: 3rem; color: #666; }

@media (max-width: 768px) {
  .product-layout { grid-template-columns: 1fr; gap: 1.5rem; }
  .product-name { font-size: 1.5rem; }
  .product-price { font-size: 1.5rem; }
}
</style>