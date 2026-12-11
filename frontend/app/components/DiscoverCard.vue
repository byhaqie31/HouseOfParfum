<script setup lang="ts">
import { scentWorld, bottleSeed, type ScentFamilyKey } from '~/utils/scent'
import { deriveFamily } from '~/utils/scentFamily'

interface DiscoverPerfume {
  id: number
  brand: string
  name: string
  main_accord?: string | null
  rating?: number | null
  family?: ScentFamilyKey | null
}

const props = defineProps<{ perfume: DiscoverPerfume }>()

const { isDark } = useScentWorld()

function splitAccords(raw?: string | null): string[] {
  return (raw ?? '').split(',').map((s) => s.trim()).filter(Boolean)
}

const accords = computed(() => splitAccords(props.perfume.main_accord))

const family = computed<ScentFamilyKey>(
  () => props.perfume.family ?? deriveFamily(accords.value),
)
const world = computed(() =>
  scentWorld(family.value, bottleSeed(String(props.perfume.id), props.perfume.name), isDark.value),
)
</script>

<template>
  <NuxtLink
    :to="`/user/perfume/${perfume.id}`"
    class="discover-card group block border p-4"
    style="border-color: var(--color-rule); background: var(--color-surface);"
  >
    <!-- Obsidian museum showcase frame with subtle radial scent aura -->
    <div
      class="relative flex aspect-3/4 items-center justify-center overflow-hidden border"
      style="border-color: var(--color-rule); background: var(--color-canvas);"
    >
      <div
        class="pointer-events-none absolute inset-0"
        :style="{
          background: `radial-gradient(ellipse 75% 75% at 50% 42%, color-mix(in oklab, ${world.c1} 24%, transparent) 0%, transparent 72%)`,
        }"
        aria-hidden="true"
      />

      <!-- Architectural family tag -->
      <span
        class="absolute left-3 top-3 inline-flex items-center gap-1.5 border px-2.5 py-1"
        style="border-color: var(--color-rule); background: color-mix(in oklab, var(--color-canvas) 82%, transparent); backdrop-filter: blur(8px);"
      >
        <span class="inline-block rounded-full" :style="{ width: '6px', height: '6px', background: world.c1 }" />
        <span class="fm uppercase" style="font-size: 8.5px; letter-spacing: 0.2em; color: var(--color-ink);">
          {{ world.family.label }}
        </span>
      </span>

      <ScentFlacon :world="world" :size="68" class="relative z-10 transition-transform duration-500 group-hover:scale-105" />
    </div>

    <!-- Meta -->
    <p class="mt-4 fm uppercase" style="font-size: 9.5px; letter-spacing: 0.22em; color: var(--color-accent);">
      {{ perfume.brand }}
    </p>
    <h3 class="mt-1 fd line-clamp-2" style="font-size: 18px; line-height: 1.25; min-height: 2.5em; color: var(--color-ink);">
      {{ perfume.name }}
    </h3>

    <p v-if="accords.length" class="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
      <template v-for="(a, i) in accords.slice(0, 3)" :key="a">
        <span v-if="i" style="color: var(--color-ink-mute); font-size: 9px;">·</span>
        <span class="fm uppercase" style="font-size: 9px; letter-spacing: 0.14em; color: var(--color-ink-mute);">{{ a }}</span>
      </template>
    </p>

    <div class="mt-4 flex items-center justify-between gap-3 border-t pt-3" style="border-color: var(--color-rule);">
      <span
        class="view-link fm uppercase"
        style="font-size: 9.5px; letter-spacing: 0.22em; color: var(--color-ink-soft);"
      >
        Inspect &rarr;
      </span>
      <span v-if="perfume.rating != null" class="fm whitespace-nowrap" style="font-size: 11px; color: var(--color-accent);">
        ★ {{ perfume.rating }}
      </span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.discover-card {
  transition: background-color 0.22s ease, border-color 0.22s ease;
}

.discover-card:hover {
  background: var(--color-surface-2) !important;
  border-color: var(--color-rule-strong) !important;
}

.discover-card:hover .view-link {
  color: var(--color-accent) !important;
}
</style>
