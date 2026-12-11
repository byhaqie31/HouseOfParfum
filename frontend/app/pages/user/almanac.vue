<template>
  <div>
    <div class="mx-auto max-w-5xl">
      <header class="text-center">
        <div class="kicker" style="font-size: 11px;">A reference volume</div>
        <p class="fb mt-3 italic" style="font-size: 14px; color: var(--color-ink-soft);">
          Click or drag a corner to turn the page.
        </p>
      </header>

      <ClientOnly>
        <AlmanacBook v-if="chapters.length" :chapters="chapters" />
        <template #fallback>
          <div class="text-center font-mono text-[11px] uppercase tracking-[0.24em] text-ink-mute py-32">
            Binding the book…
          </div>
        </template>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PERFUME_FAQ } from '~/data/perfume-faq'
import type { FaqChapter } from '~/data/perfume-faq'

definePageMeta({ layout: 'app', middleware: 'auth' })

useHead({
  title: 'The Almanac — House of Parfum',
  meta: [
    {
      name: 'description',
      content: 'A field guide to perfume: how it is made, how it wears, how to choose. A reference volume from House of Parfum.',
    },
  ],
})

const api = useApi()
const chapters = ref<FaqChapter[]>([])

onMounted(async () => {
  try {
    const res = await api.get('/almanac')
    const raw = Array.isArray(res) ? res : (res.data ?? [])
    chapters.value = raw.map((ch: any) => ({
      id: ch.slug ?? String(ch.id),
      number: ch.number,
      title: ch.title,
      intro: ch.intro,
      entries: (ch.entries ?? []).map((e: any) => ({
        q: e.q ?? e.question ?? '',
        a: e.a ?? e.answer ?? '',
      })),
    }))
    if (!chapters.value.length) throw new Error('empty')
  }
  catch {
    chapters.value = PERFUME_FAQ
  }
})
</script>
