<template>
  <div class="fc-page">
    <!-- Subtle fixed SVG film-grain texture (Forum Cases ambient overlay) -->
    <div class="fc-grain" aria-hidden="true" />

    <!-- ─────────── Global Sticky Header (80px, blurred obsidian) ─────────── -->
    <header class="fc-header" :class="{ 'is-scrolled': scrolled }">
      <div class="fc-header-inner">
        <!-- Left navigation -->
        <nav class="fc-nav" aria-label="Primary sections">
          <a
            href="#hero"
            class="fc-nav-link"
            :class="{ 'is-active': activeSection === 'hero' }"
          >
            ARCHIVE
          </a>
          <a
            href="#rituals"
            class="fc-nav-link"
            :class="{ 'is-active': activeSection === 'rituals' }"
          >
            RITUALS
          </a>
          <a
            href="#exhibit"
            class="fc-nav-link"
            :class="{ 'is-active': activeSection === 'exhibit' }"
          >
            ANATOMY
          </a>
        </nav>

        <!-- Mobile menu toggle -->
        <button
          type="button"
          class="fc-mobile-toggle"
          aria-label="Toggle navigation"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <Icon :name="mobileMenuOpen ? 'lucide:x' : 'lucide:menu'" size="20" />
        </button>

        <!-- Center serif wordmark -->
        <NuxtLink to="/about" class="fc-wordmark">
          HOUSE OF PARFUM
        </NuxtLink>

        <!-- Right utility CTA + account icon -->
        <div class="fc-header-right">
          <NuxtLink
            :to="auth.isLoggedIn ? '/user/today' : '/auth/register'"
            class="fc-header-cta"
          >
            {{ auth.isLoggedIn ? 'OPEN VANITY' : 'CREATE SHELF' }}
          </NuxtLink>
          <NuxtLink
            :to="auth.isLoggedIn ? '/user/profile' : '/auth/login'"
            class="fc-header-icon"
            :aria-label="auth.isLoggedIn ? 'Your profile' : 'Sign in'"
          >
            <Icon name="lucide:user" size="20" />
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile drawer -->
      <div v-if="mobileMenuOpen" class="fc-mobile-drawer">
        <a href="#hero" class="fc-mobile-link" @click="mobileMenuOpen = false">ARCHIVE</a>
        <a href="#rituals" class="fc-mobile-link" @click="mobileMenuOpen = false">RITUALS</a>
        <a href="#exhibit" class="fc-mobile-link" @click="mobileMenuOpen = false">ANATOMY</a>
        <a href="#join" class="fc-mobile-link" @click="mobileMenuOpen = false">ENTER THE HOUSE</a>
        <NuxtLink
          :to="auth.isLoggedIn ? '/user/today' : '/auth/login'"
          class="fc-mobile-link is-accent"
          @click="mobileMenuOpen = false"
        >
          {{ auth.isLoggedIn ? 'OPEN VANITY →' : 'SIGN IN →' }}
        </NuxtLink>
      </div>
    </header>

    <main>
      <!-- ─────────── Section 1: Monolithic Split Hero ─────────── -->
      <section id="hero" class="fc-hero">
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

              <!-- Subtle museum plate caption (or live catalogue bottle metadata) -->
              <div class="fc-gallery-caption">
                <span class="fc-gallery-plate">{{ currentSlide.plate }}</span>
                <span v-if="currentSlide.caption" class="fc-gallery-meta">
                  {{ currentSlide.caption }}
                </span>
              </div>

              <!-- Left / Right frosted 60x60 glass arrows -->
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

              <!-- 2px bottom progress bar -->
              <div class="fc-progress" aria-hidden="true">
                <div
                  class="fc-progress-fill"
                  :style="{ width: `${((activeSlide + 1) / gallerySlides.length) * 100}%` }"
                />
              </div>
            </div>

            <!-- 8-item square thumbnail strip -->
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
            <!-- Custom hairline crest badge (echoes Forum's Patent Pending emblem) -->
            <div class="fc-crest-badge" aria-label="Archive Edition I">
              <svg viewBox="0 0 112 36" fill="none" xmlns="http://www.w3.org/2000/svg" class="fc-crest-svg">
                <rect x="0.75" y="0.75" width="110.5" height="34.5" stroke="rgba(255,255,255,0.42)" stroke-width="1" />
                <line x1="36" y1="0.75" x2="36" y2="35.25" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
                <!-- Minimal fluted flacon emblem -->
                <rect x="14.5" y="7" width="7" height="4" stroke="#E2E2E2" stroke-width="1" />
                <line x1="16" y1="11" x2="16" y2="13.5" stroke="#E2E2E2" stroke-width="1" />
                <line x1="20" y1="11" x2="20" y2="13.5" stroke="#E2E2E2" stroke-width="1" />
                <rect x="11" y="13.5" width="14" height="15.5" stroke="#E2E2E2" stroke-width="1" />
                <line x1="14.5" y1="16.5" x2="14.5" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
                <line x1="18" y1="16.5" x2="18" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
                <line x1="21.5" y1="16.5" x2="21.5" y2="26" stroke="rgba(246,226,206,0.7)" stroke-width="0.75" />
                <text x="44" y="16" fill="#E2E2E2" font-family="'Barlow Semi Condensed', sans-serif" font-size="8.5" letter-spacing="2.2">ARCHIVE</text>
                <text x="44" y="27" fill="#9C9EA1" font-family="'Barlow Semi Condensed', sans-serif" font-size="8" letter-spacing="2.2">EDITION I</text>
              </svg>
            </div>

            <p class="fc-eyebrow">PERSONAL FRAGRANCE ARCHIVE</p>

            <h1 class="fc-hero-title">THE VANITY</h1>

            <p class="fc-hero-metric">24,000+ SCENTS</p>

            <!-- Primary full-width sharp outline CTA (.fx-cta hover fill + arrow reveal) -->
            <div class="fc-cta-stack">
              <NuxtLink
                :to="auth.isLoggedIn ? '/user/today' : '/auth/register'"
                class="fc-primary-cta"
              >
                <span class="fc-primary-cta-label">
                  {{ auth.isLoggedIn ? 'OPEN YOUR VANITY' : 'BEGIN YOUR SHELF' }}
                </span>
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

            <!-- Two stacked hairline accordions (Forum's Dimensions & Materials pattern) -->
            <div class="fc-accordions">
              <!-- Accordion 1: Specs / Scale -->
              <div class="fc-acc" :class="{ 'is-open': openAcc === 'specs' }">
                <button
                  type="button"
                  class="fc-acc-trigger"
                  :aria-expanded="openAcc === 'specs'"
                  @click="toggleAcc('specs')"
                >
                  <span>ARCHIVE &amp; SPECIFICATIONS</span>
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
                        <dd>100+ PERFUMERY ENTRIES</dd>
                      </div>
                      <div class="fc-spec-row">
                        <dt>SPECTRUM</dt>
                        <dd>8 OLFACTORY WORLDS</dd>
                      </div>
                      <div class="fc-spec-row">
                        <dt>ACCESS</dt>
                        <dd>PRIVATE &amp; FREE</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              <!-- Accordion 2: Philosophy / Craft -->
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
      <section id="rituals" class="fc-ftabs">
        <div class="fc-ftabs-inner">
          <!-- 3-Column Hairline Tab Bar -->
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

          <!-- Asymmetric Editorial Split Panel -->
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
                  <!-- Custom 44px architectural line-art icon -->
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

                <NuxtLink
                  :to="auth.isLoggedIn ? currentTab.appTo : '/auth/register'"
                  class="fc-ftab-link"
                >
                  <span>{{ currentTab.cta }}</span>
                  <Icon name="lucide:arrow-right" size="14" />
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
      </section>

      <!-- ─────────── Section 3: Interactive Flacon Exhibit ─────────── -->
      <AboutExhibit />

      <!-- ─────────── Section 4: Stark #E2E2E2 Light-Contrast Join Band ─────────── -->
      <section id="join" class="fc-join">
        <div class="fc-join-inner">
          <!-- Left: Crest, Heading, Subline, Sharp Form -->
          <div class="fc-join-left">
            <!-- Fine-line architectural apothecary vessel crest (136px, echoes Forum's chariot) -->
            <svg
              viewBox="0 0 138 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="fc-join-crest"
              aria-hidden="true"
            >
              <line x1="8" y1="50" x2="130" y2="50" stroke="#111112" stroke-width="1.2" />
              <!-- Classical amphora / flacon silhouette flanked by laurel strokes -->
              <rect x="61" y="7" width="16" height="6" stroke="#111112" stroke-width="1.15" />
              <path d="M64 13V18L56 24V46H82V24L74 18V13" stroke="#111112" stroke-width="1.15" />
              <line x1="62" y1="26" x2="62" y2="42" stroke="#111112" stroke-width="0.85" />
              <line x1="69" y1="25" x2="69" y2="42" stroke="#111112" stroke-width="0.85" />
              <line x1="76" y1="26" x2="76" y2="42" stroke="#111112" stroke-width="0.85" />
              <!-- Left botanical branch -->
              <path d="M46 46C36 42 29 34 26 23" stroke="#111112" stroke-width="1" />
              <path d="M35 37L27 36M31 31L23 29M39 42L33 44" stroke="#111112" stroke-width="0.9" />
              <!-- Right botanical branch -->
              <path d="M92 46C102 42 109 34 112 23" stroke="#111112" stroke-width="1" />
              <path d="M103 37L111 36M107 31L115 29M99 42L105 44" stroke="#111112" stroke-width="0.9" />
            </svg>

            <h2 class="fc-join-title">Enter the House</h2>
            <p class="fc-join-sub">The shelf begins with one bottle.</p>

            <form
              v-if="!auth.isLoggedIn"
              class="fc-join-form"
              @submit.prevent="handleJoinSubmit"
            >
              <input
                v-model="joinEmail"
                type="email"
                placeholder="Enter email"
                aria-label="Email address"
                class="fc-join-input"
              >
              <button type="submit" class="fc-join-btn">
                JOIN
              </button>
            </form>

            <div v-else class="fc-join-form">
              <NuxtLink to="/user/today" class="fc-join-btn fc-join-btn--wide">
                OPEN YOUR VANITY
              </NuxtLink>
            </div>

            <p class="fc-join-legal">
              Private by default. Keep track of every bottle and daily wear without noise.
              See our <a href="#footer" class="fc-join-legal-link">Privacy Policy</a>.
            </p>
          </div>

          <!-- Right: 346x414 Obsidian Vignette Card with crisp 1px white inset square -->
          <div class="fc-join-card">
            <img
              src="/auth/login-hero.png"
              alt="Monochrome study of a smoking perfume flacon"
              class="fc-join-card-img"
            >
            <div class="fc-join-card-frame" aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>

    <!-- ─────────── Section 5: Monumental Architectural Footer ─────────── -->
    <footer id="footer" class="fc-footer">
      <!-- Ghostly monochrome backdrop -->
      <div class="fc-footer-bg" aria-hidden="true">
        <img src="/images/perfumes/perfume-2.png" alt="" class="fc-footer-bg-img">
        <div class="fc-footer-bg-fade" />
      </div>

      <div class="fc-footer-inner">
        <!-- Top row: Left nav columns + Center crest & wordmark -->
        <div class="fc-footer-top">
          <div class="fc-footer-cols">
            <div class="fc-footer-col">
              <h3 class="fc-footer-col-title">ARCHIVE</h3>
              <ul class="fc-footer-links">
                <li><NuxtLink :to="auth.isLoggedIn ? '/user/wardrobe' : '/auth/register'">Wardrobe</NuxtLink></li>
                <li><NuxtLink :to="auth.isLoggedIn ? '/user/journal' : '/auth/register'">Journal</NuxtLink></li>
                <li><NuxtLink :to="auth.isLoggedIn ? '/user/today' : '/auth/register'">Today</NuxtLink></li>
                <li><NuxtLink :to="auth.isLoggedIn ? '/user/almanac' : '/auth/register'">The Almanac</NuxtLink></li>
              </ul>
            </div>

            <div class="fc-footer-col">
              <h3 class="fc-footer-col-title">MAISON</h3>
              <ul class="fc-footer-links">
                <li><a href="#rituals">Three Rituals</a></li>
                <li><a href="#exhibit">Anatomy</a></li>
                <li><NuxtLink to="/auth/login">Sign In</NuxtLink></li>
                <li><a href="mailto:baihaqie@axelnova.tech">Contact</a></li>
              </ul>
            </div>
          </div>

          <!-- Centered monumental white emblem + wordmark -->
          <div class="fc-footer-brand">
            <svg viewBox="0 0 96 52" fill="none" xmlns="http://www.w3.org/2000/svg" class="fc-footer-crest" aria-hidden="true">
              <line x1="6" y1="47" x2="90" y2="47" stroke="#FFFFFF" stroke-width="1.2" />
              <rect x="41" y="7" width="14" height="5" stroke="#FFFFFF" stroke-width="1.15" />
              <path d="M44 12V16.5L36 22V43H60V22L52 16.5V12" stroke="#FFFFFF" stroke-width="1.15" />
              <line x1="42" y1="24" x2="42" y2="39" stroke="rgba(255,255,255,0.65)" stroke-width="0.85" />
              <line x1="48" y1="23" x2="48" y2="39" stroke="rgba(255,255,255,0.65)" stroke-width="0.85" />
              <line x1="54" y1="24" x2="54" y2="39" stroke="rgba(255,255,255,0.65)" stroke-width="0.85" />
              <path d="M29 43C22 39 17 32 15 23" stroke="rgba(255,255,255,0.75)" stroke-width="1" />
              <path d="M67 43C74 39 79 32 81 23" stroke="rgba(255,255,255,0.75)" stroke-width="1" />
            </svg>
            <span class="fc-footer-wordmark">HOUSE OF PARFUM</span>
          </div>

          <!-- Spacer to preserve exact symmetry on desktop -->
          <div class="fc-footer-spacer" aria-hidden="true" />
        </div>

        <!-- Bottom row: Socials + Copyright + Tracked Legal Micro-Links -->
        <div class="fc-footer-bottom">
          <div class="fc-footer-socials">
            <a href="#footer" aria-label="Instagram" class="fc-social-link">
              <Icon name="lucide:instagram" size="19" />
            </a>
            <a href="#footer" aria-label="Journal" class="fc-social-link">
              <Icon name="lucide:book-open" size="19" />
            </a>
            <a href="mailto:baihaqie@axelnova.tech" aria-label="Email" class="fc-social-link">
              <Icon name="lucide:mail" size="19" />
            </a>
          </div>

          <p class="fc-footer-copy">
            &copy; {{ new Date().getFullYear() }} HOUSE OF PARFUM &middot; AXEL NOVA VENTURES &mdash; ALL RIGHTS RESERVED
          </p>

          <div class="fc-footer-legal">
            <a href="#footer">PRIVACY POLICY</a>
            <a href="#footer">TERMS &amp; CONDITIONS</a>
            <a href="#footer">COOKIE POLICY</a>
            <span>SHAH ALAM, MY</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import AboutExhibit from '~/components/AboutExhibit.vue'
import { showcaseImageFor } from '~/data/showcase-images'

definePageMeta({ layout: false })

useHead({
  title: 'The Archive',
  meta: [
    {
      name: 'description',
      content: 'House of Parfum — a personal architectural archive for the fragrances you own, wear, and remember.',
    },
    { name: 'theme-color', content: '#111112' },
  ],
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@300;400;500;600;700&family=Barlow:wght@200;300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Shippori+Mincho+B1:wght@400;500;600;700&display=swap',
    },
  ],
})

const auth = useAuthStore()
const api = useApi()
const router = useRouter()

// Silently load top-rated bottles from the public catalogue to enrich plates 5–8.
// Fails gracefully to [] with no spinners or error states.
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
  // Enrich plates 5–8 with real top-rated catalogue titles when API responds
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

// Hero Accordions
const openAcc = ref<'specs' | 'philosophy' | null>(null)
function toggleAcc(key: 'specs' | 'philosophy') {
  openAcc.value = openAcc.value === key ? null : key
}

// Section 2: 3 Editorial Feature Tabs
const featureTabs = [
  {
    id: 'shelf',
    num: '01',
    tabLabel: 'THE SHELF',
    icon: 'column' as const,
    image: '/images/perfumes/perfume-8.png',
    heading: 'Order From Obsession',
    body: 'Every bottle on your vanity carries provenance — house, perfumer, concentration, size, and the day it arrived. Decants, travel vials, and full flacons live side by side in a calm visual index.',
    cta: 'EXPLORE WARDROBE',
    appTo: '/user/wardrobe',
  },
  {
    id: 'journal',
    num: '02',
    tabLabel: 'THE JOURNAL',
    icon: 'codex' as const,
    image: '/images/perfumes/perfume-5.png',
    heading: 'A Diary Written in Scent',
    body: 'A brief entry for each wear: what you sprayed, how many times, how the weather held it, and how it sat with you hours later. Over seasons, your taste reveals itself in clear print.',
    cta: 'OPEN THE JOURNAL',
    appTo: '/user/journal',
  },
  {
    id: 'ritual',
    num: '03',
    tabLabel: 'DAILY RITUAL',
    icon: 'sundial' as const,
    image: '/images/perfumes/perfume-1.png',
    heading: 'Guided by Weather & Skin',
    body: 'Each morning, Today draws a thoughtful recommendation from what you already own, the air outside, and what you wore yesterday — paired with a quiet perfumery note from the Almanac.',
    cta: 'VIEW TODAY’S PICK',
    appTo: '/user/today',
  },
]

const activeTab = ref(0)
const currentTab = computed(() => featureTabs[activeTab.value] ?? featureTabs[0]!)

// Join Band Form -> forwards to /auth/register with prefilled email
const joinEmail = ref('')
function handleJoinSubmit() {
  const email = joinEmail.value.trim()
  if (email) {
    router.push({ path: '/auth/register', query: { email } })
  }
  else {
    router.push('/auth/register')
  }
}

// Header scroll & active section tracking
const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const activeSection = ref<'hero' | 'rituals' | 'exhibit'>('hero')

function onScroll() {
  scrolled.value = window.scrollY > 24
  const exhibitEl = document.getElementById('exhibit')
  const ritualsEl = document.getElementById('rituals')
  const y = window.scrollY + 260
  if (exhibitEl && y >= exhibitEl.offsetTop) {
    activeSection.value = 'exhibit'
  }
  else if (ritualsEl && y >= ritualsEl.offsetTop) {
    activeSection.value = 'rituals'
  }
  else {
    activeSection.value = 'hero'
  }
}

onMounted(() => {
  auth.init()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
/* ──────────────────────────────────────────────────────────────────────
   HOUSE OF PARFUM — Forum Cases Architectural Luxury Theme (/about)
   Tokens: #111112 Obsidian · #202020 Smoke · #E2E2E2 Ice · #F6E2CE Sandstone
   Typography: Shippori Mincho B1 · Cormorant Garamond · Barlow Semi Condensed · Barlow
   Geometry: Strictly sharp 0px edges (circles reserved for hotspots/controls)
   ────────────────────────────────────────────────────────────────────── */

.fc-page {
  --fc-obsidian: #111112;
  --fc-smoke: #202020;
  --fc-ice: #e2e2e2;
  --fc-white: #ffffff;
  --fc-flint: #8a8a8a;
  --fc-ash: #4c4d53;
  --fc-sandstone: #f6e2ce;
  --fc-serif: 'Shippori Mincho B1', 'Times New Roman', serif;
  --fc-cond: 'Barlow Semi Condensed', 'Arial Narrow', Arial, sans-serif;
  --fc-sans: 'Barlow', Arial, sans-serif;

  background-color: var(--fc-obsidian);
  color: var(--fc-white);
  font-family: var(--fc-sans);
  min-height: 100vh;
  position: relative;
  overflow-x: clip;
  scroll-behavior: smooth;
}

.fc-page *,
.fc-page *::before,
.fc-page *::after {
  box-sizing: border-box;
}

/* Fixed subtle fractal noise overlay */
.fc-grain {
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  opacity: 0.032;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ─────────── Global Sticky Header ─────────── */
.fc-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(17, 17, 18, 0.56);
  backdrop-filter: blur(22.5px);
  -webkit-backdrop-filter: blur(22.5px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  transition: background-color 0.3s ease;
}

.fc-header.is-scrolled {
  background: rgba(17, 17, 18, 0.78);
}

.fc-header-inner {
  max-width: 1440px;
  height: 80px;
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.fc-nav {
  display: flex;
  align-items: center;
  gap: 52px;
}

.fc-nav-link {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 13.5px;
  line-height: 1.06;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.76);
  text-decoration: none;
  padding: 6px 0;
  position: relative;
  transition: color 0.2s ease;
}

.fc-nav-link:hover,
.fc-nav-link.is-active {
  color: var(--fc-white);
}

.fc-nav-link.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0.36em;
  bottom: 0;
  height: 2px;
  background: var(--fc-white);
}

.fc-wordmark {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--fc-serif);
  font-weight: 400;
  font-size: 22px;
  line-height: 1;
  letter-spacing: 0.26em;
  padding-left: 0.26em;
  text-transform: uppercase;
  color: var(--fc-white);
  text-decoration: none;
  white-space: nowrap;
}

.fc-header-right {
  display: flex;
  align-items: center;
  gap: 28px;
}

.fc-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border: 1px solid var(--fc-white);
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.28em;
  padding-left: calc(18px + 0.14em);
  text-transform: uppercase;
  color: var(--fc-white);
  text-decoration: none;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.fc-header-cta:hover {
  background: var(--fc-white);
  color: var(--fc-obsidian);
}

.fc-header-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--fc-white);
  opacity: 0.85;
  transition: opacity 0.2s ease;
}

