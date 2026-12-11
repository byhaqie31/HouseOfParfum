<template>
  <div>
    <!-- Editorial Hero -->
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">THE ALMANAC</span>
        </nav>

        <div class="fc-almanac-hero-row">
          <div>
            <p class="fc-eyebrow">PERFUMERY REFERENCE · VOLUME ONE</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">THE ALMANAC</h1>
            <p class="fc-lead" style="margin-top: 20px; max-width: 60ch;">
              A twelve-chapter bound reference volume to the perfumed world. Click or drag a page corner
              to read Chapter 01 below — sign in free to unlock Chapters 02 through 12.
            </p>
          </div>

          <div class="fc-almanac-cta-box">
            <p class="fc-summary-label">
              {{ auth.isLoggedIn ? 'FULL VOLUME UNLOCKED' : 'CHAPTER 01 OPEN · 02–12 MEMBERS' }}
            </p>
            <p class="fc-body" style="font-size: 14.5px; color: var(--fc-ice);">
              <template v-if="auth.isLoggedIn">
                All {{ chapters.length }} chapters ({{ totalEntries }} entries) are unlocked inside the volume below.
              </template>
              <template v-else>
                Flip through Chapter 01 now, then sign in free to unlock all {{ chapters.length }} chapters ({{ totalEntries }} entries).
              </template>
            </p>
            <NuxtLink
              :to="auth.isLoggedIn ? '/user/almanac' : '/auth/login'"
              class="fc-primary-cta fc-primary-cta--full"
              style="margin-top: 18px;"
            >
              <span>{{ auth.isLoggedIn ? 'OPEN IN VANITY' : 'SIGN IN TO UNLOCK ALL 12' }}</span>
              <span class="fc-primary-cta-arrow" aria-hidden="true">
                <Icon name="lucide:arrow-right" size="16" />
              </span>
            </NuxtLink>
            <NuxtLink
              v-if="!auth.isLoggedIn"
              to="/auth/register"
              class="fc-almanac-sub-cta"
            >
              NEW HERE? CREATE A FREE ACCOUNT →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Bound-Book Reading Stage -->
    <section class="fc-band fc-band--void fc-book-stage" aria-label="Interactive Almanac flip-book">
      <div class="fc-container">
        <div class="fc-book-header">
          <p class="fc-eyebrow">INTERACTIVE EDITION · VOLUME ONE</p>
          <p class="fc-book-hint">Click or drag a corner to turn the page.</p>
        </div>

        <div class="mx-auto max-w-5xl">
          <ClientOnly>
            <AlmanacBook
              v-if="chapters.length"
              :key="auth.isLoggedIn ? 'full' : 'preview'"
              :chapters="chapters"
              :preview-only="!auth.isLoggedIn"
            />
            <template #fallback>
              <div class="fc-book-fallback">
                Binding the volume…
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </section>

    <!-- Open Text Reference (SSR crawlable for SEO/GEO/AEO + Quick Search) -->
    <section class="fc-band" aria-label="Searchable text reference">
      <div class="fc-container">
        <div class="fc-almanac-controls" style="margin-top: 0; margin-bottom: 44px;">
          <div class="fc-search-wrap">
            <Icon name="lucide:search" size="16" class="fc-search-icon" />
            <input
              v-model="query"
              type="search"
              :placeholder="auth.isLoggedIn ? 'Search all 12 chapters...' : 'Search Chapter 01 or locked chapter titles...'"
              aria-label="Search the Perfumery Almanac"
              class="fc-search-input"
            >
            <span class="fc-search-count">
              {{ visibleEntryCount }} {{ auth.isLoggedIn ? `/ ${totalEntries}` : 'OPEN' }}
            </span>
          </div>

          <nav class="fc-chapter-nav" aria-label="Almanac chapters">
            <a
              v-for="(ch, idx) in chapters"
              :key="ch.id"
              :href="isChapterUnlocked(idx) ? `#chapter-${ch.id}` : '#unlock-chapters'"
              class="fc-chapter-pill"
              :class="{ 'is-locked': !isChapterUnlocked(idx) }"
            >
              <span class="fc-chapter-pill-num">{{ ch.number }}</span>
              <span>{{ ch.title }}</span>
              <Icon v-if="!isChapterUnlocked(idx)" name="lucide:lock" size="11" class="fc-pill-lock" />
            </a>
          </nav>
        </div>
        <div v-if="!filteredOpenChapters.length && !matchingLockedChapters.length" class="fc-empty">
          <p class="fc-eyebrow">NO MATCHING ENTRIES</p>
          <p class="fc-body" style="margin-top: 10px;">
            No entries matched "{{ query }}". Try searching for perfume, concentration, storage, or longevity.
          </p>
          <button type="button" class="fc-primary-cta" style="margin-top: 20px;" @click="query = ''">
            CLEAR SEARCH
          </button>
        </div>

        <div v-if="filteredOpenChapters.length" class="fc-chapters-stack">
          <section
            v-for="ch in filteredOpenChapters"
            :id="`chapter-${ch.id}`"
            :key="ch.id"
            class="fc-chapter-section"
          >
            <header class="fc-chapter-head">
              <div class="fc-chapter-meta">
                <span class="fc-eyebrow">CHAPTER {{ ch.number }} · OPEN PREVIEW</span>
                <span class="fc-chapter-count">{{ ch.entries.length }} ENTRIES</span>
              </div>
              <h2 class="fc-chapter-title">{{ ch.title }}</h2>
              <p class="fc-chapter-intro">{{ ch.intro }}</p>
            </header>

            <div class="fc-entries-grid">
              <article
                v-for="(entry, i) in ch.entries"
                :key="`${ch.id}-${i}`"
                class="fc-entry-card"
              >
                <span class="fc-entry-code">{{ ch.number }} · {{ String(i + 1).padStart(2, '0') }}</span>
                <h3 class="fc-entry-q">{{ entry.q }}</h3>
                <p class="fc-entry-a">{{ entry.a }}</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>

    <!-- Gated Chapters 02–12 (shown to signed-out visitors) -->
    <section
      v-if="!auth.isLoggedIn && lockedChapters.length"
      id="unlock-chapters"
      class="fc-band fc-band--void fc-gate-section"
      aria-label="Unlock Chapters 02 through 12"
    >
      <div class="fc-container">
        <!-- Prominent Architectural Unlock Banner -->
        <div class="fc-unlock-panel">
          <div class="fc-unlock-copy">
            <div class="fc-unlock-kicker">
              <Icon name="lucide:lock" size="14" />
              <span>CHAPTERS 02 – {{ String(chapters.length).padStart(2, '0') }} · {{ lockedEntryCount }} MORE ENTRIES</span>
            </div>
            <h2 class="fc-section-h2" style="margin-top: 14px;">
              Sign in to unlock Chapter 02 and the full twelve-chapter volume.
            </h2>
            <p class="fc-body" style="margin-top: 14px; max-width: 60ch;">
              Continue into Perfume History, How Perfume Is Made, Notes &amp; Scent Families,
              Concentration, Performance, Care &amp; Safety, and the interactive flip-book inside your
              free House of Parfum account.
            </p>
          </div>

          <div class="fc-unlock-actions">
            <NuxtLink to="/auth/login" class="fc-primary-cta">
              <span>SIGN IN TO UNLOCK</span>
              <span class="fc-primary-cta-arrow" aria-hidden="true">
                <Icon name="lucide:arrow-right" size="16" />
              </span>
            </NuxtLink>
            <NuxtLink to="/auth/register" class="fc-ghost-link">
              <span>CREATE FREE ACCOUNT</span>
              <Icon name="lucide:arrow-right" size="14" />
            </NuxtLink>
          </div>
        </div>

        <!-- Preview Index of Locked Chapters 02–12 -->
        <div class="fc-locked-grid">
          <NuxtLink
            v-for="ch in matchingLockedChapters"
            :key="ch.id"
            to="/auth/login"
            class="fc-locked-card"
          >
            <div class="fc-locked-top">
              <span class="fc-locked-num">CHAPTER {{ ch.number }}</span>
              <span class="fc-locked-badge">
                <Icon name="lucide:lock" size="11" />
                <span>{{ ch.entryCount ?? ch.entries.length }} ENTRIES</span>
              </span>
            </div>
            <h3 class="fc-locked-title">{{ ch.title }}</h3>
            <p class="fc-locked-intro">{{ ch.intro }}</p>
            <span class="fc-locked-cta">SIGN IN TO READ →</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <EditorialJoinBand
      title="Unlock the complete Almanac"
      subtitle="Read all 12 chapters and keep your personal shelf beside them."
      cta-label="CREATE"
    />
  </div>
