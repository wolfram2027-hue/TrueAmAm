<template>
  <div class="page">
    <h1>403</h1>
    <p>Доступ запрещён</p>
    <router-link to="/" class="btn">На главную</router-link>
  </div>
</template>
<style scoped>
.page { min-height: 70vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.page h1 { font-size: 6rem; color: #c0392b; margin: 0; }
.page p { font-size: 1.3rem; color: #666; margin: 1rem 0 2rem; }
.btn { padding: 12px 24px; background: #eb860a; color: white; text-decoration: none; border-radius: 20px; font-weight: 600; }
</style>