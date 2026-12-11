<template>
  <div class="almanac-book-wrap">
    <!-- Top toolbar (Home / Contents on left · Sound toggle on right) -->
    <div class="book-toolbar">
      <div class="book-toolbar-left">
        <button
          type="button"
          class="book-btn book-btn-nav book-btn-icon"
          :class="{ 'is-shown': currentPage > 0 }"
          aria-label="Back to cover"
          @click="goToCover"
        >
          <Icon name="lucide:home" size="14" />
        </button>
        <span
          class="book-toolbar-divider fm"
          :class="{ 'is-shown': currentPage > 0 }"
          style="color: var(--color-accent);"
          aria-hidden="true"
        >/</span>
        <button
          type="button"
          class="book-btn book-btn-nav fm"
          :class="{ 'is-shown': currentPage > 0 }"
          :disabled="currentPage === TOC_PAGE"
          @click="goToTOC"
        >
          Contents
        </button>
      </div>

      <button
        type="button"
        class="book-btn book-btn-sound fm"
        :aria-label="soundEnabled ? 'Mute page turn sound' : 'Enable page turn sound'"
        :title="soundEnabled ? 'Mute page sound' : 'Enable page sound'"
        @click="soundEnabled = !soundEnabled"
      >
        <Icon :name="soundEnabled ? 'lucide:volume-2' : 'lucide:volume-x'" size="13" />
        <span>{{ soundEnabled ? 'Sound' : 'Muted' }}</span>
      </button>
    </div>

    <div
      class="almanac-desk"
      :class="{
        'is-spread': isSpread,
        'is-cover-front': coverState === 'front',
        'is-cover-back': coverState === 'back',
        'is-flipping': isFlipping,
      }"
    >
      <div
        ref="bookEl"
        class="almanac-book"
        :class="{
          'is-spread': isSpread,
          'is-cover-front': coverState === 'front',
          'is-cover-back': coverState === 'back',
          'is-flipping': isFlipping,
        }"
      >
      <!-- Front cover (hard) -->
      <div
        class="page page-cover page-cover-front"
        data-density="hard"
      >
        <!-- Casebound spine hinge crease -->
        <div class="cover-spine-groove cover-spine-groove--left" aria-hidden="true" />
        <!-- Subtle fore-edge book block protruding on the right -->
        <div class="cover-fore-edge" aria-hidden="true" />
        <div class="cover-inner">
          <div class="cover-frame">
            <p class="fm text-[10px] uppercase tracking-[0.32em] cover-eyebrow">
              A reference volume
            </p>
            <img src="/images/hop-crest-white.png" alt="" class="mt-8 h-14 w-14 object-contain opacity-90">
            <h1 class="mt-6 fd text-5xl leading-[1.08] cover-title">
              The<br><em class="cover-title-em">Almanac.</em>
            </h1>
            <p class="mt-8 fi text-[19px] leading-[1.55] max-w-[28ch] cover-tagline">
              A field guide to the perfumed world.
            </p>
            <p class="mt-auto fm text-[9px] uppercase tracking-[0.28em] cover-imprint">
              House of Parfum
            </p>
          </div>
        </div>
      </div>

      <!-- Inside front cover -->
      <div class="page page-blank" data-density="hard">
        <div class="page-inner justify-center items-center text-center">
          <p class="fd italic text-[15px] leading-[1.7] max-w-[32ch]" style="color: var(--color-ink-soft);">
            What perfume is, how it is made, why it lives so differently
            on one wearer than on another.
          </p>
          <div class="mt-6 h-px w-12" style="background: var(--color-accent);" />
        </div>
      </div>

      <!-- Title spread (left) -->
      <div class="page">
        <div class="page-inner justify-center items-center text-center">
          <p class="fm text-[9px] uppercase tracking-[0.32em]" style="color: var(--color-ink-mute);">
            Volume One
          </p>
          <p class="mt-4 fd italic text-[14px]" style="color: var(--color-ink-soft);">
            of the perfumed world
          </p>
        </div>
        <div class="page-folio fm">i</div>
      </div>

      <!-- TOC (right) -->
      <div class="page">
        <div class="page-inner">
          <p class="fm text-[10px] uppercase tracking-[0.24em] mb-4" style="color: var(--color-ink-mute);">
            <span class="mr-2" style="color: var(--color-accent);">/</span>Contents
          </p>
          <ol class="border-t" style="border-color: var(--color-rule);">
            <li
              v-for="(ch, chIdx) in chapters"
              :key="ch.id"
              class="border-b"
              style="border-color: var(--color-rule);"
            >
              <button
                type="button"
                class="toc-link group flex items-baseline gap-3 py-1.5 w-full text-left transition-colors"
                :class="{ 'is-locked': isChapterLocked(chIdx) }"
                @mousedown.stop
                @click.stop="goToChapter(ch.id, chIdx)"
              >
                <span
                  class="fm text-[10px] uppercase tracking-[0.18em] w-6 shrink-0"
                  :style="{ color: isChapterLocked(chIdx) ? 'var(--color-ink-mute)' : 'var(--color-accent)' }"
                >
                  {{ ch.number }}
                </span>
                <span
                  class="fd text-[13.5px] flex-1 leading-tight transition-colors toc-title"
                  :style="{ color: isChapterLocked(chIdx) ? 'var(--color-ink-mute)' : 'var(--color-ink)' }"
                >
                  {{ ch.title }}
                </span>
                <span
                  v-if="isChapterLocked(chIdx)"
                  class="inline-flex items-center gap-1 fm text-[8.5px] uppercase tracking-[0.14em] shrink-0"
                  style="color: var(--color-ink-mute);"
                >
                  <Icon name="lucide:lock" size="10" />
                </span>
                <span
                  v-else
                  class="fm text-[9px] uppercase tracking-[0.14em] shrink-0"
                  style="color: var(--color-ink-mute);"
                >
                  {{ String(chapterPage.get(ch.id) ?? 0).padStart(3, '0') }}
                </span>
              </button>
            </li>
          </ol>
        </div>
        <div class="page-folio fm">ii</div>
      </div>

      <!-- Chapters (Chapter 01 only in previewOnly mode, all 12 when unlocked) -->
      <template v-for="ch in visibleChapters" :key="ch.id">
        <!-- Chapter opener -->
        <div class="page">
          <div class="page-inner justify-center">
            <div class="w-16 h-px mb-8" style="background: var(--color-accent);" />
            <p class="fm text-[10px] uppercase tracking-[0.24em]" style="color: var(--color-accent);">
              Chapter {{ ch.number }}
            </p>
            <h2 class="mt-3 fd text-3xl leading-[1.08]" style="color: var(--color-ink);">
              {{ ch.title }}
            </h2>
            <p class="mt-6 fi text-[18px] leading-[1.55]" style="color: var(--color-ink-soft);">
              {{ ch.intro }}
            </p>
          </div>
          <div class="page-folio fm">{{ ch.title }}</div>
        </div>

        <!-- Entries (1 per page) -->
        <div
          v-for="(entry, i) in ch.entries"
          :key="`${ch.id}-${i}`"
          class="page"
        >
          <div class="page-inner">
            <p class="fm text-[9px] uppercase tracking-[0.22em]" style="color: var(--color-accent);">
              {{ ch.number }} · {{ String(i + 1).padStart(2, '0') }}
            </p>
            <h3 class="mt-3 fd text-[18px] leading-snug" style="color: var(--color-ink);">
              {{ entry.q }}
            </h3>
            <div class="mt-3 w-8 h-px" style="background: var(--color-rule-strong);" />
            <p class="fb mt-4 text-[13.5px] leading-[1.75]" style="color: var(--color-ink-soft);">
              {{ entry.a }}
            </p>
          </div>
          <div class="page-folio fm">{{ ch.title }}</div>
        </div>
      </template>

      <!-- Locked Continuation Spread (only in previewOnly mode for guests) -->
      <template v-if="previewOnly && lockedChapters.length">
        <!-- Left locked page: Chapters 02–12 preview index -->
        <div class="page">
          <div class="page-inner">
            <p class="fm text-[9.5px] uppercase tracking-[0.24em] mb-3 inline-flex items-center gap-2" style="color: var(--color-accent);">
              <Icon name="lucide:lock" size="11" />
              <span>Chapters 02 – {{ String(chapters.length).padStart(2, '0') }}</span>
            </p>
            <h3 class="fd text-[20px] leading-tight" style="color: var(--color-ink);">
              The volume continues.
            </h3>
            <ol class="mt-4 border-t" style="border-color: var(--color-rule);">
              <li
                v-for="lch in lockedChapters"
                :key="lch.id"
                class="flex items-baseline justify-between gap-3 border-b py-1.5"
                style="border-color: var(--color-rule);"
              >
                <span class="flex items-baseline gap-2.5 min-w-0">
                  <span class="fm text-[9px] uppercase tracking-[0.18em]" style="color: var(--color-ink-mute);">
                    {{ lch.number }}
                  </span>
                  <span class="fd text-[12.5px] truncate" style="color: var(--color-ink-soft);">
                    {{ lch.title }}
                  </span>
                </span>
                <span class="fm text-[8.5px] uppercase tracking-[0.14em] shrink-0" style="color: var(--color-ink-mute);">
                  {{ lch.entryCount ?? lch.entries.length }}
                </span>
              </li>
            </ol>
          </div>
          <div class="page-folio fm">Locked Preview</div>
        </div>

        <!-- Right locked page: Sign In / Register CTA -->
        <div class="page">
          <div class="page-inner justify-center items-center text-center">
            <img src="/images/hop-crest-white.png" alt="" class="h-11 w-11 object-contain opacity-85 mb-5" :style="{ filter: isDark ? 'none' : 'invert(1)' }">
            <p class="fm text-[9.5px] uppercase tracking-[0.26em]" style="color: var(--color-accent);">
              End of Chapter 01
            </p>
            <h3 class="mt-3 fd text-[24px] leading-snug" style="color: var(--color-ink);">
              Unlock all {{ chapters.length }} chapters
            </h3>
            <p class="mt-3 fi text-[17px] leading-[1.55] max-w-[28ch]" style="color: var(--color-ink-soft);">
              Sign in free to continue reading {{ lockedEntryCount }} more entries on history, composition, notes, and care.
            </p>
            <div class="mt-7 flex flex-col gap-3 w-full max-w-[230px]">
              <NuxtLink
                to="/auth/login"
                class="book-gate-cta book-gate-cta--primary"
                @mousedown.stop
                @click.stop
              >
                Sign in to unlock
              </NuxtLink>
              <NuxtLink
                to="/auth/register"
                class="book-gate-cta"
                @mousedown.stop
                @click.stop
              >
                Create free account
              </NuxtLink>
            </div>
          </div>
          <div class="page-folio fm">Member Edition</div>
        </div>
      </template>

      <!-- Colophon -->
      <div class="page">
        <div class="page-inner justify-center items-center text-center">
          <div class="w-12 h-px mb-8" style="background: var(--color-accent);" />
          <p class="fm text-[10px] uppercase tracking-[0.24em] mb-6" style="color: var(--color-ink-mute);">
            Colophon
          </p>
          <p class="fd italic text-[14px] leading-[1.6] max-w-[30ch]" style="color: var(--color-ink-soft);">
            The Almanac grows with the shelf. Entries are added as the questions arrive.
          </p>
        </div>
      </div>

      <!-- Inside back cover -->
      <div class="page page-blank" data-density="hard">
        <div class="page-inner" />
      </div>

      <!-- Back cover (hard) -->
      <div
        class="page page-cover page-cover-back"
        data-density="hard"
      >
        <div class="cover-spine-groove cover-spine-groove--right" aria-hidden="true" />
        <div class="cover-inner">
          <div class="cover-frame cover-frame-back">
            <p class="fm text-[10px] uppercase tracking-[0.32em] cover-eyebrow">
              The End
            </p>
            <h1 class="mt-auto fd text-5xl leading-[1.05] cover-title">
              The<br><em class="cover-title-em">Almanac.</em>
            </h1>
            <div class="mt-auto pt-10">
              <p class="fd italic text-[13px] cover-tagline">
                Author &middot; Baihaqie Yusri
              </p>
              <p class="mt-3 fm text-[9px] uppercase tracking-[0.28em] cover-imprint">
                &copy; {{ new Date().getFullYear() }} &middot; House of Parfum
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>

    <!-- Pagination -->
    <div class="book-controls">
      <button
        type="button"
        class="book-btn book-btn-turn fm"
        :style="{ '--turn-accent': world.accent }"
        @click="prev"
      >
        &larr; Previous
      </button>
      <span class="book-counter fm">
        {{ currentPage + 1 }} / {{ totalPages || '…' }}
      </span>
      <button
        type="button"
        class="book-btn book-btn-turn fm"
        :style="{ '--turn-accent': world.accent }"
        @click="next"
      >
        Next &rarr;
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, nextTick } from 'vue'
import type { FaqChapter } from '~/data/perfume-faq'
import { familyOfTheHour } from '~/utils/wear'

