<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  car: { type: Object, required: true },
})
const emit = defineEmits(['remove'])
</script>

<template>
  <article class="card">
    <img
      v-if="car.image"
      :src="car.image"
      :alt="`${car.brand} ${car.model}`"
      class="photo"
    />
    <div v-else class="photo placeholder" aria-hidden="true">🚗</div>
    <span class="plate">{{ car.plate }}</span>
    <h2>
      <RouterLink :to="`/cars/${car.id}`" class="title">
        {{ car.brand }} {{ car.model }}
      </RouterLink>
    </h2>
    <p class="meta">{{ car.year }} · {{ car.fuel }}</p>
    <p class="km">{{ car.odometer.toLocaleString('sk-SK') }} km</p>
    <button class="btn danger" @click="emit('remove', car.id)">Odstrániť</button>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition:
    transform 0.15s,
    box-shadow 0.15s,
    border-color 0.15s;
}
.card:hover,
.card:focus-within {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  border-color: var(--mark);
}
.photo {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 6px;
}
.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  background: var(--bg);
}
.plate {
  align-self: flex-start;
  border: 2px solid var(--ink);
  border-radius: 5px;
  padding: 0 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.title {
  color: inherit;
  text-decoration: none;
}
.title::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
}
.title:focus-visible::after {
  outline: 3px solid var(--mark);
  outline-offset: 2px;
}
.meta {
  margin: 0;
  color: var(--muted);
}
.km {
  margin: 0 0 8px;
  font-size: 1.4rem;
  font-weight: 700;
}
.btn {
  position: relative;
  z-index: 1;
}
</style>