</template>

<script setup lang="ts">
import AlmanacBook from '~/components/AlmanacBook.vue'
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import { PERFUME_FAQ, type FaqChapter } from '~/data/perfume-faq'

definePageMeta({ layout: 'editorial' })

const auth = useAuthStore()
const api = useApi()

function toPreviewChapters(list: FaqChapter[]): FaqChapter[] {
  return list.map((ch, idx) => ({
    ...ch,
    entryCount: ch.entryCount ?? ch.entries.length,
    entries: idx === 0 ? ch.entries : [],
  }))
}

function mapApiChapters(raw: any[], includeLockedEntries: boolean): FaqChapter[] {
  return raw.map((ch: any, idx: number) => {
    const rawEntries = Array.isArray(ch.entries) ? ch.entries : []
    const entryCount = typeof ch.entries_count === 'number' ? ch.entries_count : rawEntries.length
    const entries = (idx === 0 || includeLockedEntries)
      ? rawEntries.map((e: any) => ({
          q: e.q ?? e.question ?? '',
          a: e.a ?? e.answer ?? '',
        }))
      : []
    return {
      id: ch.slug ?? String(ch.id),
      number: ch.number,
      title: ch.title,
      intro: ch.intro,
      entries,
      entryCount,
    }
  })
}

const { data: chapters } = await useAsyncData<FaqChapter[]>(
  'public-almanac',
  async () => {
    try {
      const res = await api.get('/almanac')
      const raw = Array.isArray(res) ? res : (res?.data ?? [])
      const mapped = mapApiChapters(raw, false)
      return mapped.length ? mapped : toPreviewChapters(PERFUME_FAQ)
    }
    catch {
      return toPreviewChapters(PERFUME_FAQ)
    }
  },
  { default: () => toPreviewChapters(PERFUME_FAQ) },
)