const props = withDefaults(
  defineProps<{ chapters: FaqChapter[]; previewOnly?: boolean }>(),
  { previewOnly: false },
)
const chapters = computed(() => props.chapters)
const visibleChapters = computed(() =>
  props.previewOnly ? chapters.value.slice(0, 1) : chapters.value,
)
const lockedChapters = computed(() =>
  props.previewOnly ? chapters.value.slice(1) : [],
)
const lockedEntryCount = computed(() =>
  lockedChapters.value.reduce((sum, ch) => sum + (ch.entryCount ?? ch.entries.length), 0),
)

const { worldFor, isDark } = useScentWorld()
const world = worldFor(() => familyOfTheHour())
const bookEl = ref<HTMLElement | null>(null)
const currentPage = ref(0)
const totalPages = ref(0)
const isPortrait = ref(false)
const isFlipping = ref(false)
const isAnimatingFlip = ref(false)
const soundEnabled = ref(true)
let pageFlip: any = null
let audioCtx: AudioContext | null = null

// Synthesizes a subtle, organic cotton-paper page-turn swish via Web Audio API
function playPaperFlipSound() {
  if (!soundEnabled.value || !import.meta.client) return
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioCtx) return
    if (!audioCtx) audioCtx = new AudioCtx()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const duration = 0.28
    const sampleRate = audioCtx.sampleRate
    const frameCount = Math.floor(sampleRate * duration)
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate)
    const data = buffer.getChannelData(0)

    // Soft pink-ish filtered noise shaped like a single heavy page sweeping over
    let b0 = 0
    let b1 = 0
    let b2 = 0
    for (let i = 0; i < frameCount; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.997 * b0 + white * 0.029
      b1 = 0.985 * b1 + white * 0.032
      b2 = 0.950 * b2 + white * 0.048
      const t = i / frameCount
      // Gentle rise, crisp mid-arc rustle, smooth settle
      const env = Math.sin(t * Math.PI) * (0.65 + 0.35 * Math.sin(t * Math.PI * 3))
      data[i] = (b0 + b1 + b2 + white * 0.04) * env * 0.38
    }

    const src = audioCtx.createBufferSource()
    src.buffer = buffer

    const filter = audioCtx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(950, audioCtx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(2200, audioCtx.currentTime + 0.11)
    filter.frequency.exponentialRampToValueAtTime(720, audioCtx.currentTime + duration)
    filter.Q.value = 1.1

    const gain = audioCtx.createGain()
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime)
    gain.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(audioCtx.destination)
    src.start()
  }
  catch {
    // Audio playback is purely optional; fail silently if blocked
  }
}

