<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const emptyForm = () => ({
  brand: '',
  model: '',
  plate: '',
  year: new Date().getFullYear(),
  fuel: 'Benzín',
  odometer: 0,
  image: '',
})

const form = ref(emptyForm())
const error = ref('')
const fileInput = ref(null)

function onFile(event) {
  const file = event.target.files[0]
  if (!file) return
  if (file.size > 1.5 * 1024 * 1024) {
    error.value = 'Fotka je príliš veľká (max 1,5 MB).'
    event.target.value = ''
    return
  }
  error.value = ''
  const reader = new FileReader()
  reader.onload = () => {
    form.value.image = reader.result
  }
  reader.readAsDataURL(file)
}

function submit() {
  if (!form.value.brand.trim() || !form.value.model.trim() || !form.value.plate.trim()) {
    error.value = 'Vyplň značku, model a ŠPZ.'
    return
  }
  emit('add', { ...form.value })
  form.value = emptyForm()
  error.value = ''
  if (fileInput.value) fileInput.value.value = ''
}
</script>

<template>
  <form class="form" @submit.prevent="submit">
    <label>Značka<input v-model="form.brand" type="text" /></label>
    <label>Model<input v-model="form.model" type="text" /></label>
    <label>ŠPZ<input v-model="form.plate" type="text" /></label>
    <label>Rok<input v-model.number="form.year" type="number" /></label>
    <label>
      Palivo
      <select v-model="form.fuel">
        <option>Benzín</option>
        <option>Nafta</option>
        <option>LPG</option>
        <option>Hybrid</option>
        <option>Elektro</option>
      </select>
    </label>
    <label>Stav km<input v-model.number="form.odometer" type="number" min="0" /></label>
    <label>
      Fotka
      <input ref="fileInput" type="file" accept="image/*" @change="onFile" />
    </label>
    <button class="btn" type="submit">Pridať vozidlo</button>
  </form>
  <p v-if="error" class="error" role="alert">{{ error }}</p>
</template>