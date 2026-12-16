import { defineStore } from 'pinia'
import { usePersistentRef } from '../composables/usePersistentRef'

export const useServiceStore = defineStore('service', () => {
  const items = usePersistentRef('garage-service', [
    { id: 1, carId: 1, title: 'STK a emisná kontrola', type: 'date', dueDate: '2027-03-15' },
    { id: 2, carId: 1, title: 'Povinné zmluvné poistenie', type: 'date', dueDate: '2026-12-24' },
    { id: 3, carId: 1, title: 'Výmena oleja', type: 'km', dueKm: 144000 },
    { id: 4, carId: 2, title: 'Výmena pneumatík', type: 'date', dueDate: '2026-12-10' },
    { id: 5, carId: 2, title: 'Servisná prehliadka', type: 'km', dueKm: 35000 },
  ])

  function addItem(item) {
    const id = items.value.length ? Math.max(...items.value.map((i) => i.id)) + 1 : 1
    items.value.push({ id, ...item })
  }

  function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }

  function itemsForCar(carId) {
    return items.value.filter((i) => i.carId === carId)
  }

  // level: 'ok' | 'warn' | 'bad'
  function statusOf(item, odometer) {
    if (item.type === 'date') {
      const days = Math.ceil((new Date(item.dueDate) - new Date()) / 86400000)
      if (days < 0) return { text: `Po termíne o ${-days} d`, level: 'bad' }
      return { text: `Za ${days} d`, level: days < 30 ? 'warn' : 'ok' }
    }
    const left = item.dueKm - odometer
    if (left <= 0) return { text: 'Treba teraz', level: 'bad' }
    return { text: `Za ${left.toLocaleString('sk-SK')} km`, level: left < 1000 ? 'warn' : 'ok' }
  }

  return { items, addItem, removeItem, itemsForCar, statusOf }
})