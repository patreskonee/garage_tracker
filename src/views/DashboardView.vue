<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCarsStore } from '../stores/cars'
import { useServiceStore } from '../stores/service'
import StatBox from '../components/StatBox.vue'
import ServiceItem from '../components/ServiceItem.vue'

const carsStore = useCarsStore()
const serviceStore = useServiceStore()

const averageKm = computed(() =>
  carsStore.count ? Math.round(carsStore.totalKm / carsStore.count) : 0,
)

const levelOrder = { bad: 0, warn: 1, ok: 2 }

const upcoming = computed(() =>
  serviceStore.items
    .map((item) => {
      const car = carsStore.cars.find((c) => c.id === item.carId)
      return car ? { item, car, status: serviceStore.statusOf(item, car.odometer) } : null
    })
    .filter(Boolean)
    .sort((a, b) => levelOrder[a.status.level] - levelOrder[b.status.level])
    .slice(0, 3),
)
</script>

<template>
  <h1>Prehľad</h1>
  <p class="sub">Súhrn tvojich vozidiel.</p>

  <div class="stats">
    <StatBox label="Počet vozidiel" :value="carsStore.count" />
    <StatBox
      label="Najazdené spolu"
      :value="carsStore.totalKm.toLocaleString('sk-SK')"
      unit="km"
    />
    <StatBox
      label="Priemer na vozidlo"
      :value="averageKm.toLocaleString('sk-SK')"
      unit="km"
    />
  </div>

  <h2 class="section">Najbližšie termíny</h2>
  <p v-if="upcoming.length === 0" class="empty">Žiadne pripomienky.</p>
  <div v-else class="box">
    <div v-for="u in upcoming" :key="u.item.id">
      <small class="carname">{{ u.car.brand }} {{ u.car.model }}</small>
      <ServiceItem :item="u.item" :status="u.status" :removable="false" />
    </div>
  </div>
  <p><RouterLink to="/service" class="link-btn">Všetky termíny →</RouterLink></p>

  <h2 class="section">Moje vozidlá</h2>

  <p v-if="carsStore.cars.length === 0" class="empty">
    Zatiaľ nemáš žiadne vozidlo.
  </p>

  <ul v-else class="list">
    <li v-for="car in carsStore.cars" :key="car.id">
      <span>
        <strong>{{ car.brand }} {{ car.model }}</strong>
        <span class="plate">{{ car.plate }}</span>
      </span>
      <span class="km">{{ car.odometer.toLocaleString('sk-SK') }} km</span>
    </li>
  </ul>

  <p><RouterLink to="/cars" class="link-btn">Spravovať vozidlá →</RouterLink></p>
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
  margin-top: 28px;
  font-size: 1.3rem;
}
.box {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 8px 16px;
}
.carname {
  display: block;
  margin-top: 8px;
  color: var(--muted);
}
.list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
}
.list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--line);
}
.list li:last-child {
  border-bottom: 0;
}
.plate {
  margin-left: 8px;
  border: 2px solid var(--ink);
  border-radius: 5px;
  padding: 0 8px;
  font-size: 0.85rem;
  font-weight: 700;
}
.km {
  color: var(--muted);
}
.empty {
  padding: 26px;
  border: 2px dashed var(--line);
  border-radius: 12px;
  text-align: center;
  color: var(--muted);
}
</style>