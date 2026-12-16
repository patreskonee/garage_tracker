<script setup>
import { ref, computed } from 'vue'
import { useCarsStore } from '../stores/cars'
import CarCard from '../components/CarCard.vue'
import CarForm from '../components/CarForm.vue'

const carsStore = useCarsStore()

const search = ref('')
const sortBy = ref('brand')
const fuelFilter = ref('Všetky')
const fuels = ['Všetky', 'Benzín', 'Nafta', 'LPG', 'Hybrid', 'Elektro']

const visibleCars = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = carsStore.cars.filter(
    (c) =>
      `${c.brand} ${c.model} ${c.plate}`.toLowerCase().includes(q) &&
      (fuelFilter.value === 'Všetky' || c.fuel === fuelFilter.value),
  )
  return list.sort((a, b) => {
    if (sortBy.value === 'year') return b.year - a.year
    if (sortBy.value === 'odometer') return b.odometer - a.odometer
    return a.brand.localeCompare(b.brand)
  })
})
</script>

<template>
  <h1>Vozidlá ({{ carsStore.count }})</h1>
  <p class="sub">Pridaj auto a spravuj svoj zoznam.</p>

  <CarForm @add="carsStore.addCar" />

  <div class="toolbar">
    <input v-model="search" type="search" placeholder="Hľadať značku, model, ŠPZ" />
    <select v-model="sortBy" aria-label="Zoradiť podľa">
      <option value="brand">Zoradiť: značka</option>
      <option value="year">Zoradiť: rok výroby</option>
      <option value="odometer">Zoradiť: najazdené km</option>
    </select>
    <select v-model="fuelFilter" aria-label="Filter podľa paliva">
      <option v-for="f in fuels" :key="f" :value="f">Palivo: {{ f }}</option>
    </select>
  </div>

  <p v-if="visibleCars.length === 0" class="empty">
    Žiadne vozidlo nezodpovedá zoznamu.
  </p>

  <div v-else class="grid">
    <CarCard
      v-for="car in visibleCars"
      :key="car.id"
      :car="car"
      @remove="carsStore.removeCar"
    />
  </div>
</template>

<style scoped>
.sub {
  color: var(--muted);
  margin: 0 0 18px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 14px;
}
.empty {
  padding: 26px;
  border: 2px dashed var(--line);
  border-radius: 12px;
  text-align: center;
  color: var(--muted);
}
</style>