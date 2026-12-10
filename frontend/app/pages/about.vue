<template>
  <div>
    <!-- ─────────── Section 1: Monolithic Split Hero ─────────── -->
    <section id="hero" class="fc-hero" aria-label="House of Parfum overview">
      <div class="fc-hero-layout">
        <!-- Left: 1:1 Gallery + Frosted Arrows + Progress Bar + 8 Thumbnails -->
        <div class="fc-gallery">
          <div class="fc-gallery-stage">
            <Transition name="fc-fade" mode="out-in">
              <img
                :key="currentSlide.src"
                :src="currentSlide.src"
                :alt="currentSlide.alt"
                class="fc-gallery-img"
                :class="{ 'is-mono': currentSlide.mono }"
              >
            </Transition>

            <div class="fc-gallery-caption">
              <span class="fc-gallery-plate">{{ currentSlide.plate }}</span>
              <span v-if="currentSlide.caption" class="fc-gallery-meta">
                {{ currentSlide.caption }}
              </span>
            </div>

            <button
              type="button"
              class="fc-arrow fc-arrow--prev"
              aria-label="Previous plate"
              @click="prevSlide"
            >
              <Icon name="lucide:chevron-left" size="22" />
            </button>
            <button
              type="button"
              class="fc-arrow fc-arrow--next"
              aria-label="Next plate"
              @click="nextSlide"
            >
              <Icon name="lucide:chevron-right" size="22" />
            </button>

            <div class="fc-progress" aria-hidden="true">
              <div
                class="fc-progress-fill"
                :style="{ width: `${((activeSlide + 1) / gallerySlides.length) * 100}%` }"
              />
            </div>
          </div>

          <div class="fc-thumbs" role="tablist" aria-label="Gallery plates">
            <button
              v-for="(slide, idx) in gallerySlides"
              :key="slide.id"
              type="button"
              role="tab"
              class="fc-thumb"
              :class="{ 'is-active': activeSlide === idx }"
              :aria-selected="activeSlide === idx"
              :aria-label="`View ${slide.plate}`"
              @click="activeSlide = idx"
            >
              <img
                :src="slide.src"
                :alt="slide.alt"
                class="fc-thumb-img"
                :class="{ 'is-mono': slide.mono }"
                loading="lazy"
              >
            </button>
          </div>
        </div>

        <!-- Right: Sticky Editorial Rail -->
        <div class="fc-rail">
          <div class="fc-crest-badge" aria-label="House of Parfum Edition I">
            <svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" class="fc-crest-svg">
              <rect x="0.75" y="0.75" width="110.5" height="34.5" stroke="rgba(255,255,255,0.42)" stroke-width="1" />
              <line x1="36" y1="0.75" x2="36" y2="35.25" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
              <rect x="14.5" y="7" width="7" height="4" stroke="#E2E2E2" stroke-width="1" />
              <line x1="16" y1="11" x2="16" y2="13.5" stroke="#E2E2E2" stroke-width="1" />
              <line x1="20" y1="11" x2="20" y2="13.5" stroke="#E2E2E2" stroke-width="1" />
              <rect x="11" y="13.5" width="14" height="15.5" stroke="#E2E2E2" stroke-width="1" />
              <line x1="14.5" y1="16.5" x2="14.5" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
              <line x1="18" y1="16.5" x2="18" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
              <line x1="21.5" y1="16.5" x2="21.5" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
              <text x="44" y="16" fill="#E2E2E2" font-family="'Barlow Semi Condensed', sans-serif" font-size="8.5" letter-spacing="2.2">MAISON</text>
              <text x="44" y="27" fill="#9C9EA1" font-family="'Barlow Semi Condensed', sans-serif" font-size="8" letter-spacing="2.2">EDITION I</text>
            </svg>
          </div>

          <p class="fc-eyebrow fc-eyebrow--ice">OVERVIEW · FRAGRANCE COMPANION</p>

          <h1 class="fc-hero-title">HOUSE OF PARFUM</h1>

          <p class="fc-hero-metric">24,000+ FRAGRANCES</p>

          <p class="fc-hero-overview">
            A quiet home for your personal fragrance archive — catalogue every bottle on your shelf,
            keep a daily wear diary, and explore the Perfumery Almanac.
          </p>

          <div class="fc-cta-stack">
            <NuxtLink
              :to="auth.isLoggedIn ? '/user/today' : '/auth/register'"
              class="fc-primary-cta fc-primary-cta--full"
            >
              <span>{{ auth.isLoggedIn ? 'OPEN YOUR VANITY' : 'BEGIN YOUR SHELF' }}</span>
              <span class="fc-primary-cta-arrow" aria-hidden="true">
                <Icon name="lucide:arrow-right" size="16" />
              </span>
            </NuxtLink>

            <NuxtLink
              v-if="!auth.isLoggedIn"
              to="/auth/login"
              class="fc-secondary-link"
            >
              ALREADY A MEMBER · SIGN IN
              <Icon name="lucide:arrow-right" size="13" />
            </NuxtLink>
          </div>

          <!-- Two stacked hairline accordions -->
          <div class="fc-accordions">
            <div class="fc-acc" :class="{ 'is-open': openAcc === 'specs' }">
              <button
                type="button"
                class="fc-acc-trigger"
                :aria-expanded="openAcc === 'specs'"
                @click="toggleAcc('specs')"
              >
                <span>INSIDE THE ARCHIVE</span>
                <span class="fc-acc-plus" aria-hidden="true">
                  <span class="fc-acc-bar fc-acc-bar--h" />
                  <span class="fc-acc-bar fc-acc-bar--v" />
                </span>
              </button>
              <div class="fc-acc-body">
                <div class="fc-acc-inner">
                  <dl class="fc-spec-list">
                    <div class="fc-spec-row">
                      <dt>CATALOGUE</dt>
                      <dd>24,000+ FRAGRANCES</dd>
                    </div>
                    <div class="fc-spec-row">
                      <dt>ALMANAC</dt>
                      <dd>12 CHAPTERS · CH. 01 OPEN</dd>
                    </div>
                    <div class="fc-spec-row">
                      <dt>SPECTRUM</dt>
                      <dd>7 OLFACTORY FAMILIES</dd>
                    </div>
                    <div class="fc-spec-row">
                      <dt>ACCESS</dt>
                      <dd>PRIVATE &amp; FREE</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            <div class="fc-acc" :class="{ 'is-open': openAcc === 'philosophy' }">
              <button
                type="button"
                class="fc-acc-trigger"
                :aria-expanded="openAcc === 'philosophy'"
                @click="toggleAcc('philosophy')"
              >
                <span>THE PHILOSOPHY</span>
                <span class="fc-acc-plus" aria-hidden="true">
                  <span class="fc-acc-bar fc-acc-bar--h" />
                  <span class="fc-acc-bar fc-acc-bar--v" />
                </span>
              </button>
              <div class="fc-acc-body">
                <div class="fc-acc-inner">
                  <ul class="fc-bullet-list">
                    <li>Wear what moves you. Remember what did.</li>
                    <li>Catalogue full flacons, travel sprays, and discovery decants in one quiet shelf.</li>
                    <li>Record daily wears with weather, mood, longevity, and personal tasting notes.</li>
                    <li>Zero social feeds, zero advertisements — built purely as a private collector's instrument.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────── Section 2: Editorial 3-Tab Feature Matrix ─────────── -->
    <section id="rituals" class="fc-ftabs" aria-label="Three fragrance rituals">
      <div class="fc-ftabs-inner">
        <div class="fc-ftabs-bar" role="tablist" aria-label="House of Parfum rituals">
          <button
            v-for="(tab, idx) in featureTabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="fc-ftab"
            :class="{ 'is-active': activeTab === idx }"
            :aria-selected="activeTab === idx"
            @click="activeTab = idx"
          >
            <span class="fc-ftab-num">{{ tab.num }}</span>
            <span class="fc-ftab-label">{{ tab.tabLabel }}</span>
          </button>
        </div>

        <Transition name="fc-fade" mode="out-in">
          <div :key="currentTab.id" class="fc-ftab-panel" role="tabpanel">
            <div class="fc-ftab-media">
              <img
                :src="currentTab.image"
                :alt="currentTab.heading"
                class="fc-ftab-img"
              >
            </div>

            <div class="fc-ftab-copy">
              <div class="fc-ftab-kicker-row">
                <span class="fc-ftab-icon" aria-hidden="true">
                  <svg v-if="currentTab.icon === 'column'" viewBox="0 0 44 44" fill="none">
                    <line x1="10" y1="8" x2="34" y2="8" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="12" y1="12" x2="32" y2="12" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="15" y1="12" x2="15" y2="33" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="22" y1="12" x2="22" y2="33" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="29" y1="12" x2="29" y2="33" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="12" y1="33" x2="32" y2="33" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="9" y1="37" x2="35" y2="37" stroke="#F6E2CE" stroke-width="1.1" />
                  </svg>
                  <svg v-else-if="currentTab.icon === 'codex'" viewBox="0 0 44 44" fill="none">
                    <rect x="10" y="7" width="24" height="30" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="15" y1="7" x2="15" y2="37" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="19" y1="15" x2="29" y2="15" stroke="#F6E2CE" stroke-width="1" />
                    <line x1="19" y1="20" x2="29" y2="20" stroke="#F6E2CE" stroke-width="1" />
                    <line x1="19" y1="25" x2="26" y2="25" stroke="#F6E2CE" stroke-width="1" />
                  </svg>
                  <svg v-else viewBox="0 0 44 44" fill="none">
                    <circle cx="22" cy="22" r="13" stroke="#F6E2CE" stroke-width="1.1" />
                    <circle cx="22" cy="22" r="3" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="22" y1="4" x2="22" y2="11" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="22" y1="33" x2="22" y2="40" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="4" y1="22" x2="11" y2="22" stroke="#F6E2CE" stroke-width="1.1" />
                    <line x1="33" y1="22" x2="40" y2="22" stroke="#F6E2CE" stroke-width="1.1" />
                  </svg>
                </span>
                <span class="fc-ftab-eyebrow">{{ currentTab.tabLabel }}</span>
              </div>

              <h2 class="fc-ftab-heading">{{ currentTab.heading }}</h2>
              <p class="fc-ftab-body">{{ currentTab.body }}</p>

              <!-- Direct link to each ritual's dedicated public SEO page -->
              <div class="fc-ftab-actions">
                <NuxtLink :to="currentTab.publicTo" class="fc-ghost-link">
                  <span>{{ currentTab.cta }}</span>
                  <Icon name="lucide:arrow-right" size="14" />
                </NuxtLink>
                <NuxtLink
                  v-if="!auth.isLoggedIn"
                  to="/auth/register"
                  class="fc-ftab-register"
                >
                  CREATE ACCOUNT →
                </NuxtLink>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <!-- ─────────── Section 3: Interactive Flacon Exhibit ─────────── -->
    <AboutExhibit :show-full-link="true" />

    <!-- ─────────── Section 4: Public Almanac Preview & AEO/GEO Q&A ─────────── -->
    <section class="fc-band fc-almanac-teaser" aria-label="The Perfumery Almanac preview">
      <div class="fc-container">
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

    <EditorialFaq
      eyebrow="ABOUT HOUSE OF PARFUM"
      heading="Frequently Asked Questions"
      :items="aboutFaqs"
    />

    <!-- ─────────── Section 5: Stark #E2E2E2 Light-Contrast Join Band ─────────── -->
    <EditorialJoinBand />
  </div>