// First chapter opens at page 4: cover(0) → inside(1) → half-title(2) → TOC(3) → ch1 opener(4)
const FRONT_MATTER_PAGES = 4
const TOC_PAGE = 3

const chapterPage = computed(() => {
  const map = new Map<string, number>()
  let idx = FRONT_MATTER_PAGES
  for (const ch of visibleChapters.value) {
    map.set(ch.id, idx)
    idx += 1 + ch.entries.length
  }
  return map
})

const lockedSpreadPage = computed(() => {
  let idx = FRONT_MATTER_PAGES
  for (const ch of visibleChapters.value) {
    idx += 1 + ch.entries.length
  }
  return idx
})

function isChapterLocked(chIdx: number) {
  return props.previewOnly && chIdx > 0
}

// True only when a real two-page spread is visible:
//  - book has loaded
//  - not on either hard cover
//  - landscape mode (portrait shows one page at a time, so no spine to draw)
const isSpread = computed(() => {
  if (!totalPages.value) return false
  if (isPortrait.value) return false
  return currentPage.value > 0 && currentPage.value < totalPages.value - 1
})

// 'front' / 'back' when only a single cover is showing; null on spreads.
// Drives the centering transform on the book (cover by default sits in one half).
// Returns null in portrait mode — there StPageFlip already shows a single page that
// fills the canvas, so the translate is not needed and in fact pushes it off-centre.
const coverState = computed<'front' | 'back' | null>(() => {
  if (isPortrait.value || isAnimatingFlip.value) return null
  if (currentPage.value === 0) return 'front'
  if (totalPages.value > 0 && currentPage.value === totalPages.value - 1) return 'back'
  return null
})

