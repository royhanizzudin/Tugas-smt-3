<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <main>
    <h2>Keranjang Belanja</h2>

    <p v-if="cartStore.items.length === 0">
      Keranjang masih kosong. Silakan pilih produk di beranda.
    </p>

    <div v-else>
      <ul class="cart-list">
        <li v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <div>
            <strong>{{ item.name }}</strong>
            <p>
              Rp {{ item.price.toLocaleString('id-ID') }} x {{ item.qty }}
            </p>
          </div>
          <button @click="cartStore.removeFromCart(item.id)">Hapus</button>
        </li>
      </ul>

      <div class="summary">
        <p>Total Item: <strong>{{ cartStore.totalItems }}</strong></p>
        <p>Total Harga: <strong>Rp {{ cartStore.totalPrice.toLocaleString('id-ID') }}</strong></p>
      </div>
    </div>
  </main>
</template>

<style scoped>
.cart-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 6px;
}
.summary {
  margin-top: 20px;
  padding-top: 12px;
  border-top: 2px solid #eee;
}
button {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
}
</style>