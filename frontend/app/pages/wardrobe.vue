<template>
  <div>
    <!-- Sub-page Editorial Hero -->
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">ARCHIVE</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span>RITUAL 01</span>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">THE SHELF</span>
        </nav>

        <div class="fc-subhero-grid">
          <div>
            <p class="fc-eyebrow">RITUAL 01 · WARDROBE TRACKER</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">THE SHELF</h1>
            <p class="fc-lead" style="margin-top: 22px; max-width: 54ch;">
              An architectural index for every bottle, travel atomizer, and 2 ml decant you own.
              Record provenance, olfactory family, concentration, and arrival date in one calm, private vault.
            </p>

            <div class="fc-subhero-actions">
              <NuxtLink to="/auth/register" class="fc-primary-cta">
                <span>BUILD YOUR SHELF</span>
                <span class="fc-primary-cta-arrow" aria-hidden="true">
                  <Icon name="lucide:arrow-right" size="16" />
                </span>
              </NuxtLink>
              <NuxtLink to="/journal" class="fc-ghost-link">
                <span>NEXT · THE JOURNAL</span>
                <Icon name="lucide:arrow-right" size="14" />
              </NuxtLink>
            </div>
          </div>

          <div class="fc-hero-plate">
            <img
              src="/images/perfumes/perfume-8.png"
              alt="Minimalist architectural collection of amber perfume flacons"
              class="fc-hero-plate-img"
            >
            <span class="fc-plate-tag">RITUAL 01 · COLLECTION INDEX</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Citable GEO/AEO Summary & Key Metrics -->
    <section class="fc-band fc-band--void">
      <div class="fc-container">
        <div class="fc-summary-box">
          <p class="fc-summary-label">AT A GLANCE · PERFUME COLLECTION TRACKER</p>
          <p class="fc-body" style="color: var(--fc-ice);">
            House of Parfum's Shelf lets collectors catalogue full bottles, travel sprays, and discovery samples
            from a searchable database of over 24,000 fragrances. Each entry tracks concentration (Parfum, EDP, EDT),
            volume in millilitres, top/heart/base notes, olfactory family, and purchase date — private by default.
          </p>
        </div>

        <div class="fc-stat-strip" style="margin-top: 36px;">
          <div class="fc-stat-cell">
            <span class="fc-stat-val">24,000+</span>
            <span class="fc-stat-label">INDEXED FRAGRANCES</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">7</span>
            <span class="fc-stat-label">OLFACTORY FAMILIES</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">ALL SIZES</span>
            <span class="fc-stat-label">2 ML DECANT TO 200 ML FLACON</span>
          </div>
          <div class="fc-stat-cell">
            <span class="fc-stat-val">100%</span>
            <span class="fc-stat-label">PRIVATE &amp; AD-FREE</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Live Shelf Preview -->
    <section class="fc-band" aria-label="Interactive shelf preview">
      <div class="fc-container">
        <div class="fc-preview-head">
          <div>
            <p class="fc-eyebrow">INTERACTIVE PREVIEW</p>
            <h2 class="fc-section-h2" style="margin-top: 12px;">Filter a sample collector's shelf</h2>
          </div>

          <div class="fc-filter-bar" role="tablist" aria-label="Filter sample bottles by format">
            <button
              v-for="f in shelfFilters"
              :key="f.key"
              type="button"
              role="tab"
              class="fc-filter-btn"
              :class="{ 'is-active': activeFilter === f.key }"
              :aria-selected="activeFilter === f.key"
              @click="activeFilter = f.key"
            >
              {{ f.label }}
            </button>
          </div>
        </div>

        <div class="fc-shelf-grid">
          <article
            v-for="bottle in filteredBottles"
            :key="bottle.id"
            class="fc-bottle-card"
          >
            <div class="fc-bottle-top">
              <span class="fc-bottle-format">{{ bottle.formatLabel }}</span>
              <span class="fc-bottle-size">{{ bottle.size }}</span>
            </div>
            <p class="fc-bottle-house">{{ bottle.house }}</p>
            <h3 class="fc-bottle-name">{{ bottle.name }}</h3>
            <p class="fc-bottle-notes">{{ bottle.notes }}</p>
            <div class="fc-bottle-meta">
              <span>{{ bottle.family }}</span>
              <span>{{ bottle.concentration }}</span>
            </div>
          </article>
        </div>

        <div class="fc-preview-cta">
          <p class="fc-body">Ready to index your own bottles, decants, and wish-list vials?</p>
          <NuxtLink to="/auth/register" class="fc-primary-cta">
            <span>CREATE YOUR PRIVATE SHELF</span>
            <span class="fc-primary-cta-arrow" aria-hidden="true">
              <Icon name="lucide:arrow-right" size="16" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Structured Comparison Table (AEO / GEO) -->
    <section class="fc-band fc-band--void" aria-label="What you can record per bottle">
      <div class="fc-container">
        <p class="fc-eyebrow">DATA ARCHITECTURE</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">Every vessel format, one clean ledger</h2>

        <div class="fc-table-wrap" style="margin-top: 32px;">
          <table class="fc-table">
            <thead>
              <tr>
                <th>VESSEL FORMAT</th>
                <th>TYPICAL VOLUME</th>
                <th>BEST TRACKED FOR</th>
                <th>SHELF INSIGHT</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Full Flacon</td>
                <td>50 ml – 200 ml</td>
                <td>Signature rotation, seasonal anchors, and archived editions</td>
                <td>Wear frequency, cost-per-wear, and long-term maceration notes</td>
              </tr>
              <tr>
                <td>Travel Atomizer</td>
                <td>7.5 ml – 15 ml</td>
                <td>Work trips, gym bags, and evening touch-ups</td>
                <td>Portability pairing with your main seasonal wardrobe</td>
              </tr>
              <tr>
                <td>Decant &amp; Vial</td>
                <td>1 ml – 5 ml</td>
                <td>Sampling niche houses before committing to a full bottle</td>
                <td>Side-by-side skin longevity comparisons before buying</td>
              </tr>
              <tr>
                <td>Discovery Set</td>
                <td>5 × 2 ml – 12 × 2 ml</td>
                <td>Exploring an entire maison's olfactory language</td>
                <td>Ranking favourites and flagging future full-bottle candidates</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Sibling Ritual Navigation -->
    <section class="fc-band">
      <div class="fc-container">
        <p class="fc-eyebrow">CONTINUE THE ARCHITECTURE</p>
        <div class="fc-sibling-grid">
          <NuxtLink to="/journal" class="fc-sibling-card">
            <span class="fc-sibling-num">RITUAL 02</span>
            <span class="fc-sibling-title">The Journal →</span>
            <span class="fc-sibling-copy">Pair every bottle on your shelf with a private daily wear diary.</span>
          </NuxtLink>
          <NuxtLink to="/ritual" class="fc-sibling-card">
            <span class="fc-sibling-num">RITUAL 03</span>
            <span class="fc-sibling-title">Daily Ritual →</span>
            <span class="fc-sibling-copy">Let weather, mood, and rotation guide your morning spray.</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <EditorialFaq
      eyebrow="THE SHELF · Q&A"
      heading="Questions about tracking a perfume collection"
      :items="faqs"
    />

    <EditorialJoinBand
      title="Catalogue your shelf"
      subtitle="Start with the first bottle you see on your vanity."
      cta-label="BEGIN"
    />
  </div>
