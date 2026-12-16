<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useCarsStore } from '../stores/cars'
import { useFuelStore } from '../stores/fuel'
import { useServiceStore } from '../stores/service'
import StatBox from '../components/StatBox.vue'
import ServiceItem from '../components/ServiceItem.vue'
import FuelTable from '../components/FuelTable.vue'

const route = useRoute()
const carsStore = useCarsStore()
const fuelStore = useFuelStore()
const serviceStore = useServiceStore()

const car = computed(() => carsStore.cars.find((c) => c.id === Number(route.params.id)))

const entries = computed(() => (car.value ? fuelStore.entriesForCar(car.value.id) : []))
const rows = computed(() => [...entries.value].reverse())
const reminders = computed(() => (car.value ? serviceStore.itemsForCar(car.value.id) : []))

const fmt = (n, d = 1) =>
  n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d })
</script>

<template>
  <p v-if="!car" class="empty">
    Vozidlo sa nenašlo. <RouterLink to="/cars">Späť na vozidlá</RouterLink>
  </p>

  <template v-else>
    <RouterLink to="/cars" class="link-btn back">← Späť na vozidlá</RouterLink>

    <div class="head">
      <img v-if="car.image" :src="car.image" :alt="`${car.brand} ${car.model}`" class="photo" />
      <div>
        <h1>{{ car.brand }} {{ car.model }}</h1>
        <p class="meta">{{ car.year }} · {{ car.fuel }} · {{ car.plate }}</p>
        <p class="km">{{ car.odometer.toLocaleString('sk-SK') }} km</p>
      </div>
    </div>

    <div class="stats">
      <StatBox label="Priemerná spotreba" :value="fmt(fuelStore.averageConsumption(car.id))" unit="l/100 km" />
      <StatBox label="Palivo tento mesiac" :value="fmt(fuelStore.monthCost(car.id), 2)" unit="€" />
      <StatBox label="Náklady spolu" :value="fmt(fuelStore.totalCost(car.id), 2)" unit="€" />
    </div>

    <h2 class="section">Servis a termíny</h2>
    <p v-if="reminders.length === 0" class="empty">Žiadne pripomienky.</p>
    <div v-else class="box">
      <ServiceItem
        v-for="item in reminders"
        :key="item.id"
        :item="item"
        :status="serviceStore.statusOf(item, car.odometer)"
        :removable="false"
      />
    </div>

    <h2 class="section">História tankovania</h2>
    <p v-if="rows.length === 0" class="empty">Zatiaľ žiadne tankovanie.</p>
    <FuelTable v-else :entries="rows" @remove="fuelStore.removeEntry" />
  </template>
</template>

<style scoped>
.back {
  margin: 0 0 16px;
}
.head {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
  margin-bottom: 20px;
}
.photo {
  width: 260px;
  max-width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 12px;
}
.meta {
  margin: 0;
  color: var(--muted);
}
.km {
  margin: 6px 0 0;
  font-size: 1.6rem;
  font-weight: 700;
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
.box {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 4px 16px;
}
.empty {
  padding: 26px;
  border: 2px dashed var(--line);
  border-radius: 12px;
  text-align: center;
  color: var(--muted);
}
</style>