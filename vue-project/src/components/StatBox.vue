<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  unit: { type: String, default: '' },
})
</script>

<template>
  <div class="stat">
    <div class="value">{{ value }} <span v-if="unit" class="unit">{{ unit }}</span></div>
    <div class="label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 16px;
}
.value {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
}
.unit {
  font-size: 1rem;
  color: var(--muted);
}
.label {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>