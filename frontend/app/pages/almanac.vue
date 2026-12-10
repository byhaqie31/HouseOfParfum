<template>
  <div>
    <!-- Editorial Hero -->
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">ARCHIVE</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">THE ALMANAC</span>
        </nav>

        <div class="fc-almanac-hero-row">
          <div>
            <p class="fc-eyebrow">OPEN PERFUMERY REFERENCE · VOLUME ONE</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">THE ALMANAC</h1>
            <p class="fc-lead" style="margin-top: 20px; max-width: 60ch;">
              A field guide to the perfumed world — {{ totalEntries }} concise answers on what perfume is,
              how it is composed, why it lives differently on each wearer, and how to care for your collection.
              Open to everyone; no login required.
            </p>
          </div>

          <div class="fc-almanac-cta-box">
            <p class="fc-summary-label">INTERACTIVE BOOK EDITION</p>
            <p class="fc-body" style="font-size: 14.5px; color: var(--fc-ice);">
              Create a free shelf to read The Almanac as a tactile turn-page volume inside your Vanity,
              paired with daily field notes.
            </p>
            <NuxtLink
              :to="auth.isLoggedIn ? '/user/almanac' : '/auth/register'"
              class="fc-primary-cta fc-primary-cta--full"
              style="margin-top: 18px;"
            >
              <span>{{ auth.isLoggedIn ? 'OPEN BOOK EDITION' : 'CREATE FREE ACCOUNT' }}</span>
              <span class="fc-primary-cta-arrow" aria-hidden="true">
                <Icon name="lucide:arrow-right" size="16" />
              </span>
            </NuxtLink>
          </div>
        </div>

        <!-- Search + Quick Jump Chapter Strip -->
        <div class="fc-almanac-controls">
          <div class="fc-search-wrap">
            <Icon name="lucide:search" size="16" class="fc-search-icon" />
            <input
              v-model="query"
              type="search"
              placeholder="Search questions, notes, concentration, storage, history..."
              aria-label="Search the Perfumery Almanac"
              class="fc-search-input"
            >
            <span class="fc-search-count">
              {{ visibleEntryCount }} / {{ totalEntries }}
            </span>
          </div>

          <nav class="fc-chapter-nav" aria-label="Almanac chapters">
            <a
              v-for="ch in chapters"
              :key="ch.id"
              :href="`#chapter-${ch.id}`"
              class="fc-chapter-pill"
            >
              <span class="fc-chapter-pill-num">{{ ch.number }}</span>
              <span>{{ ch.title }}</span>
            </a>
          </nav>
        </div>
      </div>
    </section>

    <!-- Full SSR Semantic Reference Chapters (AEO / GEO Gold) -->
    <section class="fc-band" aria-label="Perfumery Almanac chapters">
      <div class="fc-container">
        <div v-if="!filteredChapters.length" class="fc-empty">
          <p class="fc-eyebrow">NO MATCHING ENTRIES</p>
          <p class="fc-body" style="margin-top: 10px;">
            No entries matched "{{ query }}". Try searching for concentration, maceration, oud, or storage.
          </p>
          <button type="button" class="fc-primary-cta" style="margin-top: 20px;" @click="query = ''">
            CLEAR SEARCH
          </button>
        </div>

        <div v-else class="fc-chapters-stack">
          <section
            v-for="ch in filteredChapters"
            :id="`chapter-${ch.id}`"
            :key="ch.id"
            class="fc-chapter-section"
          >
            <header class="fc-chapter-head">
              <div class="fc-chapter-meta">
                <span class="fc-eyebrow">CHAPTER {{ ch.number }}</span>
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

    <EditorialJoinBand
      title="Keep the Almanac beside your shelf"
      subtitle="Unlock the turn-page edition, build your wardrobe, and log daily wears."
      cta-label="JOIN"
    />
  </div>
</template>

<script setup lang="ts">
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import { PERFUME_FAQ, type FaqChapter } from '~/data/perfume-faq'

definePageMeta({ layout: 'editorial' })

const auth = useAuthStore()
const api = useApi()

// SSR-fetched from live /almanac endpoint with full static fallback so every
// single Q&A entry renders in HTML for search engines & AI answer engines.
const { data: chapters } = await useAsyncData<FaqChapter[]>(
  'public-almanac',
  async () => {
    try {
      const res = await api.get('/almanac')
      const raw = Array.isArray(res) ? res : (res?.data ?? [])
      const mapped: FaqChapter[] = raw.map((ch: any) => ({
        id: ch.slug ?? String(ch.id),
        number: ch.number,
        title: ch.title,
        intro: ch.intro,
        entries: (ch.entries ?? []).map((e: any) => ({
          q: e.q ?? e.question ?? '',
          a: e.a ?? e.answer ?? '',
        })),
      }))
      return mapped.length ? mapped : PERFUME_FAQ
    }
    catch {
      return PERFUME_FAQ
    }
  },
  { default: () => PERFUME_FAQ },
)

const totalEntries = computed(() =>
  chapters.value.reduce((sum, ch) => sum + ch.entries.length, 0),
)

const allFaqItems = computed(() =>
  chapters.value.flatMap((ch) => ch.entries.map((e) => ({ q: e.q, a: e.a }))),
)

useEditorialSeo({
  title: 'The Perfumery Almanac — 12 Chapters of Fragrance Reference',
  description:
    'Read the complete House of Parfum Almanac — 12 chapters and 88 clear answers on perfume concentration, notes, maceration, skin chemistry, storage, history, and choosing fragrances.',
  path: '/almanac',
  type: 'article',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'The Almanac', path: '/almanac' },
  ],
  faqs: allFaqItems.value.slice(0, 60),
})

const query = ref('')

const filteredChapters = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return chapters.value
  return chapters.value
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

const visibleEntryCount = computed(() =>
  filteredChapters.value.reduce((sum, ch) => sum + ch.entries.length, 0),
)
</script>

<style scoped>
.fc-almanac-hero-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.75fr);
  gap: 48px;
  align-items: end;
}

.fc-almanac-cta-box {
  padding: 26px 24px;
  border: 1px solid var(--fc-edge);
  background: var(--fc-void);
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
  padding: 0 96px 0 48px;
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

.fc-chapter-pill-num {
  color: var(--fc-sandstone);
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
}
</style>
