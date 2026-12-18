<template>
  <section class="catalog">
    <h2 class="catalog-title">Каталог</h2>
    <div class="container">
      <div class="products-grid">
        <ProductCard 
          v-for="product in products" 
          :key="product.id" 
          :product="product"
        />
      </div>
    </div>
  </section>
</template>

<script>
import ProductCard from './ProductCard.vue'

export default {
  name: 'Catalog',
  components: {
    ProductCard
  },
  data() {
    return {
      products: [
        { id: 1, name: 'Шаурма классическая', price: 250, image: '/images/classic.jpg' },
        { id: 2, name: 'Шаурма с сыром', price: 290, image: '/images/standart.jpg' },
        { id: 3, name: 'Шаурма острая', price: 270, image: '/images/v-pite.jpg' },
        { id: 4, name: 'Шаурма XXL', price: 350, image: '/images/arab.jpg' },
        { id: 5, name: 'Лаваш с курицей', price: 200, image: '/images/burger.jpg' },
        { id: 6, name: 'Бургер Дамас', price: 320, image: '/images/hot-dog.jpg' },
        { id: 7, name: 'Картофель фри', price: 120, image: '/images/king.jpg' },
        { id: 8, name: 'Напиток 0.5л', price: 80, image: '/images/sacura.jpg' }
      ]
    }
  }
}
</script>

<style scoped>
.catalog {
  padding: 3rem 20px;
  background-color: #f5f5f5;
  width: 100%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.catalog-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 2.5rem;
  color: #222;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>