.fc-header-icon:hover {
  opacity: 1;
}

.fc-mobile-toggle {
  display: none;
  background: transparent;
  border: none;
  color: var(--fc-white);
  cursor: pointer;
  padding: 6px;
}

.fc-mobile-drawer {
  display: flex;
  flex-direction: column;
  padding: 20px 24px 28px;
  background: rgba(17, 17, 18, 0.96);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  gap: 16px;
}

.fc-mobile-link {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--fc-ice);
  text-decoration: none;
  padding: 6px 0;
}

.fc-mobile-link.is-accent {
  color: var(--fc-sandstone);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 16px;
}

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

/* Left Gallery */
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

.fc-eyebrow {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 18px;
  line-height: 1.06;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--fc-ice);
}

.fc-hero-title {
  margin: 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: clamp(32px, 2.9vw, 42px);
  line-height: 1.1;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--fc-white);
}

.fc-hero-metric {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 30px;
  line-height: 1.06;
  letter-spacing: 0.24em;
  color: var(--fc-white);
}

.fc-cta-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 6px;
}

/* Forum .fx-cta full-width sharp outline button */
.fc-primary-cta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  width: 100%;
  border: 1px solid var(--fc-white);
  background: rgba(17, 17, 18, 0.35);
  backdrop-filter: blur(22.5px);
  -webkit-backdrop-filter: blur(22.5px);
  color: var(--fc-white);
  text-decoration: none;
  font-family: var(--fc-sans);
  font-weight: 600;
  font-size: 15px;
  line-height: 32px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  overflow: hidden;
  transition: background-color 0.28s ease, color 0.28s ease;
}