</template>

<script setup lang="ts">
import AboutExhibit from '~/components/AboutExhibit.vue'
import EditorialFaq from '~/components/EditorialFaq.vue'
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import { showcaseImageFor } from '~/data/showcase-images'
import type { SeoFaqItem } from '~/composables/useEditorialSeo'

definePageMeta({ layout: 'editorial' })

const aboutFaqs: SeoFaqItem[] = [
  {
    q: 'What is House of Parfum?',
    a: 'House of Parfum is a private personal fragrance archive and perfume tracker where you can catalogue every bottle, travel spray, and decant you own, log daily wears in a scent journal, receive weather-aware daily suggestions, and consult a 12-chapter Perfumery Almanac.',
  },
  {
    q: 'Is House of Parfum free to use?',
    a: 'Yes. Creating your shelf, searching the 24,000+ fragrance discovery catalogue, logging unlimited daily wears, and reading the full Perfumery Almanac are completely free and private by default — with zero ads and zero social noise.',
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

const auth = useAuthStore()
const api = useApi()

interface ShowcasePerfume {
  id: number
  brand: string
  name: string
  rating?: number | null
}

const { data: showcase } = await useAsyncData<ShowcasePerfume[]>(
  'about-showcase',
  () => api.get('/perfume?sort=rating&per_page=8').then((res) => res.data ?? []),
  { default: () => [] },
)

interface GallerySlide {
  id: string
  src: string
  alt: string
  plate: string
  caption?: string
  mono?: boolean
}

const staticPlates: GallerySlide[] = [
  {
    id: 'plate-01',
    src: '/images/perfumes/perfume-3.png',
    alt: 'Sculptural amber glass flacon in obsidian studio lighting',
    plate: 'PLATE 01',
    caption: 'THE MONOLITH FLACON · EXTRAIT DE PARFUM',
  },
  {
    id: 'plate-02',
    src: '/images/perfumes/perfume-2.png',
    alt: 'Dark glass perfume vessel veiled in aromatic smoke',
    plate: 'PLATE 02',
    caption: 'SILLAGE STUDY · INCENSE & AMBER',
  },
  {
    id: 'plate-03',
    src: '/images/perfumes/perfume-5.png',
    alt: 'Nocturnal amber flacon surrounded by vanilla pods and warm light',
    plate: 'PLATE 03',
    caption: 'NOCTURNAL ARCHIVE · RESIN & SPICE',
  },
  {
    id: 'plate-04',
    src: '/images/perfumes/perfume-8.png',
    alt: 'Architectural shelf of minimalist amber glass bottles',
    plate: 'PLATE 04',
    caption: 'THE SHELF · CURATED COLLECTION',
  },
  {
    id: 'plate-05',
    src: '/images/perfumes/perfume-1.png',
    alt: 'Cut-crystal perfume flacon in raking golden light',
    plate: 'PLATE 05',
    caption: 'ATOMIZATION · MORNING LIGHT',
  },
  {
    id: 'plate-06',
    src: '/images/perfumes/perfume-6.png',
    alt: 'Minimal square eau de parfum bottle on dark stone',
    plate: 'PLATE 06',
    caption: 'FORM & PROPORTION · EAU DE PARFUM',
  },
  {
    id: 'plate-07',
    src: '/auth/login-hero.png',
    alt: 'Monochrome chiaroscuro study of a smoking perfume vessel',
    plate: 'PLATE 07',
    caption: 'VAPOR STUDY · MONOCHROME',
    mono: true,
  },
  {
    id: 'plate-08',
    src: '/images/perfumes/perfume-4.png',
    alt: 'Rose-tinted cut glass flacon on dark marble',
    plate: 'PLATE 08',
    caption: 'FLORAL HEART · PETAL & CRYSTAL',
  },
]

const gallerySlides = computed<GallerySlide[]>(() => {
  const list = [...staticPlates]
  const top = showcase.value ?? []
  for (let i = 0; i < Math.min(4, top.length); i++) {
    const p = top[i]
    if (!p) continue
    const slot = list[i + 4]
    if (slot) {
      list[i + 4] = {
        ...slot,
        src: slot.src || showcaseImageFor(p.id),
        caption: `${p.brand.toUpperCase()} — ${p.name.toUpperCase()}${p.rating != null ? ` · ★ ${p.rating}` : ''}`,
      }
    }
  }
  return list
})

const activeSlide = ref(0)
const currentSlide = computed(() => gallerySlides.value[activeSlide.value] ?? gallerySlides.value[0]!)

function prevSlide() {
  activeSlide.value = (activeSlide.value - 1 + gallerySlides.value.length) % gallerySlides.value.length
}

function nextSlide() {
  activeSlide.value = (activeSlide.value + 1) % gallerySlides.value.length
}

const openAcc = ref<'specs' | 'philosophy' | null>(null)
function toggleAcc(key: 'specs' | 'philosophy') {
  openAcc.value = openAcc.value === key ? null : key
}

const featureTabs = [
  {
    id: 'shelf',
    num: '01',
    tabLabel: 'THE SHELF',
    icon: 'column' as const,
    image: '/images/perfumes/perfume-8.png',
    heading: 'Order From Obsession',
    body: 'Every bottle on your vanity carries provenance — house, perfumer, concentration, size, and the day it arrived. Decants, travel vials, and full flacons live side by side in a calm visual index.',
    cta: 'EXPLORE THE SHELF',
    publicTo: '/wardrobe',
  },
  {
    id: 'journal',
    num: '02',
    tabLabel: 'THE JOURNAL',
    icon: 'codex' as const,
    image: '/images/perfumes/perfume-5.png',
    heading: 'A Diary Written in Scent',
    body: 'A brief entry for each wear: what you sprayed, how many times, how the weather held it, and how it sat with you hours later. Over seasons, your taste reveals itself in clear print.',
    cta: 'EXPLORE THE JOURNAL',
    publicTo: '/journal',
  },
  {
    id: 'ritual',
    num: '03',
    tabLabel: 'DAILY RITUAL',
    icon: 'sundial' as const,
    image: '/images/perfumes/perfume-1.png',
    heading: 'Guided by Weather & Skin',
    body: 'Each morning, Today draws a thoughtful recommendation from what you already own, the air outside, and what you wore yesterday — paired with a quiet perfumery note from the Almanac.',
    cta: 'EXPLORE DAILY RITUAL',
    publicTo: '/ritual',
  },
]

const activeTab = ref(0)
const currentTab = computed(() => featureTabs[activeTab.value] ?? featureTabs[0]!)
</script>

<style scoped>
/* ─────────── Section 1: Monolithic Split Hero ─────────── */
.fc-hero {
  max-width: 1352px;
  margin: 0 auto;
  padding: 121px 40px 44px;
}

.fc-hero-layout {
  display: flex;
  align-items: flex-start;
  gap: 38px;
}

.fc-gallery {
  flex: 1 1 771px;
  max-width: 771px;
  min-width: 0;
}

.fc-gallery-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: #0b0b0c;
  overflow: hidden;
}

.fc-gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.64) contrast(1.08) brightness(0.92);
}

