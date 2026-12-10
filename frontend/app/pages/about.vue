<template>
  <div>
    <!-- ─────────── Section 1: 100svh Full-Bleed Cinematic Hero ─────────── -->
    <AboutCinemaHero />

    <!-- ─────────── Section 2: Monumental 3-Column Feature Triptych (Forum homepage cadence) ─────────── -->
    <section id="pillars" class="fc-featured" aria-label="House of Parfum core features">
      <div class="fc-featured-inner">
        <NuxtLink
          v-for="item in featuredPillars"
          :key="item.to"
          :to="item.to"
          class="fc-featured-card"
        >
          <div class="fc-featured-media">
            <img
              :src="item.image"
              :alt="item.alt"
              class="fc-featured-img"
              loading="lazy"
            >
            <div class="fc-featured-vignette" aria-hidden="true" />
            <span class="fc-featured-badge">{{ item.index }}</span>
          </div>

          <h2 class="fc-featured-title">{{ item.title }}</h2>
          <p class="fc-featured-sub">{{ item.subtitle }}</p>
          <span class="fc-featured-meta">{{ item.meta }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- ─────────── Section 3: Interactive Flacon Exhibit ─────────── -->
    <AboutExhibit :show-full-link="true" />

    <!-- ─────────── Section 4: Inside the Archive & Almanac Teaser ─────────── -->
    <section class="fc-band" aria-label="Inside the Archive and Perfumery Almanac">
      <div class="fc-container">
        <div class="fc-stat-strip" style="margin-bottom: 64px;">
          <div class="fc-stat-cell">
            <span class="fc-stat-val">24,000+</span>
            <span class="fc-stat-label">INDEXED FRAGRANCES</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">7</span>
            <span class="fc-stat-label">OLFACTORY FAMILIES</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">12</span>
            <span class="fc-stat-label">ALMANAC CHAPTERS</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">FREE</span>
            <span class="fc-stat-label">PRIVATE &amp; AD-FREE</span>
          </div>
        </div>

        <div class="fc-teaser-grid">
          <div>
            <p class="fc-eyebrow">PERFUMERY REFERENCE VOLUME</p>
            <h2 class="fc-section-h2" style="margin-top: 14px;">
              Read Chapter 01 of the Almanac — unlock all 12 inside.
            </h2>
            <p class="fc-body" style="margin-top: 16px; max-width: 54ch;">
              Begin with Chapter 01 (About Perfume) with no account required, then sign in free to
              unlock Chapters 02 through 12 covering perfumery history, composition, concentration,
              storage, and the interactive flip-book edition inside your Vanity.
            </p>
            <div class="fc-subhero-actions">
              <NuxtLink to="/almanac" class="fc-primary-cta">
                <span>READ THE ALMANAC</span>
                <span class="fc-primary-cta-arrow" aria-hidden="true">
                  <Icon name="lucide:arrow-right" size="16" />
                </span>
              </NuxtLink>
              <NuxtLink to="/anatomy" class="fc-ghost-link">
                <span>EXPLORE SCENT ANATOMY</span>
                <Icon name="lucide:arrow-right" size="14" />
              </NuxtLink>
            </div>
          </div>

          <div class="fc-teaser-cards">
            <NuxtLink to="/wardrobe" class="fc-index-card">
              <span class="fc-index-num">01</span>
              <span class="fc-index-title">The Shelf</span>
              <span class="fc-index-desc">Organize full bottles, travel sprays, and decants across 7 scent families.</span>
            </NuxtLink>
            <NuxtLink to="/journal" class="fc-index-card">
              <span class="fc-index-num">02</span>
              <span class="fc-index-title">The Journal</span>
              <span class="fc-index-desc">Log daily wears, spray counts, climate notes, and skin longevity.</span>
            </NuxtLink>
            <NuxtLink to="/ritual" class="fc-index-card">
              <span class="fc-index-num">03</span>
              <span class="fc-index-title">Daily Ritual</span>
              <span class="fc-index-desc">Receive weather-aware daily suggestions drawn from what you own.</span>
            </NuxtLink>
            <NuxtLink to="/almanac" class="fc-index-card">
              <span class="fc-index-num">04</span>
              <span class="fc-index-title">The Almanac</span>
              <span class="fc-index-desc">Chapter 01 open publicly; sign in to unlock all 12 chapters and 88 entries.</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────── Section 5: AEO / GEO Q&A Band ─────────── -->
    <EditorialFaq
      eyebrow="ABOUT HOUSE OF PARFUM"
      heading="Frequently Asked Questions"
      :items="aboutFaqs"
    />

    <!-- ─────────── Section 6: Stark #E2E2E2 Light-Contrast Join Band ─────────── -->
    <EditorialJoinBand />
  </div>
</template>

<script setup lang="ts">
import AboutCinemaHero from '~/components/AboutCinemaHero.vue'
import AboutExhibit from '~/components/AboutExhibit.vue'
import EditorialFaq from '~/components/EditorialFaq.vue'
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import type { SeoFaqItem } from '~/composables/useEditorialSeo'

definePageMeta({ layout: 'editorial' })

const featuredPillars = [
  {
    index: '01',
    to: '/wardrobe',
    title: 'THE SHELF',
    subtitle: 'WARDROBE ARCHIVE',
    meta: '24,000+ FRAGRANCES',
    image: '/images/perfumes/perfume-8.png',
    alt: 'Architectural amber perfume flacons arranged on a dark shelf',
  },
  {
    index: '02',
    to: '/journal',
    title: 'THE JOURNAL',
    subtitle: 'DAILY WEAR DIARY',
    meta: 'SCENT MEMORY LOG',
    image: '/images/perfumes/perfume-5.png',
    alt: 'Candlelit amber glass perfume bottle for evening scent journaling',
  },
  {
    index: '03',
    to: '/ritual',
    title: 'DAILY RITUAL',
    subtitle: 'CLIMATE & MOOD PICK',
    meta: '7 OLFACTORY FAMILIES',
    image: '/images/perfumes/perfume-1.png',
    alt: 'Cut-crystal perfume flacon in morning light and aromatic mist',
  },
]

const aboutFaqs: SeoFaqItem[] = [
  {
    q: 'What is House of Parfum?',
    a: 'House of Parfum is a private personal fragrance archive and perfume tracker where you can catalogue every bottle, travel spray, and decant you own, log daily wears in a scent journal, receive weather-aware daily suggestions, and consult a 12-chapter Perfumery Almanac.',
  },
  {
    q: 'Is House of Parfum free to use?',
    a: 'Yes. Creating your shelf, searching the 24,000+ fragrance discovery catalogue, logging unlimited daily wears, and unlocking all 12 chapters of the Perfumery Almanac are completely free and private by default — with zero ads and zero social noise.',
  },
  {
    q: 'Can I browse the Perfumery Almanac and guides without signing in?',
    a: 'Yes. Chapter 01 of The Perfumery Almanac (About Perfume), the full Anatomy of a Scent guide, and all feature previews for The Shelf, The Journal, and Daily Ritual are open publicly. Sign in free to unlock Chapters 02 through 12 and the interactive turn-page Almanac.',
  },
  {
    q: 'How does House of Parfum organize perfumes?',
    a: 'Every bottle is indexed with its house, notes, concentration, bottle size, and arrival date, and mapped across seven tactile olfactory families — Floral, Woody & Oud, Aquatic & Fresh, Spicy & Leather, Powdery & Iris, Citrus, and Gourmand.',
  },
]

useEditorialSeo({
  title: 'Personal Fragrance Archive & Perfume Tracker',
  description:
    'House of Parfum is a quiet architectural archive to track your perfume collection, keep a daily scent wear journal, get weather-aware fragrance picks, and read a 12-chapter Perfumery Almanac.',
  path: '/about',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
  ],
  faqs: aboutFaqs,
  schemas: [
    {
      '@type': 'SoftwareApplication',
      name: 'House of Parfum',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'A private personal perfume wardrobe tracker, daily fragrance wear journal, weather-aware scent recommender, and perfumery reference almanac.',
    },
  ],
})
</script>