function next() {
  pageFlip?.flipNext()
}
function prev() {
  pageFlip?.flipPrev()
}
function goToChapter(id: string, chIdx = 0) {
  if (!pageFlip) return
  if (isChapterLocked(chIdx)) {
    pageFlip.flip(lockedSpreadPage.value, 'top')
    return
  }
  const target = chapterPage.value.get(id)
  if (target == null) return
  pageFlip.flip(target, 'top')
}
function goToTOC() {
  pageFlip?.flip(TOC_PAGE, 'top')
}
function goToCover() {
  pageFlip?.flip(0, 'top')
}

function onKeydown(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
}

onMounted(async () => {
  // page-flip ships no .d.ts
  // @ts-expect-error
  const { PageFlip } = await import('page-flip')
  await nextTick()
  if (!bookEl.value) return

  pageFlip = new PageFlip(bookEl.value, {
    width: 520,
    height: 720,
    size: 'stretch',
    minWidth: 320,
    maxWidth: 640,
    minHeight: 480,
    maxHeight: 880,
    showCover: true,
    maxShadowOpacity: 0.34,
    mobileScrollSupport: false,
    useMouseEvents: true,
    usePortrait: true,
    autoSize: true,
    drawShadow: true,
    showPageCorners: true,
    swipeDistance: 24,
    flippingTime: 840,
  })

  const pages = bookEl.value.querySelectorAll('.page')
  pageFlip.loadFromHTML(pages)
  totalPages.value = pageFlip.getPageCount()
  isPortrait.value = pageFlip.getOrientation?.() === 'portrait'

  pageFlip.on('flip', (e: any) => {
    currentPage.value = e.data
    playPaperFlipSound()
  })
  pageFlip.on('changeState', (e: any) => {
    isFlipping.value = e.data === 'flipping' || e.data === 'user_fold' || e.data === 'fold_corner'
    isAnimatingFlip.value = e.data === 'flipping'
  })
  pageFlip.on('changeOrientation', (e: any) => {
    isPortrait.value = e.data === 'portrait'
  })

  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  pageFlip?.destroy?.()
  audioCtx?.close?.().catch(() => {})
})
</script>

