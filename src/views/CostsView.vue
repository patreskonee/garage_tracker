<script setup>
import { ref, computed } from 'vue'
import { useCarsStore } from '../stores/cars'
import { useFuelStore } from '../stores/fuel'
import StatBox from '../components/StatBox.vue'
import CostChart from '../components/CostChart.vue'

const carsStore = useCarsStore()
const fuelStore = useFuelStore()

const carId = ref(carsStore.cars[0]?.id ?? null)

const data = computed(() => fuelStore.monthlyCosts(carId.value))
const total = computed(() => fuelStore.totalCost(carId.value))
const month = computed(() => fuelStore.monthCost(carId.value))

const fmt = (n) => n.toLocaleString('sk-SK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
</script>

<template>
  <h1>Náklady na palivo</h1>
  <p class="sub">Výdavky po mesiacoch podľa zapísaných tankovaní.</p>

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
      <StatBox label="Tento mesiac" :value="fmt(month)" unit="€" />
      <StatBox label="Spolu" :value="fmt(total)" unit="€" />
    </div>

    <h2 class="section">Graf po mesiacoch</h2>
    <p v-if="data.length === 0" class="empty">Zatiaľ žiadne tankovanie.</p>
    <CostChart v-else :data="data" />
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