<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: { type: Object, required: true },
  status: { type: Object, required: true },
  removable: { type: Boolean, default: true },
})
const emit = defineEmits(['remove'])

const detail = computed(() =>
  props.item.type === 'date'
    ? 'Termín: ' + new Date(props.item.dueDate).toLocaleDateString('sk-SK')
    : 'Pri ' + props.item.dueKm.toLocaleString('sk-SK') + ' km',
)
</script>

<template>
  <div class="row">
    <span>
      <strong>{{ item.title }}</strong><br />
      <span class="detail">{{ detail }}</span>
    </span>
    <span class="right">
      <span class="pill" :class="status.level">{{ status.text }}</span>
      <button v-if="removable" class="btn danger" @click="emit('remove', item.id)">
        Zmazať
      </button>
    </span>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
}
.detail {
  color: var(--muted);
  font-size: 0.9rem;
}
.right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pill {
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 0.88rem;
  font-weight: 600;
  color: #fff;
}
.ok {
  background: var(--ok);
}
.warn {
  background: var(--warn);
}
.bad {
  background: var(--danger);
}
</style>