.fc-primary-cta-arrow {
  display: inline-flex;
  align-items: center;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  transform: translateX(-8px);
  transition: max-width 0.3s ease, opacity 0.25s ease, transform 0.3s ease, margin-left 0.3s ease;
}

.fc-primary-cta:hover {
  background: var(--fc-white);
  color: var(--fc-obsidian);
}

.fc-primary-cta:hover .fc-primary-cta-arrow {
  max-width: 24px;
  opacity: 1;
  margin-left: 10px;
  transform: translateX(0);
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

/* Accordions */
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
  max-width: 390px;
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

.fc-ftab-link {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 13px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--fc-white);
  text-decoration: none;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.fc-ftab-link:hover {
  color: var(--fc-sandstone);
  border-color: var(--fc-sandstone);
}

/* ─────────── Section 4: Stark #E2E2E2 Light-Contrast Join Band ─────────── */
.fc-join {
  background: var(--fc-ice);
  color: var(--fc-obsidian);
  padding: 93px 24px;
}

.fc-join-inner {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
}

.fc-join-left {
  width: 410px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.fc-join-crest {
  width: 138px;
  height: 56px;
  display: block;
}

.fc-join-title {
  margin: 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 36px;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--fc-obsidian);
}

.fc-join-sub {
  margin: -6px 0 6px;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 24px;
  line-height: 32px;
  color: var(--fc-ash);
}

.fc-join-form {
  display: flex;
  align-items: stretch;
  gap: 12px;
  filter: drop-shadow(0px 25px 22.5px rgba(0, 0, 0, 0.06));
}

.fc-join-input {
  flex: 1;
  min-width: 0;
  height: 56px;
  padding: 0 18px;
  background: var(--fc-white);
  border: none;
  border-radius: 0;
  font-family: var(--fc-sans);
  font-weight: 400;
  font-size: 16px;
  color: var(--fc-obsidian);
  outline: none;
}

.fc-join-input::placeholder {
  color: var(--fc-ash);
}

.fc-join-input:focus {
  box-shadow: inset 0 0 0 1px var(--fc-obsidian);
}

.fc-join-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  padding: 0 28px;
  background: var(--fc-obsidian);
  border: 1px solid var(--fc-obsidian);
  border-radius: 0;
  color: var(--fc-white);
  font-family: var(--fc-sans);
  font-weight: 600;
  font-size: 15px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.fc-join-btn--wide {
  width: 100%;
}

.fc-join-btn:hover {
  background: var(--fc-smoke);
}

.fc-join-legal {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 400;
  font-size: 12px;
  line-height: 1.6;
  color: var(--fc-ash);
}

.fc-join-legal-link {
  color: var(--fc-obsidian);
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* 346x414 Obsidian Vignette Card with crisp 1px white inset square */
.fc-join-card {
  position: relative;
  width: 346px;
  height: 414px;
  flex-shrink: 0;
  background: var(--fc-obsidian);
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.16);
}

.fc-join-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 65%;
  display: block;
  filter: grayscale(1) contrast(1.24) brightness(0.95);
}

