<template>
  <div class="admin-products">
    <button class="back" @click="$router.push('/admin')">Назад</button>
    <h1 class="page-title">Товары</h1>

    <div class="toolbar">
      <input v-model="search" placeholder="Поиск по названию..." class="search-input">
      <button class="btn" @click="openForm()">Добавить товар</button>
    </div>

    <table class="table">
      <thead>
        <tr><th>Фото</th><th>Название</th><th>Цена</th><th>Статус</th><th>Действия</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in filtered" :key="p.id">
          <td><img :src="p.image" class="thumb"></td>
          <td>{{ p.name }}</td>
          <td>{{ p.price }} ₽</td>
          <td>
            <span class="badge" :class="p.active ? 'on' : 'off'">
              {{ p.active ? 'В наличии' : 'Нет на складе' }}
            </span>
          </td>
          <td>
            <button class="icon-btn" @click="openForm(p)">Ред.</button>
            <button class="icon-btn danger" @click="remove(p.id)">Удалить</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal">
        <h2>{{ editing ? 'Редактировать товар' : 'Новый товар' }}</h2>
        <div class="field">
          <label>Название *</label>
          <input v-model="form.name">
        </div>
        <div class="field">
          <label>Описание</label>
          <textarea v-model="form.description" rows="3"></textarea>
        </div>
        <div class="field">
          <label>Цена *</label>
          <input v-model.number="form.price" type="number" min="1">
        </div>
        <div class="field">
          <label>Изображение (URL)</label>
          <input v-model="form.image">
        </div>
        <div class="field">
          <label>Статус</label>
          <select v-model="form.active">
            <option :value="true">В наличии</option>
            <option :value="false">Нет на складе</option>
          </select>
        </div>
        <div v-if="formError" class="err">{{ formError }}</div>
        <div v-if="formSuccess" class="success">{{ formSuccess }}</div>
        <div class="modal-actions">
          <button class="btn" @click="save">Сохранить</button>
          <button class="btn ghost" @click="showForm = false">Отмена</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminProducts',
  data() {
    return {
      products: [
        { id: 1, name: 'Шаурма классическая', price: 250, image: '/images/classic.jpg', active: true, description: 'Курочка, овощи, соус' },
        { id: 2, name: 'Шаурма с сыром', price: 290, image: '/images/standart.jpg', active: true, description: 'С сыром чеддер' },
        { id: 3, name: 'Шаурма острая', price: 270, image: '/images/v-pite.jpg', active: false, description: 'Острая версия' },
        { id: 4, name: 'Шаурма XXL', price: 350, image: '/images/arab.jpg', active: true, description: 'Большая порция' }
      ],
      search: '',
      showForm: false,
      editing: null,
      formError: null,
      formSuccess: null,
      form: { name: '', description: '', price: 0, image: '', active: true }
    }
  },
  computed: {
    filtered() {
      return this.products.filter(p =>
        p.name.toLowerCase().includes(this.search.toLowerCase())
      )
    }
  },
  methods: {
    openForm(p = null) {
      this.editing = p
      this.form = p ? { ...p } : { name: '', description: '', price: 0, image: '', active: true }
      this.formError = null
      this.formSuccess = null
      this.showForm = true
    },
    save() {
      this.formError = null
      this.formSuccess = null
      if (!this.form.name) {
        this.formError = 'Название обязательно'
        return
      }
      if (!this.form.price || this.form.price <= 0) {
        this.formError = 'Цена должна быть больше 0'
        return
      }
      if (this.editing) {
        Object.assign(this.editing, this.form)
        this.formSuccess = 'Товар обновлён'
      } else {
        this.products.push({ id: Date.now(), ...this.form })
        this.formSuccess = 'Товар добавлен'
      }
      setTimeout(() => { this.showForm = false }, 800)
    },
    remove(id) {
      if (!confirm('Удалить товар?')) return
      this.products = this.products.filter(p => p.id !== id)
    }
  }
}
</script>

<style scoped>
.admin-products { padding: 3rem 40px; max-width: 1200px; margin: 0 auto; }
.back { background: none; border: none; color: #eb860a; cursor: pointer; margin-bottom: 1rem; font-size: 1rem; }
.page-title { text-align: center; font-size: 2.5rem; margin-bottom: 2rem; text-transform: uppercase; }
.toolbar { display: flex; gap: 1rem; margin-bottom: 1.5rem; justify-content: space-between; flex-wrap: wrap; }
.search-input { padding: 10px 16px; border: 2px solid #222; border-radius: 20px; width: 300px; max-width: 100%; }
.btn { padding: 10px 20px; background: #eb860a; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; }
.btn.ghost { background: #555; }
.table { width: 100%; border-collapse: collapse; background: #222; color: white; border-radius: 12px; overflow: hidden; }
.table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #333; }
.table th { background: #111; color: #eb860a; }
.thumb { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
.badge { padding: 4px 10px; border-radius: 10px; font-size: 0.85rem; color: white; }
.badge.on { background: #27ae60; }
.badge.off { background: #c0392b; }
.icon-btn { background: none; border: 1px solid #555; color: white; padding: 4px 10px; border-radius: 12px; cursor: pointer; margin-right: 0.5rem; font-size: 0.85rem; }
.icon-btn.danger { border-color: #c0392b; color: #c0392b; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal { background: #222; color: white; padding: 2rem; border-radius: 16px; max-width: 500px; width: 90%; }
.modal h2 { margin-bottom: 1rem; color: #eb860a; }
.field { margin-bottom: 1rem; }
.field label { display: block; margin-bottom: 0.3rem; font-weight: 600; }
.field input, .field textarea, .field select { width: 100%; padding: 10px; border: 2px solid #444; border-radius: 10px; font-family: inherit; background: #333; color: white; }
.err { color: #e74c3c; margin-bottom: 1rem; }
.success { color: #27ae60; margin-bottom: 1rem; }
.modal-actions { display: flex; gap: 1rem; }
@media (max-width: 768px) {
  .table { font-size: 0.85rem; }
  .table th, .table td { padding: 0.6rem; }
}
</style>