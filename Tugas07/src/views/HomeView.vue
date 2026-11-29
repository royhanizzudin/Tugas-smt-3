<script setup>
import { ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const products = ref([
  {
    id: 1,
    name: 'Keyboard Mechanical',
    description: 'Switch tactile nyaman untuk ngoding.',
    price: 450000
  },
  {
    id: 2,
    name: 'Mouse Wireless',
    description: 'Ergonomis dengan baterai tahan lama.',
    price: 250000
  },
  {
    id: 3,
    name: 'Stand Laptop Aluminium',
    description: 'Kokoh dan membantu sirkulasi udara laptop.',
    price: 175000
  }
])
</script>

<template>
  <main>
    <h2>Katalog Produk</h2>
    <div class="grid">
      <ProductCard
        v-for="item in products"
        :key="item.id"
        :product="item"
      />
    </div>
  </main>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 16px;
}
</style>