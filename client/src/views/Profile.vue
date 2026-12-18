<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Регистрация</h1>
      <form @submit.prevent="submit">
        <div class="field">
          <label>Имя</label>
          <input v-model="form.name" required>
          <span v-if="errors.name" class="err">{{ errors.name }}</span>
        </div>
        <div class="field">
          <label>E-mail</label>
          <input v-model="form.email" type="email" required>
          <span v-if="errors.email" class="err">{{ errors.email }}</span>
        </div>
        <div class="field">
          <label>Телефон</label>
          <input v-model="form.phone" required placeholder="+7...">
          <span v-if="errors.phone" class="err">{{ errors.phone }}</span>
        </div>
        <div class="field">
          <label>Пароль</label>
          <input v-model="form.password" type="password" required minlength="6">
          <span v-if="errors.password" class="err">{{ errors.password }}</span>
        </div>
        <div v-if="success" class="success">Регистрация успешна! Переходим к входу...</div>
        <button type="submit" class="btn">Зарегистрироваться</button>
      </form>
      <p class="switch">Уже есть аккаунт? <router-link to="/login">Войти</router-link></p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      form: { name: '', email: '', phone: '', password: '' },
      errors: {},
      success: false
    }
  },
  methods: {
    submit() {
      this.errors = {}
      this.success = false
      if (!this.form.name) this.errors.name = 'Введите имя'
      if (!this.form.email.includes('@')) this.errors.email = 'Некорректный e-mail'
      if (!this.form.phone) this.errors.phone = 'Введите телефон'
      if (this.form.password.length < 6) this.errors.password = 'Минимум 6 символов'
      if (Object.keys(this.errors).length) return

      // Имитация регистрации без сервера
      this.success = true
      setTimeout(() => {
        this.$router.push('/login')
      }, 1500)
    }
  }
}
</script>

<style scoped>
.auth-page { padding: 4rem 20px; display: flex; justify-content: center; min-height: 60vh; }
.auth-card { background: white; padding: 2.5rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); width: 100%; max-width: 420px; }
.auth-card h1 { text-align: center; margin-bottom: 1.5rem; color: #222; text-transform: uppercase; }
.field { margin-bottom: 1rem; }
.field label { display: block; margin-bottom: 0.3rem; font-weight: 600; color: #222; }
.field input { width: 100%; padding: 10px 14px; border: 2px solid #ddd; border-radius: 10px; font-size: 1rem; }
.field input:focus { outline: none; border-color: #eb860a; }
.err { color: #c0392b; font-size: 0.85rem; margin-top: 0.3rem; display: block; }
.success { background: #eafaf1; color: #27ae60; padding: 10px; border-radius: 8px; margin-bottom: 1rem; text-align: center; }
.btn { width: 100%; padding: 12px; background: #eb860a; color: white; border: none; border-radius: 20px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 0.5rem; }
.switch { text-align: center; margin-top: 1rem; color: #666; }
.switch a { color: #eb860a; text-decoration: none; font-weight: 600; }
</style>