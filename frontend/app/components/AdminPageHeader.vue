<script setup lang="ts">
// Every admin screen opens with a Fredoka H1 + italic bilingual sub-line, with
// room for a right-aligned action/metric via the #actions slot.
defineProps<{ title: string; sub?: string }>()
</script>

<template>
  <div class="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-6" style="border-color: var(--color-rule);">
    <div class="min-w-0">
      <h1 class="fd uppercase" style="font-size: clamp(26px, 3.6vw, 36px); line-height: 1.1; letter-spacing: 0.08em; color: var(--color-ink);">{{ title }}</h1>
      <p v-if="sub" class="fi mt-2" style="font-size: 18px; color: var(--color-ink-soft);">{{ sub }}</p>
    </div>
    <slot name="actions" />
  </div>
</template>
