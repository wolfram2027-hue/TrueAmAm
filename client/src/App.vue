<template>
  <div id="app">
    <Header />
    <router-view />
    <Footer />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: { Header, Footer }
}
</script>

<style>
html { scroll-behavior: smooth; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 100%; }
body { font-family: Arial, sans-serif; background-color: #ffffff; }
#app { width: 100%; min-height: 100vh; display: flex; flex-direction: column; }
</style>