.fc-gallery-img.is-mono {
  filter: grayscale(1) contrast(1.2) brightness(0.94);
}

.fc-gallery-caption {
  position: absolute;
  left: 20px;
  bottom: 20px;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 14px;
  background: rgba(17, 17, 18, 0.68);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.fc-gallery-plate {
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-gallery-meta {
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.85);
}

.fc-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 60px;
  height: 60px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(22.5px);
  -webkit-backdrop-filter: blur(22.5px);
  border: none;
  color: var(--fc-white);
  cursor: pointer;
  transition: background-color 0.25s ease;
}

.fc-arrow:hover {
  background: rgba(0, 0, 0, 0.56);
}

.fc-arrow--prev { left: 0; }
.fc-arrow--next { right: 0; }

.fc-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: rgba(237, 237, 237, 0.25);
  z-index: 6;
}

.fc-progress-fill {
  height: 100%;
  background: var(--fc-ice);
  transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.fc-thumbs {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 9px;
  margin-top: 12px;
}

.fc-thumb {
  aspect-ratio: 1 / 1;
  padding: 0;
  background: #0b0b0c;
  border: 1px solid rgba(237, 237, 237, 0.2);
  overflow: hidden;
  cursor: pointer;
  opacity: 0.48;
  transition: opacity 0.25s ease, border-color 0.25s ease;
}

.fc-thumb:hover {
  opacity: 0.82;
}

.fc-thumb.is-active {
  opacity: 1;
  border-color: var(--fc-white);
}

.fc-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.6) contrast(1.06);
}

