<script setup lang="ts">
import type { ScentWorld } from '~/utils/scent'

const props = withDefaults(defineProps<{
  active?: boolean
  world?: ScentWorld | null
  as?: 'button' | 'span'
}>(), {
  active: false,
  world: null,
  as: 'button',
})

const style = computed(() => {
  if (!props.active) {
    return {
      background: 'transparent',
      color: 'var(--color-ink-soft)',
      border: '1px solid var(--color-rule)',
    }
  }
  return {
    background: 'var(--color-surface-2)',
    color: 'var(--color-accent)',
    border: '1px solid var(--color-accent)',
  }
})
</script>

<template>
  <component
    :is="as"
    class="fm inline-flex items-center whitespace-nowrap uppercase"
    :type="as === 'button' ? 'button' : undefined"
    :style="{
      padding: '8px 14px',
      fontSize: '10px',
      letterSpacing: '0.2em',
      ...style,
      cursor: as === 'button' ? 'pointer' : 'default',
    }"
  >
    <slot />
  </component>
</template>