.fc-join-card-frame {
  position: absolute;
  inset: 42px 34px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  pointer-events: none;
}

/* ─────────── Section 5: Monumental Architectural Footer ─────────── */
.fc-footer {
  position: relative;
  background: var(--fc-obsidian);
  min-height: 520px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.fc-footer-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.fc-footer-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 48%;
  opacity: 0.14;
  filter: grayscale(1) contrast(1.18);
}

.fc-footer-bg-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    var(--fc-obsidian) 0%,
    rgba(17, 17, 18, 0.35) 28%,
    rgba(17, 17, 18, 0.65) 72%,
    var(--fc-obsidian) 100%
  );
}

.fc-footer-inner {
  position: relative;
  z-index: 2;
  max-width: 1440px;
  width: 100%;
  flex: 1;
  margin: 0 auto;
  padding: 72px 84px 52px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 72px;
}

.fc-footer-top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
  gap: 32px;
}

.fc-footer-cols {
  display: flex;
  gap: 72px;
}

.fc-footer-col-title {
  margin: 0 0 20px;
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 16px;
  line-height: 1.06;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--fc-white);
}

.fc-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fc-footer-links a {
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 17px;
  line-height: 32px;
  color: var(--fc-flint);
  text-decoration: none;
  transition: color 0.2s ease;
}