onMounted(async () => {
  auth.init()
  if (!auth.isLoggedIn) return
  try {
    const res = await api.get('/almanac')
    const raw = Array.isArray(res) ? res : (res?.data ?? [])
    const mapped = mapApiChapters(raw, true)
    if (mapped.length) chapters.value = mapped
  }
  catch {
    chapters.value = PERFUME_FAQ
  }
})

const totalEntries = computed(() =>
  chapters.value.reduce((sum, ch) => sum + (ch.entryCount ?? ch.entries.length), 0),
)

function isChapterUnlocked(idx: number) {
  return idx === 0 || auth.isLoggedIn
}

const openChapters = computed(() =>
  auth.isLoggedIn ? chapters.value : chapters.value.slice(0, 1),
)

const lockedChapters = computed(() =>
  auth.isLoggedIn ? [] : chapters.value.slice(1),
)

const lockedEntryCount = computed(() =>
  lockedChapters.value.reduce((sum, ch) => sum + (ch.entryCount ?? ch.entries.length), 0),
)

// Emit FAQPage schema strictly for the publicly visible Chapter 01 entries
const publicFaqItems = computed(() =>
  (chapters.value[0]?.entries ?? []).map((e) => ({ q: e.q, a: e.a })),
)

useEditorialSeo({
  title: 'The Perfumery Almanac — Chapter 01 & 12-Chapter Reference Volume',
  description:
    'Read Chapter 01 of The House of Parfum Almanac — what perfume is, concentration, longevity, skin chemistry, and storage — and sign in free to unlock Chapters 02 through 12.',
  path: '/almanac',
  type: 'article',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'The Almanac', path: '/almanac' },
  ],
  faqs: publicFaqItems.value,
})

const query = ref('')

const filteredOpenChapters = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return openChapters.value
  return openChapters.value
    .map((ch) => ({
      ...ch,
      entries: ch.entries.filter(
        (e) =>
          e.q.toLowerCase().includes(q)
          || e.a.toLowerCase().includes(q)
          || ch.title.toLowerCase().includes(q),
      ),
    }))
    .filter((ch) => ch.entries.length > 0)
})

const matchingLockedChapters = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return lockedChapters.value
  return lockedChapters.value.filter(
    (ch) =>
      ch.title.toLowerCase().includes(q)
      || ch.intro.toLowerCase().includes(q),
  )
})

const visibleEntryCount = computed(() =>
  filteredOpenChapters.value.reduce((sum, ch) => sum + ch.entries.length, 0),
)
</script>

<style scoped>
.fc-almanac-hero-row {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.78fr);
  gap: 48px;
  align-items: end;
}

.fc-almanac-cta-box {
  padding: 26px 24px;
  border: 1px solid var(--fc-edge);
  background: var(--fc-void);
}

.fc-almanac-sub-cta {
  display: block;
  margin-top: 14px;
  text-align: center;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
  text-decoration: none;
  transition: color 0.2s ease;
}

.fc-almanac-sub-cta:hover {
  color: var(--fc-sandstone);
}

.fc-book-stage {
  background: radial-gradient(ellipse 70% 55% at 50% 25%, rgba(246, 226, 206, 0.06) 0%, transparent 70%), var(--fc-void);
}

.fc-book-header {
  text-align: center;
  margin-bottom: 16px;
}

.fc-book-hint {
  margin: 8px 0 0;
  font-family: var(--fc-display-italic);
  font-style: italic;
  font-weight: 300;
  font-size: 18px;
  color: var(--fc-flint);
}

