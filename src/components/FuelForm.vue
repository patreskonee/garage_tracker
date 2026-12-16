<script setup>
import { ref } from 'vue'

const props = defineProps({
  minKm: { type: Number, default: 0 },
})
const emit = defineEmits(['add'])

const today = () => new Date().toISOString().slice(0, 10)

const date = ref(today())
const km = ref(null)
const liters = ref(null)
const price = ref(null)
const error = ref('')

function submit() {
  if (!km.value || !liters.value || !price.value) {
    error.value = 'Vyplň stav km, litre aj cenu za liter.'
    return
  }
  if (km.value <= props.minKm) {
    error.value = `Stav tachometra musí byť vyšší ako pri poslednom tankovaní (${props.minKm} km).`
    return
  }
  emit('add', { date: date.value, km: km.value, liters: liters.value, price: price.value })
  km.value = null
  liters.value = null
  price.value = null
  date.value = today()
  error.value = ''
}
</script>

<template>
  <form class="form" @submit.prevent="submit">
    <label>Dátum<input v-model="date" type="date" /></label>
    <label>Stav km<input v-model.number="km" type="number" min="0" /></label>
    <label>Litre<input v-model.number="liters" type="number" step="0.1" min="0" /></label>
    <label>Cena za liter (€)<input v-model.number="price" type="number" step="0.01" min="0" /></label>
    <button class="btn" type="submit">Pridať tankovanie</button>
  </form>
  <p v-if="error" class="error" role="alert">{{ error }}</p>
</template>