import { defineStore } from 'pinia'
import { usePersistentRef } from '../composables/usePersistentRef'

export const useFuelStore = defineStore('fuel', () => {
  const entries = usePersistentRef('garage-fuel', [
    { id: 1, carId: 1, date: '2026-10-18', km: 141500, liters: 40, price: 1.52 },
    { id: 2, carId: 1, date: '2026-11-02', km: 142300, liters: 36, price: 1.49 },
    { id: 3, carId: 1, date: '2026-11-20', km: 143000, liters: 33, price: 1.47 },
    { id: 4, carId: 1, date: '2026-12-05', km: 143800, liters: 38, price: 1.51 },
    { id: 5, carId: 2, date: '2026-10-09', km: 31520, liters: 28, price: 1.6 },
    { id: 6, carId: 2, date: '2026-11-01', km: 32070, liters: 30, price: 1.55 },
    { id: 7, carId: 2, date: '2026-12-02', km: 32600, liters: 29, price: 1.53 },
  ])

  function addEntry(entry) {
    const id = entries.value.length ? Math.max(...entries.value.map((e) => e.id)) + 1 : 1
    entries.value.push({ id, ...entry })
  }

  function removeEntry(id) {
    entries.value = entries.value.filter((e) => e.id !== id)
  }

  // záznamy auta zoradené podľa km, s prepočítanou spotrebou a cenou
  function entriesForCar(carId) {
    const list = entries.value
      .filter((e) => e.carId === carId)
      .sort((a, b) => a.km - b.km)
    return list.map((e, i) => {
      const prev = list[i - 1]
      const consumption =
        prev && e.km > prev.km ? (e.liters / (e.km - prev.km)) * 100 : null
      return { ...e, cost: e.liters * e.price, consumption }
    })
  }

  function averageConsumption(carId) {
    const values = entriesForCar(carId)
      .map((e) => e.consumption)
      .filter((v) => v !== null)
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
  }

  function totalCost(carId) {
    return entriesForCar(carId).reduce((sum, e) => sum + e.cost, 0)
  }

  function monthCost(carId) {
    const month = new Date().toISOString().slice(0, 7)
    return entriesForCar(carId)
      .filter((e) => e.date.startsWith(month))
      .reduce((sum, e) => sum + e.cost, 0)
  }

  // náklady na palivo po mesiacoch pre jedno auto
  function monthlyCosts(carId) {
    const byMonth = {}
    entriesForCar(carId).forEach((e) => {
      const key = e.date.slice(0, 7)
      byMonth[key] = (byMonth[key] || 0) + e.cost
    })
    return Object.keys(byMonth)
      .sort()
      .map((key) => ({
        label: `${key.slice(5)}/${key.slice(2, 4)}`,
        value: byMonth[key],
      }))
  }

  return {
    entries,
    addEntry,
    removeEntry,
    entriesForCar,
    averageConsumption,
    totalCost,
    monthCost,
    monthlyCosts,
  }
})