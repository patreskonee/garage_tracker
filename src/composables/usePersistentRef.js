import { ref, watch } from 'vue'

export function usePersistentRef(key, defaultValue) {
  let initial = defaultValue
  try {
    const saved = localStorage.getItem(key)
    if (saved) initial = JSON.parse(saved)
  } catch {
  }

  const data = ref(initial)

  watch(
    data,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
      }
    },
    { deep: true },
  )

  return data
}