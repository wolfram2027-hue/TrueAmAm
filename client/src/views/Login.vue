<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Вход</h1>
      <form @submit.prevent="submit">
        <div class="field">
          <label>E-mail</label>
          <input v-model="form.email" type="email" required>
          <span v-if="errors.email" class="err">{{ errors.email }}</span>
        </div>
        <div class="field">
          <label>Пароль</label>
          <input v-model="form.password" type="password" required>
          <span v-if="errors.password" class="err">{{ errors.password }}</span>
        </div>
        <div class="field">
          <label>Роль</label>
          <select v-model="form.role">
            <option value="client">Клиент</option>
            <option value="courier">Курьер</option>
            <option value="admin">Администратор</option>
          </select>
        </div>
        <div v-if="globalError" class="err global">{{ globalError }}</div>
        <button type="submit" class="btn">Войти</button>
      </form>
      <p class="switch">Нет аккаунта? <router-link to="/register">Регистрация</router-link></p>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Login',
  data() {
    return {
      form: { email: '', password: '', role: 'client' },
      errors: {},
      globalError: null
    }
  },
  methods: {
    submit() {
      this.errors = {}
      this.globalError = null
      if (!this.form.email) this.errors.email = 'Введите e-mail'
      if (!this.form.password) this.errors.password = 'Введите пароль'
      if (Object.keys(this.errors).length) return

      const user = {
        id: Date.now(),
        name: this.form.email.split('@')[0],
        email: this.form.email,
        role: this.form.role
      }
      store.setUser(user)
      this.$router.push('/')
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
.field input, .field select { width: 100%; padding: 10px 14px; border: 2px solid #ddd; border-radius: 10px; font-size: 1rem; }
.field input:focus, .field select:focus { outline: none; border-color: #eb860a; }
.err { color: #c0392b; font-size: 0.85rem; margin-top: 0.3rem; display: block; }
.err.global { background: #fdecea; padding: 10px; border-radius: 8px; margin-bottom: 1rem; }
.btn { width: 100%; padding: 12px; background: #eb860a; color: white; border: none; border-radius: 20px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 0.5rem; }
.switch { text-align: center; margin-top: 1rem; color: #666; }
.switch a { color: #eb860a; text-decoration: none; font-weight: 600; }
</style>