<style scoped>
/* ───────────  Book frame  ─────────── */
.almanac-book-wrap {
  width: 100%;
  padding: 20px 0 8px;
  position: relative;
}

/* Top toolbar (Home / Contents · Sound toggle) */
.book-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
  min-height: 24px;
}

.book-toolbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.book-btn-sound {
  gap: 6px;
  color: var(--color-ink-mute);
  opacity: 0.8;
}

.book-btn-sound:hover {
  opacity: 1;
  color: var(--color-accent);
}

/* Reading desk container — generous vertical breathing room so the 3D hardcover
   arc never collides with the toolbar above or pagination below. */
.almanac-desk {
  position: relative;
  padding: 36px 12px 44px;
}

.almanac-book {
  margin: 0 auto;
  position: relative;
  z-index: 1;
  overflow: visible;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Refined 3D perspective on StPageFlip's stage: keeps the hardcover swing
   tactile and dimensional without extreme vertical corner distortion. */
.almanac-book :deep(.stf__block) {
  perspective: 3600px;
}

/* Fix StPageFlip's inverted hard-cover outer shadow gradient (which otherwise
   creates a sharp vertical dark edge away from the spine during cover turns).
   Because transform-origin is 0 0 at the spine, 0% is always the spine edge. */
.almanac-book :deep(.stf__hardShadow) {
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.24) 0%,
    rgba(0, 0, 0, 0.08) 45%,
    rgba(0, 0, 0, 0) 100%
  ) !important;
}

