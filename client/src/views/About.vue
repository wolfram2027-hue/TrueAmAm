<template>
  <div class="about">
    <section class="about-hero">
      <div class="about-hero-inner">
        <h1 class="about-hero-title">О нас</h1>
        <p class="about-hero-sub">Дамас — это вкусно, быстро и по-домашнему</p>
      </div>
    </section>

    <section class="about-text">
      <div class="about-container">
        <p>
          Мы открылись в самом сердце Великого Новгорода и с первого дня готовим
          шаурму так, как делаем это для себя: свежая курица, хрустящие овощи,
          фирменные соусы и лаваш, который печём каждый день.
        </p>
        <p>
          «Дамас» — это не просто точка на карте, а место, куда заходят за
          настоящим вкусом. Мы следим за качеством продуктов, чистотой на кухне
          и тем, чтобы каждый гость уходил довольным.
        </p>
      </div>
    </section>

    <section class="about-cards">
      <div class="about-container">
        <div class="about-card">
          <h3>Свежие продукты</h3>
          <p>Курица, овощи и соусы — только свежайшие, каждый день.</p>
        </div>
        <div class="about-card">
          <h3>Быстро</h3>
          <p>Готовим заказ за 5–7 минут. Не заставим ждать.</p>
        </div>
        <div class="about-card">
          <h3>С душой</h3>
          <p>Каждую шаурму делаем так, будто для друга.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about { width: 100%; }

.about-hero {
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  padding: 30px 40px;
  background: #f5f5f5;
  box-sizing: border-box;
}
.about-hero-inner {
  width: 100%;
  height: 320px;
  background:
    linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
    url('/damas.jpg') center/cover no-repeat;
  border-radius: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
}
.about-hero-title {
  font-size: 4rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 0 0 0.5rem 0;
}
.about-hero-sub {
  font-size: 1.3rem;
  opacity: 0.9;
}

.about-text { padding: 3rem 40px; }
.about-container { max-width: 1200px; margin: 0 auto; }
.about-text p {
  font-size: 1.15rem;
  line-height: 1.7;
  color: #333;
  margin-bottom: 1.5rem;
}

.about-cards { padding: 0 40px 4rem 40px; }
.about-cards .about-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.about-card {
  background: #222;
  color: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  transition: transform 0.2s;
}
.about-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.about-card h3 {
  font-size: 1.3rem;
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  color: #eb860a;
}
.about-card p { margin: 0; color: rgba(255,255,255,0.8); line-height: 1.5; }

@media (max-width: 768px) {
  .about-hero-inner { height: 200px; }
  .about-hero-title { font-size: 2.5rem; }
  .about-cards .about-container { grid-template-columns: 1fr; }
}
</style>