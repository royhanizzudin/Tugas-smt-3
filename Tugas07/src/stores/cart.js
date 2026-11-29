import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalItems = computed(() =>
    items.value.reduce((total, item) => total + item.qty, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + item.price * item.qty, 0)
  )

  function addToCart(product) {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...product, qty: 1 })
    }
  }

  function removeFromCart(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, totalItems, totalPrice, addToCart, removeFromCart }
})