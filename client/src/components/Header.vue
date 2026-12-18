<template>
  <header class="header">
    <div class="container">
      <div class="logo-wrapper">
        <img src="@/components/icons/images.jpg" alt="Логотип" class="logo-img">
        <h1 class="logo" @click="$router.push('/')">Дамас</h1>
      </div>

      <nav class="nav">
        <router-link to="/" class="nav-link">Каталог</router-link>
        <router-link to="/about" class="nav-link">О нас</router-link>
        <a href="#" class="nav-link" @click.prevent="scrollToContacts">Контакты</a>
      </nav>

      <div class="search-box">
        <input v-model="search" @input="$emit('search', search)" placeholder="Поиск...">
      </div>

      <div class="actions">
        <router-link to="/profile" class="cart-btn" v-if="user">
          🛒 <span class="count">{{ cartCount }}</span>
        </router-link>

        <template v-if="user">
          <router-link :to="userLink" class="nav-link">{{ userLabel }}</router-link>
          <button class="btn-outline" @click="logout">Выйти</button>
        </template>
        <template v-else>
          <router-link to="/login" class="btn-outline">Войти</router-link>
          <router-link to="/register" class="btn-primary">Регистрация</router-link>
        </template>
      </div>
    </div>
  </header>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Header',
  emits: ['search'],
  data() {
    return { search: '' }
  },
  computed: {
    user() { return store.state.user },
    cartCount() { return store.cartCount.value },
    userLink() {
      if (store.isAdmin.value) return '/admin'
      if (store.isCourier.value) return '/courier'
      return '/profile'
    },
    userLabel() {
      if (store.isAdmin.value) return 'Админ'
      if (store.isCourier.value) return 'Курьер'
      return 'Кабинет'
    }
  },
  methods: {
    scrollToContacts() {
      const el = document.querySelector('.footer')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    },
    logout() {
      store.logout()
      this.$router.push('/')
    }
  }
}
</script>

<style>
.header {
  background-color: #212020;
  color: white;
  padding: 15px 40px;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  box-sizing: border-box;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
}
.container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.logo-wrapper { display: flex; align-items: center; gap: 12px; cursor: pointer; }
.logo-img { width: 50px; height: 50px; object-fit: cover; border-radius: 50%; }
.logo { font-size: 1.5rem; margin: 0; font-weight: 500; }
.nav { display: flex; gap: 1.5rem; }
.nav-link { color: white; text-decoration: none; transition: opacity 0.3s; }
.nav-link:hover, .nav-link.router-link-active { opacity: 0.7; }

.search-box input {
  padding: 8px 14px;
  border-radius: 20px;
  border: none;
  background: #333;
  color: white;
  width: 180px;
  font-size: 0.9rem;
}
.search-box input::placeholder { color: #aaa; }

.actions { display: flex; align-items: center; gap: 10px; }
.cart-btn {
  position: relative;
  color: white;
  text-decoration: none;
  font-size: 1.3rem;
}
.cart-btn .count {
  position: absolute;
  top: -8px; right: -10px;
  background: #eb860a;
  color: white;
  font-size: 0.7rem;
  width: 18px; height: 18px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: Arial;
}
.btn-outline {
  background: transparent;
  color: white;
  border: 1px solid white;
  padding: 6px 14px;
  border-radius: 20px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.85rem;
}
.btn-primary {
  background: #eb860a;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 20px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.85rem;
}
@media (max-width: 900px) {
  .search-box { order: 5; width: 100%; }
  .search-box input { width: 100%; }
}
</style>