.fc-thumb-img.is-mono {
  filter: grayscale(1) contrast(1.18);
}

/* Right Sticky Rail */
.fc-rail {
  flex: 0 0 463px;
  width: 463px;
  position: sticky;
  top: 80px;
  padding-top: 48px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.fc-crest-badge {
  width: 112px;
  height: 36px;
}

.fc-crest-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.fc-hero-title {
  margin: 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: clamp(26px, 2.35vw, 34px);
  line-height: 1.12;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--fc-white);
}

.fc-hero-metric {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 26px;
  line-height: 1.06;
  letter-spacing: 0.24em;
  color: var(--fc-sandstone);
}

.fc-hero-overview {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 15.5px;
  line-height: 1.7;
  letter-spacing: 0.015em;
  color: var(--fc-ice);
}

.fc-cta-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 6px;
}

.fc-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--fc-flint);
  text-decoration: none;
  transition: color 0.2s ease;
}

.fc-secondary-link:hover {
  color: var(--fc-sandstone);
}

.fc-accordions {
  margin-top: 8px;
  border-top: 1px solid rgba(237, 237, 237, 0.5);
}

.fc-acc {
  border-bottom: 1px solid rgba(237, 237, 237, 0.5);
  transition: background-color 0.25s ease;
}

.fc-acc:hover,
.fc-acc.is-open {
  background: var(--fc-smoke);
}

