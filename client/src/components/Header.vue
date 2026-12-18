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
  background-color: #212020;
  color: white;
  padding: 20px 40px;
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
}

.logo-wrapper {
  display: flex;
  align-items: center;
  padding: 0 60px 0 0;
}

.logo-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  flex-shrink: 0;
  margin: 0 60px 0 0;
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

@media (max-width: 768px) {
  .header {
    padding: 15px 20px;
  }
  .logo-wrapper {
    padding: 0 30px 0 0;
  }
  .logo-img {
    width: 40px;
    height: 40px;
    margin: 0 30px 0 0;
  }
  .nav {
    gap: 1rem;
  }
}
</style>