:global([data-mode="light"]) .almanac-book :deep(.stf__hardShadow) {
  background: linear-gradient(
    to right,
    rgba(24, 22, 18, 0.16) 0%,
    rgba(24, 22, 18, 0.05) 45%,
    rgba(24, 22, 18, 0) 100%
  ) !important;
}

.almanac-book.is-cover-front {
  transform: translateX(-25%);
}

.almanac-book.is-cover-back {
  transform: translateX(25%);
}

/* Central spine valley seam on open spreads */
.almanac-book::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 24px;
  transform: translateX(-50%);
  background: linear-gradient(
    to right,
    transparent 0%,
    rgba(0, 0, 0, 0.18) 38%,
    rgba(0, 0, 0, 0.44) 50%,
    rgba(0, 0, 0, 0.18) 62%,
    transparent 100%
  );
  pointer-events: none;
  z-index: 50;
  opacity: 0;
  transition: opacity 0.35s ease;
}

:global([data-mode="light"]) .almanac-book::after {
  background: linear-gradient(
    to right,
    transparent 0%,
    rgba(24, 22, 18, 0.08) 38%,
    rgba(24, 22, 18, 0.22) 50%,
    rgba(24, 22, 18, 0.08) 62%,
    transparent 100%
  );
}

.almanac-book.is-spread::after {
  opacity: 1;
}

/* ───────────  Inside pages (real bound-book curvature & tactile paper)  ─────────── */
/* Hide raw page nodes before StPageFlip mounts to prevent SSR stack flash */
.almanac-book :deep(.page:not(.stf__item)) {
  display: none;
}

/* CRITICAL: StPageFlip relies on .stf__item { position: absolute } during mid-flip
   drawHard()/drawSoft() (it only writes position: absolute inline in simpleDraw()).
   Never override position to relative on .page, or flipping sheets drop below the book. */
.almanac-book :deep(.stf__item) {
  position: absolute;
  cursor: grab;
}

.almanac-book.is-flipping :deep(.stf__item) {
  cursor: grabbing;
}

.almanac-book :deep(.page) {
  background-color: var(--color-surface);
  color: var(--color-ink);
  border: 1px solid var(--color-rule);
  border-radius: 0 10px 10px 0;
  overflow: hidden;
  /* Subtle cotton-paper surface grain */
  background-image: radial-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 0);
  background-size: 4px 4px;
}

/* Note: .page and .stf__item / .--left / .--right live on the SAME element */
.almanac-book :deep(.page.--left) {
  border-radius: 10px 0 0 10px;
  border-right-color: rgba(0, 0, 0, 0.32);
}

.almanac-book :deep(.page.--right) {
  border-radius: 0 10px 10px 0;
  border-left-color: rgba(0, 0, 0, 0.32);
}

:global([data-mode="light"]) .almanac-book :deep(.page.--left) {
  border-right-color: rgba(24, 22, 18, 0.16);
}

:global([data-mode="light"]) .almanac-book :deep(.page.--right) {
  border-left-color: rgba(24, 22, 18, 0.16);
}

/* Grounded desk shadows cast directly by resting pages (never an empty box on half-open states) */
.almanac-book :deep(.page.--left.--simple) {
  box-shadow:
    -10px 24px 44px -14px rgba(0, 0, 0, 0.52),
    -4px 8px 18px -6px rgba(0, 0, 0, 0.3);
}

.almanac-book :deep(.page.--right.--simple) {
  box-shadow:
    10px 24px 44px -14px rgba(0, 0, 0, 0.52),
    4px 8px 18px -6px rgba(0, 0, 0, 0.3);
}

.almanac-book :deep(.page-cover.--simple) {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    0 26px 50px -12px rgba(0, 0, 0, 0.56),
    0 10px 22px -6px rgba(0, 0, 0, 0.34);
}

