<template>
  <div>
    <section class="hero-banner">
      <div class="hero-inner">
        <img src="/damas.jpg" alt="банер" class="hero-image">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title">ДАМАС</h1>
          <p class="hero-subtitle">Место сбора пьяных малолеток</p>
        </div>
      </div>
    </section>

    <section class="catalog">
      <h2 class="catalog-title">Каталог</h2>

      <div class="filters">
        <input v-model="search" placeholder="Поиск по названию..." class="filter-input">
        <div class="price-filter">
          <label>Цена до: {{ maxPrice }} ₽</label>
          <input type="range" v-model.number="maxPrice" :min="0" :max="1000" step="10">
        </div>
      </div>

      <div v-if="loading" class="state">Загрузка...</div>
      <div v-else-if="error" class="state error">{{ error }}</div>
      <div v-else-if="filtered.length === 0" class="state">Товары не найдены</div>
      <div v-else class="products-grid">
        <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
      </div>
    </section>
  </div>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'Home',
  components: { ProductCard },
  data() {
    return {
      products: [
        { id: 1, name: 'Шаурма классическая', price: 250, image: '/images/classic.jpg', description: 'Сочная курица, свежие овощи, фирменный соус в тонком лаваше' },
        { id: 2, name: 'Шаурма с сыром', price: 290, image: '/images/standart.jpg', description: 'Классическая шаурма с добавлением сыра чеддер' },
        { id: 3, name: 'Шаурма острая', price: 270, image: '/images/v-pite.jpg', description: 'Для любителей острого: перец халапеньо и острый соус' },
        { id: 4, name: 'Шаурма XXL', price: 350, image: '/images/arab.jpg', description: 'Увеличенная порция для самого голодного' },
        { id: 5, name: 'Лаваш с курицей', price: 200, image: '/images/burger.jpg', description: 'Куриное филе, овощи, соус в лаваше' },
        { id: 6, name: 'Бургер Дамас', price: 320, image: '/images/hot-dog.jpg', description: 'Фирменный бургер с котлетой из говядины' },
        { id: 7, name: 'Картофель фри', price: 120, image: '/images/king.jpg', description: 'Хрустящий картофель с фирменной приправой' },
        { id: 8, name: 'Напиток 0.5л', price: 80, image: '/images/sacura.jpg', description: 'Освежающий газированный напиток' }
      ],
      loading: false,
      error: null,
      search: '',
      maxPrice: 1000
    }
  },
  computed: {
    filtered() {
      return this.products.filter(p =>
        p.name.toLowerCase().includes(this.search.toLowerCase()) &&
        p.price <= this.maxPrice
      )
    }
  }
}
</script>

<style scoped>
.hero-banner { width: 100vw; margin-left: calc(-50vw + 50%); padding: 30px 40px; background: #fff; box-sizing: border-box; }
.hero-inner { width: 100%; position: relative; overflow: hidden; border-radius: 40px; height: 500px; }
.hero-image { width: 100%; height: 100%; object-fit: cover; display: block; }
.hero-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); z-index: 1; }
.hero-content { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; color: white; z-index: 2; }
.hero-title { font-size: 4rem; font-weight: 700; text-transform: uppercase; letter-spacing: 4px; text-shadow: 2px 2px 8px rgba(0,0,0,0.7); }
.hero-subtitle { font-size: 1.3rem; font-weight: 300; letter-spacing: 2px; text-shadow: 1px 1px 4px rgba(0,0,0,0.7); }

.catalog { padding: 3rem 40px; width: 100%; }
.catalog-title { text-align: center; font-size: 3rem; font-weight: 600; margin-bottom: 2rem; color: #222; text-transform: uppercase; letter-spacing: 2px; }

.filters { display: flex; gap: 2rem; justify-content: center; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; }
.filter-input { padding: 10px 18px; border: 2px solid #222; border-radius: 20px; font-size: 1rem; width: 280px; }
.price-filter { display: flex; flex-direction: column; gap: 5px; }
.price-filter label { font-weight: 600; color: #222; }
.price-filter input { accent-color: #eb860a; }

.products-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.state { text-align: center; padding: 3rem; font-size: 1.2rem; color: #666; }
.state.error { color: #c0392b; }

@media (max-width: 1024px) { .products-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 768px) {
  .products-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-inner { height: 300px; }
  .hero-title { font-size: 2.5rem; }
}
@media (max-width: 480px) { .products-grid { grid-template-columns: 1fr; } }
</style>