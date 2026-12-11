<script setup>
defineProps({
  car: { type: Object, required: true },
})
const emit = defineEmits(['remove'])
</script>

<template>
  <article class="card">
    <span class="plate">{{ car.plate }}</span>
    <h2>{{ car.brand }} {{ car.model }}</h2>
    <p class="meta">{{ car.year }} · {{ car.fuel }}</p>
    <p class="km">{{ car.odometer.toLocaleString('sk-SK') }} km</p>
    <button class="btn danger" @click="emit('remove', car.id)">Odstrániť</button>
  </article>
</template>

<style scoped>
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.plate {
  align-self: flex-start;
  border: 2px solid var(--ink);
  border-radius: 5px;
  padding: 0 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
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
</style>