:global([data-mode="light"]) .almanac-book :deep(.page.--left.--simple) {
  box-shadow:
    -10px 22px 42px -14px rgba(24, 22, 18, 0.22),
    -4px 8px 16px -6px rgba(24, 22, 18, 0.11);
}

:global([data-mode="light"]) .almanac-book :deep(.page.--right.--simple) {
  box-shadow:
    10px 22px 42px -14px rgba(24, 22, 18, 0.22),
    4px 8px 16px -6px rgba(24, 22, 18, 0.11);
}

:global([data-mode="light"]) .almanac-book :deep(.page-cover.--simple) {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    0 24px 46px -14px rgba(24, 22, 18, 0.32),
    0 8px 18px -6px rgba(24, 22, 18, 0.18);
}

/* Realistic page curvature lighting on inner paper sheets (not on hardcovers) */
.almanac-book :deep(.page.--left:not(.page-cover))::after,
.almanac-book :deep(.page.--right:not(.page-cover))::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.almanac-book :deep(.page.--left:not(.page-cover))::after {
  background: linear-gradient(
    to left,
    rgba(0, 0, 0, 0.28) 0%,
    rgba(0, 0, 0, 0.1) 5%,
    rgba(255, 255, 255, 0.025) 14%,
    transparent 26%,
    transparent 94%,
    rgba(0, 0, 0, 0.09) 100%
  );
}

.almanac-book :deep(.page.--right:not(.page-cover))::after {
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.28) 0%,
    rgba(0, 0, 0, 0.1) 5%,
    rgba(255, 255, 255, 0.025) 14%,
    transparent 26%,
    transparent 94%,
    rgba(0, 0, 0, 0.09) 100%
  );
}

:global([data-mode="light"]) .almanac-book :deep(.page.--left:not(.page-cover))::after {
  background: linear-gradient(
    to left,
    rgba(24, 22, 18, 0.14) 0%,
    rgba(24, 22, 18, 0.05) 5%,
    rgba(255, 255, 255, 0.35) 14%,
    transparent 26%,
    transparent 94%,
    rgba(24, 22, 18, 0.05) 100%
  );
}

:global([data-mode="light"]) .almanac-book :deep(.page.--right:not(.page-cover))::after {
  background: linear-gradient(
    to right,
    rgba(24, 22, 18, 0.14) 0%,
    rgba(24, 22, 18, 0.05) 5%,
    rgba(255, 255, 255, 0.35) 14%,
    transparent 26%,
    transparent 94%,
    rgba(24, 22, 18, 0.05) 100%
  );
}

.almanac-book :deep(.page-inner),
.almanac-book :deep(.cover-inner) {
  position: relative;
  z-index: 2; /* keep content above grain + gutter */
}

.almanac-book :deep(.page-inner) {
  display: flex;
  flex-direction: column;
  padding: 56px 44px 72px;
  height: 100%;
}

.almanac-book :deep(.cover-inner) {
  display: flex;
  flex-direction: column;
  padding: 0;
  height: 100%;
}

.almanac-book :deep(.page-folio) {
  position: absolute;
  bottom: 28px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-ink-mute);
  z-index: 2;
}

/* ───────────  Covers (Obsidian & Sandstone linen hardcover)  ─────────── */
.almanac-book :deep(.page-cover) {
  --cover-ink: #f3f1ed;
  background:
    radial-gradient(ellipse 85% 65% at 28% 12%, rgba(246, 226, 206, 0.14) 0%, transparent 62%),
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.012) 0px,
      rgba(255, 255, 255, 0.012) 1px,
      transparent 1px,
      transparent 3px
    ),
    linear-gradient(155deg, #1d1c22 0%, #09090c 100%) !important;
  color: var(--cover-ink);
  border: 1px solid rgba(246, 226, 206, 0.34);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
}

.almanac-book :deep(.page-cover-front) {
  border-radius: 3px 14px 14px 3px !important;
}

.almanac-book :deep(.page-cover-back) {
  border-radius: 14px 3px 3px 14px !important;
}

/* Blind-debossed bookbinding spine hinge groove */
.almanac-book :deep(.cover-spine-groove) {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 6px;
  pointer-events: none;
  z-index: 4;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.55) 0%,
    rgba(0, 0, 0, 0.2) 45%,
    rgba(255, 255, 255, 0.08) 70%,
    transparent 100%
  );
}

