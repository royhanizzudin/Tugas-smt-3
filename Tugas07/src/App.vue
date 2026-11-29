<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="container">
    <header>
      <h1>Toko Praktikum</h1>
      <nav>
        <RouterLink to="/">Beranda</RouterLink>
        <RouterLink to="/cart">
          Keranjang ({{ cartStore.totalItems }})
        </RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  margin-bottom: 24px;
  border-bottom: 1px solid #ddd;
}
nav {
  display: flex;
  gap: 16px;
}
nav a {
  text-decoration: none;
  color: #2c3e50;
  font-weight: bold;
}
nav a.router-link-active {
  color: #42b883;
}
</style>