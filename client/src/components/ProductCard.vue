<template>
  <div class="product-card">
    <div class="product-image" @click="goToProduct">
      <img :src="product.image" :alt="product.name">
    </div>
    <div class="product-info">
      <h3 class="product-name" @click="goToProduct">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-footer">
        <span class="product-price">{{ product.price }} ₽</span>
        <button class="add-to-cart" @click.stop="addToCart">В корзину</button>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'ProductCard',
  props: { product: { type: Object, required: true } },
  methods: {
    goToProduct() {
      this.$router.push(`/product/${this.product.id}`)
    },
    addToCart() {
      store.addToCart(this.product)
    }
  }
}
</script>

<style scoped>
.product-card { background: #222; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s; }
.product-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.3); }
.product-image { position: relative; width: 100%; aspect-ratio: 4/3; background: #222; overflow: hidden; cursor: pointer; }
.product-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
.product-image::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 50px; background: linear-gradient(to bottom, rgba(34,34,34,0), #222); pointer-events: none; }
.product-info { padding: 1.2rem; display: flex; flex-direction: column; flex: 1; }
.product-name { font-size: 1.1rem; font-weight: 700; margin: 0 0 0.5rem 0; color: white; line-height: 1.3; cursor: pointer; }
.product-name:hover { color: #eb860a; }
.product-description { font-size: 0.85rem; color: rgba(255,255,255,0.7); line-height: 1.5; margin: 0 0 1rem 0; flex: 1; }
.product-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.product-price { font-size: 1.2rem; font-weight: 700; color: white; }
.add-to-cart { padding: 0.5rem 1.2rem; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-size: 0.85rem; font-weight: 600; transition: background 0.2s; }
.add-to-cart:hover { background: #e85d04; }
</style>