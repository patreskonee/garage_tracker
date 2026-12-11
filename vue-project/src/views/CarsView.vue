<script setup>
import { useCarsStore } from '../stores/cars'
import CarCard from '../components/CarCard.vue'

const carsStore = useCarsStore()
</script>

<template>
  <h1>Vozidlá ({{ carsStore.count }})</h1>
  <p class="sub">Zoznam tvojich áut.</p>

  <p v-if="carsStore.cars.length === 0" class="empty">
    Zatiaľ nemáš žiadne vozidlo.
  </p>

  <div v-else class="grid">
    <CarCard
      v-for="car in carsStore.cars"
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