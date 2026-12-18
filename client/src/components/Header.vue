<template>
  <header class="header">
    <div class="container">
      <div class="logo-wrapper">
        <img src="@/components/icons/images.jpg" alt="Логотип" class="logo-img">
        <h1 class="logo">Дамас</h1>
      </div>
      <nav class="nav">
        <a href="#catalog" class="nav-link">Каталог</a>
        <a href="#about" class="nav-link">О нас</a>
        <a href="#contacts" class="nav-link">Админ</a>
        <a href="#login" class="nav-link">Вход</a>
        <a href="#login" class="nav-link">Курьерам</a>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style>
.header {
  background-color:#212020;
  color:white;
  padding: 20px 10px;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  box-sizing: border-box;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-img {
  width: 60px !important;
  height: 60px !important;
  max-width: 40px;
  max-height: 40px;
  object-fit: cover;
  border-radius: 50%;
  flex-shrink: 0;
  
}

.logo {
  font-size: 1.5rem;
  margin: 0;
  font-weight: 500;
}

.nav {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
}

.nav-link:hover {
  opacity: 0.8;
}
</style>