<template>
  <footer class="footer" id="contacts">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <img src="@/components/icons/images.jpg" alt="Логотип" class="footer-logo">
          <h2 class="footer-title">ДАМАС</h2>
        </div>

        <div class="footer-info">
          <h3 class="footer-heading">Контакты</h3>
          <p class="footer-text"> г. Великий Новгород, ул. Мира, д. 11</p>
          <p class="footer-text"> +7 (8162) 50-50-50</p>
          <p class="footer-text"> Ежедневно с 10:00 до 23:00</p>
        </div>

        <div class="footer-links">
          <h3 class="footer-heading">Меню</h3>
          <a href="#catalog" class="footer-link">Каталог</a>
          <a href="#about" class="footer-link">О нас</a>
          <a href="#contacts" class="footer-link">Контакты</a>
          <a href="#login" class="footer-link">Вход</a>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p> 2024 Дамас. Место сбора пьяных малолеток</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  background-color: #eb860a;
  color: #212020;
  padding: 3rem 0 1rem 0;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  box-sizing: border-box;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.footer-logo {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #212020;
}

.footer-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.footer-heading {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-transform: uppercase;
  border-bottom: 2px solid #212020;
  padding-bottom: 0.5rem;
  display: inline-block;
}

.footer-text {
  font-size: 1rem;
  margin: 0.5rem 0;
  line-height: 1.5;
  font-weight: 500;
}

.footer-links {
  display: flex;
  flex-direction: column;
}

.footer-link {
  color: #212020;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  margin: 0.5rem 0;
  transition: opacity 0.2s;
}

.footer-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(33, 32, 32, 0.2);
  font-size: 0.9rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .footer-brand {
    justify-content: center;
  }
  
  .footer-links {
    align-items: center;
  }
}
</style>