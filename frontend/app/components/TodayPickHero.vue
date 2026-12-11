<script setup lang="ts">
import type { WardrobeItem } from '~/stores/wardrobe'

const props = defineProps<{ item: WardrobeItem; size?: 'default' | 'large' }>()
const emit = defineEmits<{ open: [item: WardrobeItem]; log: [item: WardrobeItem] }>()

const { worldFor } = useScentWorld()
const world = worldFor(() => props.item.family ?? 'woody', () => props.item.id + props.item.name)

const nameSize = computed(() => (props.size === 'large' ? 'clamp(30px, 4.2vw, 48px)' : 'clamp(26px, 6vw, 34px)'))
</script>

<template>
  <div
    class="pick-stage relative cursor-pointer overflow-hidden border p-7 md:p-10"
    style="border-color: var(--color-rule-strong); background: var(--color-surface);"
    @click="emit('open', item)"
  >
    <!-- Subtle atmospheric radial scent aura in top-right -->
    <div
      class="pointer-events-none absolute inset-0"
      :style="{
        background: `radial-gradient(ellipse 60% 70% at 88% 18%, color-mix(in oklab, ${world.c1} 22%, transparent) 0%, transparent 70%)`,
      }"
      aria-hidden="true"
    />

    <!-- Crisp 1px architectural left accent hairline -->
    <div
      class="pointer-events-none absolute inset-y-0 left-0 w-0.5"
      :style="{ background: world.accent }"
      aria-hidden="true"
    />

    <div class="relative z-10 flex items-start justify-between gap-6">
      <div class="min-w-0">
        <div class="kicker" style="color: var(--color-accent);">
          TODAY'S PICK &middot; {{ item.brand }}
        </div>
        <h2
          class="fd mt-3 leading-[1.08]"
          :style="{ fontSize: nameSize, color: 'var(--color-ink)', letterSpacing: '0.04em' }"
        >
          {{ item.name }}
        </h2>
        <p
          v-if="item.tagline"
          class="fi mt-3"
          style="font-size: 19px; line-height: 1.45; color: var(--color-ink-soft); max-width: 38ch;"
        >
          {{ item.tagline }}
        </p>
      </div>

      <div
        class="hidden shrink-0 items-center justify-center border p-4 sm:flex"
        style="border-color: var(--color-rule); background: var(--color-canvas);"
      >
        <ScentFlacon :world="world" :size="size === 'large' ? 66 : 52" />
      </div>
    </div>

    <!-- Family & concentration telemetry row -->
    <div
      class="relative z-10 mt-6 flex flex-wrap items-center gap-3 border-t pt-5"
      style="border-color: var(--color-rule);"
    >
      <span
        class="inline-block rounded-full"
        :style="{ width: '8px', height: '8px', background: world.c1 }"
      />
      <span class="fm uppercase" style="font-size: 10.5px; letter-spacing: 0.24em; color: var(--color-ink);">
        {{ world.family.label }}
      </span>
      <span v-if="item.concentration" style="color: var(--color-ink-mute);">/</span>
      <span v-if="item.concentration" class="fm uppercase" style="font-size: 10.5px; letter-spacing: 0.2em; color: var(--color-ink-mute);">
        {{ item.concentration }}
      </span>
    </div>

    <div class="relative z-10 mt-6 flex flex-wrap items-center gap-4">
      <button
        type="button"
        class="hop-cta flex-1"
        @click.stop="emit('log', item)"
      >
        <Icon name="lucide:spray-can" size="15" />
        <span>Spray on and log</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.pick-stage {
  transition: border-color 0.25s ease;
}

.pick-stage:hover {
  border-color: var(--color-accent);
}
</style>