.fc-footer-links a:hover {
  color: var(--fc-white);
}

.fc-footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.fc-footer-crest {
  width: 96px;
  height: 52px;
}

.fc-footer-wordmark {
  font-family: var(--fc-serif);
  font-weight: 400;
  font-size: 20px;
  letter-spacing: 0.26em;
  padding-left: 0.26em;
  text-transform: uppercase;
  color: var(--fc-white);
  white-space: nowrap;
}

.fc-footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 36px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.fc-footer-socials {
  display: flex;
  align-items: center;
  gap: 28px;
}

.fc-social-link {
  color: var(--fc-ice);
  opacity: 0.8;
  transition: opacity 0.2s ease, color 0.2s ease;
}

.fc-social-link:hover {
  opacity: 1;
  color: var(--fc-sandstone);
}

.fc-footer-copy {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 11px;
  line-height: 1.4;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--fc-flint);
}

.fc-footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 26px;
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 11px;
  line-height: 1.4;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--fc-flint);
}

.fc-footer-legal a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.fc-footer-legal a:hover {
  color: var(--fc-white);
}

/* ─────────── Transitions ─────────── */
.fc-fade-enter-active,
.fc-fade-leave-active {
  transition: opacity 0.28s ease;
}
.fc-fade-enter-from,
.fc-fade-leave-to {
  opacity: 0;
}

/* ─────────── Responsive Breakpoints ─────────── */
@media (max-width: 1120px) {
  .fc-header-inner {
    padding: 0 24px;
  }

  .fc-nav {
    display: none;
  }

  .fc-mobile-toggle {
    display: inline-flex;
  }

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

  .fc-footer-inner {
    padding: 64px 28px 44px;
  }

  .fc-footer-top {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .fc-footer-brand {
    order: -1;
    align-items: flex-start;
  }

  .fc-footer-spacer {
    display: none;
  }
}

@media (max-width: 780px) {
  .fc-wordmark {
    font-size: 16px;
    letter-spacing: 0.2em;
  }

  .fc-header-cta {
    display: none;
  }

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

  .fc-join-inner {
    flex-direction: column;
    gap: 44px;
  }

  .fc-join-card {
    width: 100%;
    max-width: 346px;
  }

  .fc-join-form {
    flex-direction: column;
  }
}
</style>
