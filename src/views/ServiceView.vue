<script setup>
import { ref, computed } from 'vue'
import { useCarsStore } from '../stores/cars'
import { useServiceStore } from '../stores/service'
import ServiceItem from '../components/ServiceItem.vue'

const carsStore = useCarsStore()
const serviceStore = useServiceStore()

const carId = ref(carsStore.cars[0]?.id ?? null)
const car = computed(() => carsStore.cars.find((c) => c.id === carId.value))
const odometer = computed(() => car.value?.odometer ?? 0)
const list = computed(() => serviceStore.itemsForCar(carId.value))

const title = ref('')
const type = ref('date')
const dueDate = ref('')
const dueKm = ref(null)
const error = ref('')

function add() {
  if (!title.value.trim()) {
    error.value = 'Zadaj názov pripomienky.'
    return
  }
  if (type.value === 'date' && !dueDate.value) {
    error.value = 'Vyber termín.'
    return
  }
  if (type.value === 'km' && !dueKm.value) {
    error.value = 'Zadaj počet km.'
    return
  }
  serviceStore.addItem({
    carId: carId.value,
    title: title.value.trim(),
    type: type.value,
    ...(type.value === 'date' ? { dueDate: dueDate.value } : { dueKm: dueKm.value }),
  })
  title.value = ''
  dueDate.value = ''
  dueKm.value = null
  error.value = ''
}
</script>

<template>
  <h1>Servis a termíny</h1>
  <p class="sub">Farba ukazuje, ako sa blíži termín alebo kilometre.</p>

  <p v-if="carsStore.cars.length === 0" class="empty">
    Najprv pridaj vozidlo na stránke Vozidlá.
  </p>

  <template v-else>
    <div class="toolbar">
      <select v-model.number="carId" aria-label="Vozidlo">
        <option v-for="c in carsStore.cars" :key="c.id" :value="c.id">
          {{ c.brand }} {{ c.model }} ({{ c.plate }})
        </option>
      </select>
    </div>

    <form class="form" @submit.prevent="add">
      <label>Názov<input v-model="title" type="text" /></label>
      <label>
        Typ
        <select v-model="type">
          <option value="date">Podľa dátumu</option>
          <option value="km">Podľa kilometrov</option>
        </select>
      </label>
      <label v-if="type === 'date'">Termín<input v-model="dueDate" type="date" /></label>
      <label v-else>Pri stave km<input v-model.number="dueKm" type="number" min="0" /></label>
      <button class="btn" type="submit">Pridať pripomienku</button>
    </form>
    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <p v-if="list.length === 0" class="empty">Žiadne pripomienky pre toto vozidlo.</p>
    <div v-else class="box">
      <ServiceItem
        v-for="item in list"
        :key="item.id"
        :item="item"
        :status="serviceStore.statusOf(item, odometer)"
        @remove="serviceStore.removeItem"
      />
    </div>
  </template>
</template>

<style scoped>
.sub {
  color: var(--muted);
  margin: 0 0 18px;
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