.fc-acc-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 16px;
  background: transparent;
  border: none;
  color: var(--fc-white);
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 15px;
  line-height: 1.06;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  cursor: pointer;
  text-align: left;
  transition: color 0.2s ease;
}

.fc-acc:hover .fc-acc-trigger {
  color: var(--fc-sandstone);
}

.fc-acc.is-open .fc-acc-trigger {
  color: var(--fc-white);
}

.fc-acc-plus {
  position: relative;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.fc-acc.is-open .fc-acc-plus {
  transform: rotate(45deg);
}

.fc-acc-bar {
  position: absolute;
  background: currentColor;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.fc-acc-bar--h { width: 16px; height: 1px; }
.fc-acc-bar--v { width: 1px; height: 16px; }

.fc-acc-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.fc-acc.is-open .fc-acc-body {
  grid-template-rows: 1fr;
}

.fc-acc-inner {
  overflow: hidden;
  padding: 0 16px;
}

.fc-spec-list {
  margin: 0 0 22px;
  padding: 0;
}

.fc-spec-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid rgba(237, 237, 237, 0.16);
}

.fc-spec-row dt {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--fc-flint);
}

.fc-spec-row dd {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--fc-ice);
  text-align: right;
}

.fc-bullet-list {
  margin: 0 0 24px;
  padding: 12px 0 0 18px;
  border-top: 1px solid rgba(237, 237, 237, 0.16);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fc-bullet-list li {
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 15px;
  line-height: 1.65;
  letter-spacing: 0.02em;
  color: var(--fc-ice);
}

/* ─────────── Section 2: Editorial 3-Tab Feature Matrix ─────────── */
.fc-ftabs {
  padding: 76px 24px 80px;
}

.fc-ftabs-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.fc-ftabs-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 0.5px solid rgba(237, 237, 237, 0.2);
}

