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
        <a href="#contacts" class="nav-link">Контакты</a>
        <a href="#login" class="nav-link">Вход</a>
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
  background-color:#Cfb9A8;
  color:#2C2C2C;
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
  width: 40px !important;
  height: 40px !important;
  max-width: 40px;
  max-height: 40px;
  object-fit: cover;
  border-radius: 10%;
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
  color: rgb(46, 34, 23);
  text-decoration: none;
  transition: opacity 0.3s;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
}

.nav-link:hover {
  opacity: 0.8;
}
</style>