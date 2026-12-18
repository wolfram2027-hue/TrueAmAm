<template>
  <div id="app">
    <Header />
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
    <main>
      <Catalog />
    </main>
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Catalog from './components/Catalog.vue'

export default {
  name: 'App',
  components: {
    Header,
    Catalog
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden; /* Убираем горизонтальную прокрутку */
}

body {
  font-family: Arial, sans-serif;
  background-color: #ffffff; /* Белый фон для всей страницы */
}

#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  width: 100%;
}

/* Баннер */
.hero-banner {
  width: 100%;
  padding: 30px 40px;
  background-color: #ffffff;
}

.hero-inner {
  width: 100%;
  position: relative;
  overflow: hidden;
  border-radius: 40px;
  height: 500px;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.hero-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 4px;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
}

.hero-subtitle {
  font-size: 1.3rem;
  font-weight: 300;
  letter-spacing: 2px;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);
}

@media (max-width: 768px) {
  .hero-banner {
    padding: 20px;
  }
  .hero-inner {
    height: 300px;
    border-radius: 25px;
  }
  .hero-title {
    font-size: 2.5rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
}
</style>