.fc-ftab {
  position: relative;
  height: 105px;
  padding: 22px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  background: transparent;
  border: none;
  border-right: 0.5px solid rgba(237, 237, 237, 0.2);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.25s ease;
}

.fc-ftab:last-child {
  border-right: none;
}

.fc-ftab:hover {
  background: rgba(32, 32, 32, 0.55);
}

.fc-ftab.is-active {
  background: var(--fc-smoke);
}

.fc-ftab.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--fc-white);
}

.fc-ftab-num {
  font-family: var(--fc-cond);
  font-weight: 300;
  font-size: 16px;
  letter-spacing: 0.22em;
  color: var(--fc-flint);
  transition: color 0.25s ease;
}

.fc-ftab:hover .fc-ftab-num,
.fc-ftab.is-active .fc-ftab-num {
  color: var(--fc-sandstone);
}

.fc-ftab-label {
  font-family: var(--fc-cond);
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--fc-flint);
  transition: color 0.25s ease;
}

.fc-ftab:hover .fc-ftab-label {
  color: var(--fc-sandstone);
}

.fc-ftab.is-active .fc-ftab-label {
  color: var(--fc-white);
}

.fc-ftab-panel {
  margin-top: 52px;
  min-height: 576px;
  display: grid;
  grid-template-columns: minmax(0, 576px) 1fr;
  align-items: center;
  gap: 48px;
}