</template>

<script setup lang="ts">
import EditorialFaq from '~/components/EditorialFaq.vue'
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import type { SeoFaqItem } from '~/composables/useEditorialSeo'

definePageMeta({ layout: 'editorial' })

const faqs: SeoFaqItem[] = [
  {
    q: 'How do I organize a growing perfume collection?',
    a: 'Group bottles by olfactory family (such as Woody & Oud, Citrus, Floral, or Spicy & Leather) rather than just brand. Recording bottle size, concentration, and arrival date lets you spot gaps in your seasonal wardrobe and avoid redundant blind buys.',
  },
  {
    q: 'Can I track 2 ml samples and decants alongside full bottles?',
    a: 'Yes. House of Parfum treats discovery vials, travel atomizers, and full flacons as first-class entries on your shelf so you can log wears during sampling before deciding whether a scent earns a full bottle.',
  },
  {
    q: 'How many perfumes are available to search in the catalogue?',
    a: 'House of Parfum indexes more than 24,000 fragrances across designer, niche, and artisanal houses with accord profiles and community ratings so adding a bottle to your shelf takes seconds.',
  },
  {
    q: 'Is my perfume wardrobe public or private?',
    a: 'Your shelf is private by default. There are no public follower counts, no sponsored rankings, and no algorithmic feeds competing for your attention.',
  },
]

useEditorialSeo({
  title: 'The Shelf — Perfume Collection & Wardrobe Tracker',
  description:
    'Organize every perfume bottle, travel spray, and 2 ml decant in one private architectural shelf. Search 24,000+ fragrances across seven olfactory families on House of Parfum.',
  path: '/wardrobe',
  image: '/images/perfumes/perfume-8.png',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'The Shelf', path: '/wardrobe' },
  ],
  faqs,
})

type FilterKey = 'all' | 'flacon' | 'travel' | 'decant'
const activeFilter = ref<FilterKey>('all')

const shelfFilters: { key: FilterKey, label: string }[] = [
  { key: 'all', label: 'ALL (6)' },
  { key: 'flacon', label: 'FULL FLACONS' },
  { key: 'travel', label: 'TRAVEL SPRAYS' },
  { key: 'decant', label: 'DECANTS' },
]

