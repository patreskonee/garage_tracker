<script setup>
import { ref, computed } from 'vue'
import { useCarsStore } from '../stores/cars'
import { useFuelStore } from '../stores/fuel'
import StatBox from '../components/StatBox.vue'
import FuelForm from '../components/FuelForm.vue'
import FuelTable from '../components/FuelTable.vue'

const carsStore = useCarsStore()
const fuelStore = useFuelStore()

const carId = ref(carsStore.cars[0]?.id ?? null)

const entries = computed(() => fuelStore.entriesForCar(carId.value))
const rows = computed(() => [...entries.value].reverse())
const lastKm = computed(() => (entries.value.length ? entries.value[entries.value.length - 1].km : 0))
const average = computed(() => fuelStore.averageConsumption(carId.value))
const total = computed(() => fuelStore.totalCost(carId.value))
const month = computed(() => fuelStore.monthCost(carId.value))

const fmt = (n, d = 1) =>
  n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d })

function add(data) {
  fuelStore.addEntry({ carId: carId.value, ...data })
  carsStore.updateOdometer(carId.value, data.km)
}
</script>

<template>
  <h1>Tankovanie</h1>
  <p class="sub">Spotreba sa počíta z plnej nádrže medzi dvoma tankovaniami.</p>

  <p v-if="carsStore.cars.length === 0" class="empty">
    Najprv pridaj vozidlo na stránke Vozidlá.
  </p>

  <template v-else>
    <div class="toolbar">
      <select v-model.number="carId" aria-label="Vozidlo">
        <option v-for="car in carsStore.cars" :key="car.id" :value="car.id">
          {{ car.brand }} {{ car.model }} ({{ car.plate }})
        </option>
      </select>
    </div>

    <div class="stats">
      <StatBox label="Priemerná spotreba" :value="fmt(average)" unit="l/100 km" />
      <StatBox label="Palivo tento mesiac" :value="fmt(month, 2)" unit="€" />
      <StatBox label="Náklady spolu" :value="fmt(total, 2)" unit="€" />
    </div>

    <h2 class="section">Nové tankovanie</h2>
    <FuelForm :min-km="lastKm" @add="add" />

    <h2 class="section">História</h2>
    <p v-if="rows.length === 0" class="empty">Zatiaľ žiadne tankovanie.</p>
    <FuelTable v-else :entries="rows" @remove="fuelStore.removeEntry" />
  </template>
</template>

<style scoped>
.sub {
  color: var(--muted);
  margin: 0 0 18px;
}
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 14px;
}
.section {
  margin: 26px 0 10px;
  font-size: 1.3rem;
}
.empty {
  padding: 26px;
  border: 2px dashed var(--line);
  border-radius: 12px;
  text-align: center;
  color: var(--muted);
}
</style>