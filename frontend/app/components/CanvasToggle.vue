<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'icon' | 'row' }>(), { variant: 'icon' })

const canvas = useCanvasStore()
</script>

<template>
  <button
    v-if="variant === 'icon'"
    type="button"
    class="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[var(--color-ink-soft)]"
    style="border-color: var(--color-rule); background: var(--color-surface); color: var(--color-ink-soft);"
    :aria-label="canvas.isDark ? 'Switch to gallery light mode' : 'Switch to obsidian mode'"
    @click="canvas.toggle()"
  >
    <Icon :name="canvas.isDark ? 'lucide:sun' : 'lucide:moon'" size="16" />
  </button>

  <button
    v-else
    type="button"
    class="flex w-full items-center justify-between border px-3.5 py-2.5 transition-colors hover:border-[var(--color-ink-soft)]"
    style="border-color: var(--color-rule); background: var(--color-canvas); color: var(--color-ink);"
    @click="canvas.toggle()"
  >
    <span class="fm inline-flex items-center gap-2 uppercase" style="font-size: 10px; letter-spacing: 0.22em;">
      <Icon :name="canvas.isDark ? 'lucide:moon' : 'lucide:sun'" size="14" />
      {{ canvas.isDark ? 'Obsidian' : 'Gallery' }}
    </span>
    <span
      class="relative inline-flex h-4 w-8 items-center border"
      style="border-color: var(--color-rule-strong); background: var(--color-surface-2);"
    >
      <span
        class="absolute h-2.5 w-2.5 transition-transform"
        :style="{
          background: 'var(--color-accent)',
          transform: canvas.isDark ? 'translateX(17px)' : 'translateX(3px)',
        }"
      />
    </span>
  </button>
</template>