const sampleBottles = [
  {
    id: '1',
    format: 'flacon',
    formatLabel: 'FULL FLACON',
    size: '100 ML',
    house: 'MAISON ARCHIVE',
    name: 'Santal Nocturne',
    notes: 'Cardamom · Australian Sandalwood · Smoked Cedar',
    family: 'WOODY & OUD',
    concentration: 'EXTRAIT',
  },
  {
    id: '2',
    format: 'flacon',
    formatLabel: 'FULL FLACON',
    size: '75 ML',
    house: 'ATELIER GRASSE',
    name: 'Bergamote Froide',
    notes: 'Calabrian Bergamot · Neroli · White Vetiver',
    family: 'CITRUS',
    concentration: 'EAU DE PARFUM',
  },
  {
    id: '3',
    format: 'travel',
    formatLabel: 'TRAVEL SPRAY',
    size: '15 ML',
    house: 'MAISON D’OR',
    name: 'Iris Poudré',
    notes: 'Florentine Orris · Ambrette · Soft Suede',
    family: 'POWDERY & IRIS',
    concentration: 'EAU DE PARFUM',
  },
  {
    id: '4',
    format: 'decant',
    formatLabel: 'DECANT VIAL',
    size: '2 ML',
    house: 'RESIN & SMOKE',
    name: 'Oud Labdanum',
    notes: 'Saffron · Black Frankincense · Aged Oud',
    family: 'SPICY & LEATHER',
    concentration: 'PARFUM',
  },
  {
    id: '5',
    format: 'flacon',
    formatLabel: 'FULL FLACON',
    size: '100 ML',
    house: 'CÔTE MINÉRALE',
    name: 'Sel & Cyprès',
    notes: 'Sea Salt · Cypress Leaf · Driftwood',
    family: 'AQUATIC & FRESH',
    concentration: 'EAU DE TOILETTE',
  },
  {
    id: '6',
    format: 'decant',
    formatLabel: 'DECANT VIAL',
    size: '5 ML',
    house: 'VELOURS NOIR',
    name: 'Fève Tonka',
    notes: 'Roasted Tonka · Benzoin · Dark Vanilla',
    family: 'GOURMAND',
    concentration: 'EAU DE PARFUM',
  },
]

const filteredBottles = computed(() =>
  activeFilter.value === 'all'
    ? sampleBottles
    : sampleBottles.filter((b) => b.format === activeFilter.value),
)
</script>

<style scoped>
.fc-hero-plate {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--fc-void);
  border: 1px solid var(--fc-edge);
  overflow: hidden;
}

.fc-hero-plate-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(0.62) contrast(1.08) brightness(0.92);
}

.fc-plate-tag {
  position: absolute;
  left: 18px;
  bottom: 18px;
  padding: 6px 12px;
  background: rgba(17, 17, 18, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-family: var(--fc-cond);
  font-size: 10.5px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-preview-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.fc-filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  border: 1px solid var(--fc-edge);
}

.fc-filter-btn {
  padding: 12px 18px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--fc-edge);
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.fc-filter-btn:last-child {
  border-right: none;
}

.fc-filter-btn:hover {
  color: var(--fc-sandstone);
}

.fc-filter-btn.is-active {
  background: var(--fc-smoke);
  color: var(--fc-white);
}

.fc-shelf-grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--fc-edge);
  border-left: 1px solid var(--fc-edge);
}

.fc-bottle-card {
  padding: 28px 24px;
  border-right: 1px solid var(--fc-edge);
  border-bottom: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--fc-obsidian);
  transition: background-color 0.25s ease;
}

.fc-bottle-card:hover {
  background: var(--fc-smoke);
}

.fc-bottle-top {
  display: flex;
  justify-content: space-between;
  font-family: var(--fc-cond);
  font-size: 10.5px;
  letter-spacing: 0.26em;
  color: var(--fc-sandstone);
}

.fc-bottle-size {
  color: var(--fc-flint);
}

.fc-bottle-house {
  margin: 12px 0 0;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.3em;
  color: var(--fc-flint);
}

.fc-bottle-name {
  margin: 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 22px;
  color: var(--fc-white);
}

.fc-bottle-notes {
  margin: 4px 0 14px;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 14px;
  line-height: 1.6;
  color: var(--fc-ice);
}

.fc-bottle-meta {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  font-family: var(--fc-cond);
  font-size: 10.5px;
  letter-spacing: 0.24em;
  color: var(--fc-flint);
}

.fc-preview-cta {
  margin-top: 36px;
  padding: 28px;
  border: 1px solid var(--fc-edge);
  background: var(--fc-void);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.fc-sibling-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border: 1px solid var(--fc-edge);
}

.fc-sibling-card {
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  border-right: 1px solid var(--fc-edge);
  transition: background-color 0.25s ease;
}

.fc-sibling-card:last-child {
  border-right: none;
}

.fc-sibling-card:hover {
  background: var(--fc-smoke);
}

.fc-sibling-num {
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.32em;
  color: var(--fc-sandstone);
}

.fc-sibling-title {
  font-family: var(--fc-serif);
  font-size: 26px;
  color: var(--fc-white);
}

.fc-sibling-copy {
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 15px;
  line-height: 1.6;
  color: var(--fc-flint);
}

@media (max-width: 960px) {
  .fc-shelf-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .fc-shelf-grid,
  .fc-sibling-grid {
    grid-template-columns: 1fr;
  }

  .fc-sibling-card {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }

  .fc-sibling-card:last-child {
    border-bottom: none;
  }
}
</style>