.almanac-book :deep(.cover-spine-groove--left) {
  left: 20px;
}

.almanac-book :deep(.cover-spine-groove--right) {
  right: 20px;
  transform: scaleX(-1);
}

/* Subtle paper-block fore-edge glint along right edge of closed cover */
.almanac-book :deep(.cover-fore-edge) {
  position: absolute;
  top: 10px;
  bottom: 10px;
  right: 0;
  width: 3px;
  pointer-events: none;
  z-index: 4;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(246, 226, 206, 0.24) 20%,
    rgba(246, 226, 206, 0.24) 80%,
    transparent
  );
}

/* Embossed inset hardcover frame (offset slightly from spine groove) */
.almanac-book :deep(.cover-frame) {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 18px 18px 18px 34px;
  padding: 38px 30px;
  border: 1px solid rgba(246, 226, 206, 0.32);
  border-radius: 3px 8px 8px 3px;
}

.almanac-book :deep(.cover-frame-back) {
  margin: 18px 34px 18px 18px;
  border-radius: 8px 3px 3px 8px;
}

.almanac-book :deep(.book-gate-cta) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border: 1px solid var(--color-rule-strong);
  color: var(--color-ink);
  font-family: var(--font-data);
  font-size: 10px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.almanac-book :deep(.book-gate-cta--primary) {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-canvas);
}

.almanac-book :deep(.book-gate-cta:hover) {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: #111112;
}
.almanac-book :deep(.cover-frame-back) {
  align-items: center;
  text-align: center;
}

.almanac-book :deep(.cover-eyebrow) {
  color: #f6e2ce;
}
.almanac-book :deep(.cover-title) {
  color: #ffffff;
}
.almanac-book :deep(.cover-title-em) {
  font-family: var(--font-italic);
  color: #f6e2ce;
  font-style: italic;
}
.almanac-book :deep(.cover-tagline) {
  color: rgba(226, 226, 226, 0.8);
}
.almanac-book :deep(.cover-imprint) {
  color: #8a8a8a;
}

/* ───────────  TOC interactivity  ─────────── */
.almanac-book :deep(.toc-link) {
  cursor: pointer;
  padding-left: 8px;
  padding-right: 8px;
  border-radius: var(--radius-field);
  transition: background-color 0.15s ease;
}
.almanac-book :deep(.toc-link:hover) {
  background: var(--color-surface-2);
}
.almanac-book :deep(.toc-title) {
  transition: color 0.15s ease;
}
.almanac-book :deep(.toc-link:hover .toc-title) {
  color: var(--color-accent-deep);
}

/* ───────────  Pagination strip under the book  ─────────── */
.book-controls {
  margin-top: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

/* Plain text-link style, shared by Home (icon) + Contents + pagination */
.book-btn {
  background: transparent;
  border: none;
  color: var(--color-ink);
  padding: 4px 6px;
  border-radius: var(--radius-chip);
  font-size: 10px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  transition: color 0.15s ease, background-color 0.15s ease, opacity 0.35s ease;
}
.book-btn-icon {
  padding: 4px;
}
.book-btn:hover:not(:disabled) {
  color: var(--color-accent-deep);
}
.book-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* Page-turn arrows pick up the day's scent accent on hover (accent-soft pill). */
.book-btn-turn:hover:not(:disabled) {
  color: var(--turn-accent, var(--color-accent-deep));
  background: var(--color-accent-soft);
}

/* Slash divider between Home and Contents — tinted inline with the scent accent */
.book-toolbar-divider {
  font-size: 12px;
  line-height: 1;
  opacity: 0;
  transition: opacity 0.35s ease;
  user-select: none;
}
.book-toolbar-divider.is-shown {
  opacity: 1;
}

/* Nav triggers: hidden on the front cover, faded in once you've opened the book */
.book-btn-nav {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease, color 0.15s ease, background-color 0.15s ease;
}
.book-btn-nav.is-shown {
  opacity: 1;
  pointer-events: auto;
}


.book-counter {
  color: var(--color-ink-mute);
  min-width: 70px;
  text-align: center;
  font-size: 10px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
</style>
