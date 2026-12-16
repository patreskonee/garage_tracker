import { defineStore } from 'pinia'
import { computed } from 'vue'
import { usePersistentRef } from '../composables/usePersistentRef'

export const useCarsStore = defineStore('cars', () => {
  const base = import.meta.env.BASE_URL

  const cars = usePersistentRef('garage-cars', [
    { id: 1, brand: 'Škoda', model: 'Octavia', plate: 'NR 123AB', year: 2017, fuel: 'Nafta', odometer: 142300, image: `${base}images/cars/octavia.jpg`,},
    { id: 2, brand: 'Suzuki', model: 'Swift', plate: 'NR 456CD', year: 2020, fuel: 'Benzín', odometer: 32070, image: `${base}images/cars/swift.jpg`,},
  ])

  const count = computed(() => cars.value.length)

  const totalKm = computed(() =>
    cars.value.reduce((sum, car) => sum + car.odometer, 0),
  )

  function addCar(car) {
    const id = cars.value.length ? Math.max(...cars.value.map((c) => c.id)) + 1 : 1
    cars.value.push({ id, ...car })
  }

  function removeCar(id) {
    cars.value = cars.value.filter((c) => c.id !== id)
  }

  function updateOdometer(id, km) {
    const car = cars.value.find((c) => c.id === id)
    if (car && km > car.odometer) car.odometer = km
  }

  return { cars, count, totalKm, addCar, removeCar, updateOdometer }
})