.fc-ftab-media {
  width: 100%;
  max-width: 576px;
  aspect-ratio: 1 / 1;
  background: #0b0b0c;
  overflow: hidden;
  border: 1px solid rgba(237, 237, 237, 0.14);
}

.fc-ftab-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.62) contrast(1.08) brightness(0.92);
}

.fc-ftab-copy {
  max-width: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fc-ftab-kicker-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.fc-ftab-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}

.fc-ftab-icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.fc-ftab-eyebrow {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--fc-sandstone);
}

.fc-ftab-heading {
  margin: 4px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 32px;
  line-height: 1.32;
  letter-spacing: -0.01em;
  color: var(--fc-white);
}

.fc-ftab-body {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 18px;
  line-height: 32px;
  letter-spacing: 0.02em;
  color: var(--fc-ice);
}

.fc-ftab-actions {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.fc-ftab-register {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
  text-decoration: none;
  transition: color 0.2s ease;
}

.fc-ftab-register:hover {
  color: var(--fc-sandstone);
}

/* ─────────── Section 4: Public Archive & Almanac Teaser ─────────── */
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

@media (max-width: 1120px) {
  .fc-hero {
    padding: 108px 24px 40px;
  }

  .fc-hero-layout {
    flex-direction: column;
    gap: 40px;
  }

  .fc-gallery {
    max-width: 100%;
    width: 100%;
  }

  .fc-rail {
    position: static;
    width: 100%;
    flex: none;
    padding-top: 0;
  }

  .fc-ftab-panel {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .fc-ftab-media {
    max-width: 100%;
  }

  .fc-ftab-copy {
    max-width: 100%;
    margin: 0;
  }

  .fc-teaser-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 780px) {
  .fc-thumbs {
    grid-template-columns: repeat(4, 1fr);
  }

  .fc-ftabs-bar {
    grid-template-columns: 1fr;
  }

  .fc-ftab {
    height: auto;
    gap: 8px;
    border-right: none;
    border-bottom: 0.5px solid rgba(237, 237, 237, 0.2);
  }

  .fc-ftab:last-child {
    border-bottom: none;
  }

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