.fc-book-fallback {
  padding: 120px 24px;
  text-align: center;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--fc-flint);
}

.fc-almanac-controls {
  margin-top: 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.fc-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  border: 1px solid var(--fc-edge-strong);
  background: var(--fc-void);
}

.fc-search-icon {
  position: absolute;
  left: 18px;
  color: var(--fc-flint);
  pointer-events: none;
}

.fc-search-input {
  width: 100%;
  height: 54px;
  padding: 0 112px 0 48px;
  background: transparent;
  border: none;
  color: var(--fc-white);
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 16px;
  outline: none;
}

.fc-search-input::placeholder {
  color: var(--fc-flint);
}

.fc-search-count {
  position: absolute;
  right: 18px;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.26em;
  color: var(--fc-sandstone);
}

.fc-chapter-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fc-chapter-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--fc-edge);
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--fc-ice);
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.fc-chapter-pill:hover {
  background: var(--fc-smoke);
  border-color: var(--fc-sandstone);
}

.fc-chapter-pill.is-locked {
  color: var(--fc-flint);
  border-color: rgba(237, 237, 237, 0.12);
}

.fc-chapter-pill-num {
  color: var(--fc-sandstone);
}

.fc-chapter-pill.is-locked .fc-chapter-pill-num {
  color: var(--fc-flint);
}

.fc-pill-lock {
  opacity: 0.65;
}

.fc-chapters-stack {
  display: flex;
  flex-direction: column;
  gap: 84px;
}

.fc-chapter-section {
  scroll-margin-top: 104px;
}

.fc-chapter-head {
  padding-bottom: 28px;
  border-bottom: 1px solid var(--fc-edge-strong);
}

.fc-chapter-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fc-chapter-count {
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
}

.fc-chapter-title {
  margin: 12px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: clamp(28px, 3vw, 40px);
  color: var(--fc-white);
}

.fc-chapter-intro {
  margin: 12px 0 0;
  font-family: var(--fc-display-italic);
  font-style: italic;
  font-weight: 300;
  font-size: 22px;
  line-height: 1.5;
  color: var(--fc-sandstone);
  max-width: 64ch;
}

.fc-entries-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border-left: 1px solid var(--fc-edge);
}

.fc-entry-card {
  padding: 30px 28px;
  border-right: 1px solid var(--fc-edge);
  border-bottom: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: background-color 0.2s ease;
}

.fc-entry-card:hover {
  background: rgba(32, 32, 32, 0.45);
}

.fc-entry-code {
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-entry-q {
  margin: 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 20px;
  line-height: 1.35;
  color: var(--fc-white);
}

.fc-entry-a {
  margin: 4px 0 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 15.5px;
  line-height: 1.72;
  color: var(--fc-ice);
}

/* ─────────── Locked Chapters 02–12 Gate ─────────── */
.fc-gate-section {
  scroll-margin-top: 96px;
}

.fc-unlock-panel {
  padding: 40px 36px;
  border: 1px solid rgba(246, 226, 206, 0.35);
  background: linear-gradient(135deg, rgba(32, 32, 32, 0.72), rgba(17, 17, 18, 0.92));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.fc-unlock-kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.32em;
  color: var(--fc-sandstone);
}

.fc-unlock-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.fc-locked-grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--fc-edge);
  border-left: 1px solid var(--fc-edge);
}

.fc-locked-card {
  padding: 28px 24px;
  border-right: 1px solid var(--fc-edge);
  border-bottom: 1px solid var(--fc-edge);
  background: var(--fc-obsidian);
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  transition: background-color 0.25s ease;
}

.fc-locked-card:hover {
  background: var(--fc-smoke);
}

.fc-locked-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
}

.fc-locked-num {
  color: var(--fc-sandstone);
}

.fc-locked-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--fc-flint);
}

.fc-locked-title {
  margin: 6px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 21px;
  color: var(--fc-white);
}

.fc-locked-intro {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 14px;
  line-height: 1.65;
  color: var(--fc-flint);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.fc-locked-cta {
  margin-top: auto;
  padding-top: 14px;
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: rgba(246, 226, 206, 0.85);
}

.fc-empty {
  padding: 56px 28px;
  border: 1px solid var(--fc-edge);
  text-align: center;
}

@media (max-width: 960px) {
  .fc-almanac-hero-row,
  .fc-entries-grid {
    grid-template-columns: 1fr;
  }

  .fc-locked-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .fc-locked-grid {
    grid-template-columns: 1fr;
  }

  .fc-unlock-panel {
    padding: 28px 22px;
  }
}
</style>
