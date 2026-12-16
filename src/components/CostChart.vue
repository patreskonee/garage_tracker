<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true },
})

const barWidth = 44
const gap = 26
const chartHeight = 150

const max = computed(() => Math.max(...props.data.map((d) => d.value), 1))
const width = computed(() => props.data.length * (barWidth + gap) + gap)

const bars = computed(() =>
  props.data.map((d, i) => {
    const h = Math.round((chartHeight * d.value) / max.value)
    return {
      label: d.label,
      value: Math.round(d.value),
      x: gap + i * (barWidth + gap),
      y: 20 + chartHeight - h,
      h,
    }
  }),
)
</script>

<template>
  <div class="wrap">
    <svg
      :viewBox="`0 0 ${width} ${chartHeight + 50}`"
      :style="{ minWidth: width + 'px' }"
      role="img"
      aria-label="Stĺpcový graf mesačných nákladov na palivo"
    >
      <g v-for="bar in bars" :key="bar.label">
        <rect :x="bar.x" :y="bar.y" :width="barWidth" :height="bar.h" rx="4" class="bar" />
        <text :x="bar.x + barWidth / 2" :y="bar.y - 6" text-anchor="middle" class="value">
          {{ bar.value }} €
        </text>
        <text
          :x="bar.x + barWidth / 2"
          :y="chartHeight + 40"
          text-anchor="middle"
          class="label"
        >
          {{ bar.label }}
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.wrap {
  overflow-x: auto;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px;
}
svg {
  width: 100%;
  height: auto;
}
.bar {
  fill: var(--mark);
}
.value {
  font-size: 13px;
  fill: var(--ink);
}
.label {
  font-size: 13px;
  fill: var(--muted);
}
</style>