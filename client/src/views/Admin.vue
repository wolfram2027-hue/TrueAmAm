<template>
  <div class="admin">
    <h1 class="page-title">Панель администратора</h1>
    <div class="stats">
      <div class="stat-card new">
        <div class="num">{{ stats.new }}</div>
        <div>Новых заказов</div>
      </div>
      <div class="stat-card progress">
        <div class="num">{{ stats.in_progress }}</div>
        <div>В работе</div>
      </div>
      <div class="stat-card delivered">
        <div class="num">{{ stats.delivered }}</div>
        <div>Доставлено</div>
      </div>
      <div class="stat-card cancelled">
        <div class="num">{{ stats.cancelled }}</div>
        <div>Отменено</div>
      </div>
    </div>
    <div class="links">
      <router-link to="/admin/products" class="link-card">Управление товарами</router-link>
      <router-link to="/admin/orders" class="link-card">Управление заказами</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Admin',
  data() {
    return {
      stats: { new: 5, in_progress: 3, delivered: 12, cancelled: 1 }
    }
  }
}
</script>

<style scoped>
.admin { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem; }
.stat-card { background: #222; color: white; padding: 2rem; border-radius: 16px; text-align: center; }
.stat-card .num { font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem; }
.stat-card.new .num { color: white; }
.stat-card.progress .num { color: white; }
.stat-card.delivered .num { color: white; }
.stat-card.cancelled .num { color: white; }
.links { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.link-card { background: #eb860a; color: white; padding: 2rem; border-radius: 16px; text-align: center; text-decoration: none; font-size: 1.2rem; font-weight: 600; transition: transform 0.2s; }
.link-card:hover { transform: translateY(-4px); background: #e85d04; }
@media (max-width: 768px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
  .links { grid-template-columns: 1fr; }
}
</style>