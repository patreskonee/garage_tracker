<script setup>
defineProps({
  entries: { type: Array, required: true },
})
const emit = defineEmits(['remove'])

const fmt = (n, d = 1) =>
  n.toLocaleString('sk-SK', { minimumFractionDigits: d, maximumFractionDigits: d })
</script>

<template>
  <div class="wrap">
    <table>
      <thead>
        <tr>
          <th>Dátum</th>
          <th>Km</th>
          <th>Litre</th>
          <th>€/l</th>
          <th>Spolu</th>
          <th>l/100 km</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="e in entries" :key="e.id">
          <td>{{ new Date(e.date).toLocaleDateString('sk-SK') }}</td>
          <td>{{ e.km.toLocaleString('sk-SK') }}</td>
          <td>{{ fmt(e.liters) }}</td>
          <td>{{ fmt(e.price, 2) }}</td>
          <td>{{ fmt(e.cost, 2) }} €</td>
          <td>{{ e.consumption === null ? '–' : fmt(e.consumption) }}</td>
          <td><button class="btn danger" @click="emit('remove', e.id)">Zmazať</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: var(--surface);
  border: 1px solid var(--line);
}
th,
td {
  padding: 9px 12px;
  text-align: left;
  border-bottom: 1px solid var(--line);
}
th {
  background: var(--bg);
  color: var(--muted);
  font-size: 0.9rem;
}
</style>