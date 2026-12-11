<script setup lang="ts">
import { familyOfTheHour } from '~/utils/wear'

definePageMeta({ layout: 'app', middleware: 'auth' })
useHead({ title: 'Your shelf' })

const wardrobe = useWardrobeStore()
const logStore = useLogStore()
const { worldFor } = useScentWorld()
const houseWorld = worldFor(() => familyOfTheHour())

function openBottle(id: string) { navigateTo(`/user/wardrobe/${id}`) }
</script>

<template>
  <div>
    <header class="mb-8 flex items-end justify-between gap-4 border-b pb-6" style="border-color: var(--color-rule);">
      <div>
        <div class="kicker">Your vanity</div>
        <h1 class="fd mt-2 uppercase" style="font-size: clamp(28px, 4.5vw, 42px); line-height: 1.08; letter-spacing: 0.1em;">
          Your shelf
        </h1>
        <p v-if="wardrobe.count" class="fm mt-2 uppercase" style="font-size: 10.5px; letter-spacing: 0.22em; color: var(--color-ink-mute);">
          {{ wardrobe.count }} {{ wardrobe.count === 1 ? 'bottle' : 'bottles' }} indexed
        </p>
      </div>
      <NuxtLink to="/user/wardrobe/add" class="hop-cta hidden sm:inline-flex">
        <Icon name="lucide:plus" size="15" />
        <span>Add a bottle</span>
      </NuxtLink>
    </header>

    <!-- populated shelf -->
    <section v-if="wardrobe.count">
      <p class="fb mb-4 hidden italic lg:block" style="font-size: 12px; color: var(--color-ink-mute);">Hover a bottle to log a wear. On a phone, swipe it left.</p>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <ShelfCard
          v-for="item in wardrobe.items"
          :key="item.id"
          :item="item"
          @open="openBottle($event.id)"
          @log="logStore.start($event)"
        />
      </div>
    </section>

    <!-- empty state -->
    <section v-else class="mx-auto mt-14 max-w-md border p-12 text-center" style="border-color: var(--color-rule); background: var(--color-surface);">
      <div
        class="mx-auto flex h-36 w-36 items-center justify-center border"
        style="border-color: var(--color-rule); background: var(--color-canvas);"
      >
        <ScentFlacon :world="houseWorld" :size="76" />
      </div>
      <h2 class="fd mt-8" style="font-size: 28px;">Your shelf is bare.</h2>
      <p class="fi mt-2" style="font-size: 18px; color: var(--color-ink-soft);">Begin with the bottle you reached for today.</p>
      <NuxtLink to="/user/wardrobe/add" class="hop-cta mt-8">
        <span>Add your first bottle</span>
        <Icon name="lucide:arrow-right" size="15" />
      </NuxtLink>
    </section>
  </div>
</template>