<style scoped>
/* ─────────── Section 2: Forum Homepage 3-Column Feature Triptych ─────────── */
.fc-featured {
  background: var(--fc-obsidian);
  padding: 104px 40px;
  scroll-margin-top: 80px;
}

.fc-featured-inner {
  max-width: 1202px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 384px));
  justify-content: center;
  gap: 25px;
}

.fc-featured-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  text-decoration: none;
  color: inherit;
}

.fc-featured-media {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: var(--fc-void);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.35s ease;
}

.fc-featured-card:hover .fc-featured-media {
  border-color: rgba(246, 226, 206, 0.45);
}

.fc-featured-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.56) contrast(1.1) brightness(0.84);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s ease;
}

.fc-featured-card:hover .fc-featured-img {
  transform: scale(1.045);
  filter: saturate(0.72) contrast(1.1) brightness(0.94);
}

.fc-featured-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, rgba(17, 17, 18, 0.65) 100%);
}

.fc-featured-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: rgba(246, 226, 206, 0.8);
}

.fc-featured-title {
  margin: 30px 0 0;
  font-family: var(--fc-serif);
  font-weight: 400;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: 0.24em;
  padding-left: 0.24em;
  text-transform: uppercase;
  color: var(--fc-white);
  transition: color 0.25s ease;
}

.fc-featured-card:hover .fc-featured-title {
  color: var(--fc-sandstone);
}

.fc-featured-sub {
  margin: 12px 0 0;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 13px;
  line-height: 1.1;
  letter-spacing: 0.34em;
  padding-left: 0.34em;
  text-transform: uppercase;
  color: var(--fc-flint);
}

.fc-featured-meta {
  margin-top: 10px;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.26em;
  padding-left: 0.26em;
  color: var(--fc-sandstone);
  opacity: 0.85;
}

/* ─────────── Section 4: Archive & Almanac Teaser ─────────── */
.fc-teaser-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 56px;
  align-items: center;
}

.fc-teaser-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border: 1px solid var(--fc-edge);
}

.fc-index-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 24px;
  border-right: 1px solid var(--fc-edge);
  border-bottom: 1px solid var(--fc-edge);
  text-decoration: none;
  transition: background-color 0.25s ease;
}

.fc-index-card:nth-child(2n) {
  border-right: none;
}

.fc-index-card:nth-child(n + 3) {
  border-bottom: none;
}

.fc-index-card:hover {
  background: var(--fc-smoke);
}

.fc-index-num {
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-index-title {
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 21px;
  color: var(--fc-white);
}

.fc-index-desc {
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 14px;
  line-height: 1.65;
  color: var(--fc-flint);
}

@media (max-width: 1024px) {
  .fc-featured {
    padding: 76px 24px;
  }

  .fc-featured-inner {
    grid-template-columns: 1fr;
    max-width: 440px;
    gap: 56px;
  }

  .fc-teaser-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 640px) {
  .fc-teaser-cards {
    grid-template-columns: 1fr;
  }

  .fc-index-card {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }

  .fc-index-card:last-child {
    border-bottom: none;
  }
}
</style>
