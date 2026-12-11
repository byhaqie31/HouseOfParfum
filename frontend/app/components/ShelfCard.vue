<script setup lang="ts">
import type { WardrobeItem } from '~/stores/wardrobe'

const props = defineProps<{ item: WardrobeItem }>()
const emit = defineEmits<{ open: [item: WardrobeItem]; log: [item: WardrobeItem] }>()

const journal = useJournalStore()
const { worldFor } = useScentWorld()

const world = worldFor(() => props.item.family ?? 'woody', () => props.item.id + props.item.name)
const wears = computed(() => journal.wearCount(props.item.id))
const lastWorn = computed(() => journal.lastWornAt(props.item.id))

// ── Swipe-to-log (mobile / pointer) ────────────────────────────────────────
const THRESHOLD = 78
const dragX = ref(0)
const dragging = ref(false)
let startX = 0
let pointerId: number | null = null
let moved = false

function onDown(e: PointerEvent) {
  if (e.pointerType === 'mouse') return
  startX = e.clientX
  pointerId = e.pointerId
  dragging.value = true
  moved = false
}
function onMove(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== pointerId) return
  const dx = e.clientX - startX
  if (Math.abs(dx) > 4) moved = true
  dragX.value = Math.max(-110, Math.min(0, dx))
}
function onUp(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== pointerId) return
  dragging.value = false
  pointerId = null
  if (dragX.value <= -THRESHOLD) {
    emit('log', props.item)
  }
  dragX.value = 0
}

function onClick() {
  if (moved) return
  emit('open', props.item)
}
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- action layer revealed by a left swipe -->
    <div
      class="absolute inset-0 flex items-center justify-end pr-6"
      style="background: var(--color-surface-2); color: var(--color-accent);"
      aria-hidden="true"
    >
      <span class="inline-flex items-center gap-2 fm uppercase" style="font-size: 10.5px; letter-spacing: 0.22em;">
        <Icon name="lucide:spray-can" size="15" /> Log
      </span>
    </div>

    <!-- Architectural bottle card -->
    <div
      class="shelf-card group relative cursor-pointer border p-5"
      :class="dragging ? '' : 'transition-all duration-250 ease-out'"
      :style="{
        transform: `translateX(${dragX}px)`,
        background: 'var(--color-surface)',
        borderColor: 'var(--color-rule)',
      }"
      role="button"
      tabindex="0"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @click="onClick"
      @keydown.enter="emit('open', item)"
    >
      <div class="flex items-start justify-between">
        <div class="flex items-center gap-2">
          <ScentOrb :world="world" :size="10" />
          <span class="fm uppercase" style="font-size: 9px; letter-spacing: 0.22em; color: var(--color-ink-mute);">
            {{ world.family.label }}
          </span>
        </div>
        <ScentFlacon :world="world" :size="36" :glow="false" />
      </div>

      <div class="mt-4">
        <div class="kicker" style="font-size: 9.5px; letter-spacing: 0.22em;">{{ item.brand }}</div>
        <h3 class="fd mt-1 leading-snug" style="font-size: 19px; color: var(--color-ink);">{{ item.name }}</h3>
        <p
          v-if="item.tagline"
          class="fi mt-1.5 line-clamp-2"
          style="font-size: 14px; color: var(--color-ink-soft);"
        >{{ item.tagline }}</p>
      </div>

      <div class="mt-5 flex items-center justify-between border-t pt-3.5" style="border-color: var(--color-rule);">
        <span class="fm uppercase" style="font-size: 10px; letter-spacing: 0.2em; color: var(--color-ink-mute);">
          {{ wears }} {{ wears === 1 ? 'wear' : 'wears' }}
        </span>

        <button
          type="button"
          class="shelf-log-btn hidden items-center gap-1.5 border px-3 py-1.5 md:inline-flex"
          @click.stop="emit('log', item)"
        >
          <Icon name="lucide:spray-can" size="12" />
          <span class="fm uppercase" style="font-size: 9.5px; letter-spacing: 0.22em;">Log</span>
        </button>

        <span
          class="fm uppercase md:hidden"
          style="font-size: 9.5px; letter-spacing: 0.16em;"
          :style="{ color: lastWorn ? 'var(--color-accent)' : 'var(--color-ink-mute)' }"
        >{{ lastWorn ? relativeDay(lastWorn) : 'Unworn' }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shelf-card:hover {
  background: var(--color-surface-2) !important;
  border-color: var(--color-rule-strong) !important;
}

.shelf-log-btn {
  border-color: var(--color-rule-strong);
  color: var(--color-ink);
  background: transparent;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.shelf-log-btn:hover {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: var(--color-canvas);
}
</style>
