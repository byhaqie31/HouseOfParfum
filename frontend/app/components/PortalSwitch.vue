<script setup lang="ts">
defineProps<{ current: 'app' | 'admin' }>()

const segments = [
  { key: 'app', label: 'Vanity', icon: 'lucide:sparkles', to: '/user/today' },
  { key: 'admin', label: 'Admin', icon: 'lucide:layout-dashboard', to: '/admin' },
] as const
</script>

<template>
  <div
    class="relative grid grid-cols-2 border"
    style="background: var(--color-canvas); border-color: var(--color-rule);"
    role="tablist"
    aria-label="Switch portal"
  >
    <NuxtLink
      v-for="s in segments"
      :key="s.key"
      :to="s.to"
      class="portal-seg flex items-center justify-center gap-1.5 py-2 fm uppercase"
      :class="{ 'portal-seg--on': current === s.key }"
      style="font-size: 9.5px; letter-spacing: 0.2em;"
      :style="current === s.key
        ? { background: 'var(--color-surface-2)', color: 'var(--color-accent)' }
        : undefined"
      :aria-current="current === s.key ? 'page' : undefined"
    >
      <Icon :name="s.icon" size="13" />
      {{ s.label }}
    </NuxtLink>
  </div>
</template>

<style scoped>
.portal-seg {
  color: var(--color-ink-mute);
  transition: color 0.18s ease, background-color 0.18s ease;
}

.portal-seg:first-child {
  border-right: 1px solid var(--color-rule);
}

.portal-seg:not(.portal-seg--on):hover {
  color: var(--color-ink);
}
</style>
