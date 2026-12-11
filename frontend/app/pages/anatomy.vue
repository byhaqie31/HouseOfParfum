<template>
  <div>
    <!-- Sub-page Intro Bar -->
    <section class="fc-anatomy-intro">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">ANATOMY OF A SCENT</span>
        </nav>

        <div class="fc-anatomy-head">
          <div>
            <p class="fc-eyebrow">TECHNICAL MONOGRAPH · OLFACTORY ARCHITECTURE</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">ANATOMY OF A SCENT</h1>
          </div>
          <p class="fc-lead" style="max-width: 52ch;">
            From the first flash of bergamot to the final hours of resin on wool — inspect every structural
            layer of a fine fragrance, compare oil concentrations, and master how scent lives on skin.
          </p>
        </div>
      </div>
    </section>

    <!-- Signature Interactive Exhibit Centerpiece -->
    <AboutExhibit :show-full-link="false" />

    <!-- Olfactory Pyramid & Evaporation Curve -->
    <section class="fc-band" aria-label="Olfactory pyramid breakdown">
      <div class="fc-container">
        <p class="fc-eyebrow">EVAPORATION ARCHITECTURE</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">The three-stage olfactory pyramid</h2>
        <p class="fc-body" style="margin-top: 12px; max-width: 64ch;">
          Fine fragrance unfolds sequentially by molecular weight. Lighter, high-volatility materials lift first;
          heavier fixatives anchor the composition for hours.
        </p>

        <div class="fc-pyramid-grid">
          <article v-for="tier in pyramidTiers" :key="tier.stage" class="fc-tier-card">
            <div class="fc-tier-top">
              <span class="fc-tier-num">{{ tier.stage }}</span>
              <span class="fc-tier-window">{{ tier.window }}</span>
            </div>
            <h3 class="fc-tier-title">{{ tier.name }}</h3>
            <p class="fc-tier-desc">{{ tier.summary }}</p>

            <div class="fc-tier-bar-wrap" aria-hidden="true">
              <div class="fc-tier-bar" :style="{ width: tier.share }" />
            </div>
            <div class="fc-tier-footer">
              <span>COMPOSITION SHARE</span>
              <strong>{{ tier.share }}</strong>
            </div>
            <p class="fc-tier-notes">{{ tier.materials }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Structured Concentration Reference Table (AEO / GEO Featured Snippet Target) -->
    <section class="fc-band fc-band--void" aria-label="Perfume concentration reference table">
      <div class="fc-container">
        <p class="fc-eyebrow">CONCENTRATION MATRIX</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">Extrait, Eau de Parfum, Eau de Toilette &amp; Cologne</h2>
        <p class="fc-body" style="margin-top: 12px; max-width: 66ch;">
          Concentration measures the percentage of pure fragrance oil dissolved in perfumer's alcohol.
          Higher oil concentration usually means longer skin wear and a richer, closer-to-skin drydown.
        </p>

        <div class="fc-table-wrap" style="margin-top: 32px;">
          <table class="fc-table">
            <thead>
              <tr>
                <th>CONCENTRATION</th>
                <th>OIL PERCENTAGE</th>
                <th>TYPICAL LONGEVITY</th>
                <th>PROJECTION PROFILE</th>
                <th>BEST SUITED FOR</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Extrait de Parfum (Parfum)</td>
                <td>20% – 40%</td>
                <td>8 – 14+ hours</td>
                <td>Dense, rich, intimate-to-moderate aura</td>
                <td>Evening wear, cool weather, ceremonial occasions</td>
              </tr>
              <tr>
                <td>Eau de Parfum (EDP)</td>
                <td>15% – 20%</td>
                <td>6 – 10 hours</td>
                <td>Balanced projection and steady heart development</td>
                <td>All-day signature wear across seasons</td>
              </tr>
              <tr>
                <td>Eau de Toilette (EDT)</td>
                <td>5% – 15%</td>
                <td>3 – 6 hours</td>
                <td>Bright, airy opening with crisp lift</td>
                <td>Warm daytime weather, humid climates, office</td>
              </tr>
              <tr>
                <td>Eau de Cologne (EDC)</td>
                <td>2% – 4%</td>
                <td>1.5 – 3 hours</td>
                <td>Immediate sparkling citrus burst</td>
                <td>High heat, post-shower refresh, generous sprays</td>
              </tr>
              <tr>
                <td>Eau Fraîche</td>
                <td>1% – 3%</td>
                <td>1 – 2 hours</td>
                <td>Feather-light water-forward veil</td>
                <td>Sensitive wearers, bedtime, summer humidity</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="fc-anatomy-actions">
          <NuxtLink to="/almanac" class="fc-ghost-link">
            <span>READ ALL 12 ALMANAC CHAPTERS</span>
            <Icon name="lucide:arrow-right" size="14" />
          </NuxtLink>
          <NuxtLink to="/auth/register" class="fc-primary-cta">
            <span>ARCHIVE YOUR OWN BOTTLES</span>
            <span class="fc-primary-cta-arrow" aria-hidden="true">
              <Icon name="lucide:arrow-right" size="16" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <EditorialFaq
      eyebrow="SCENT ANATOMY · Q&A"
      heading="Questions about notes, sillage, and concentration"
      :items="faqs"
    />

    <EditorialJoinBand
      title="Put anatomy to work on your shelf"
      subtitle="Track every bottle's notes, concentration, and real-world longevity."
      cta-label="BEGIN"
    />
  </div>
</template>

<script setup lang="ts">
import AboutExhibit from '~/components/AboutExhibit.vue'
import EditorialFaq from '~/components/EditorialFaq.vue'
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'
import type { SeoFaqItem } from '~/composables/useEditorialSeo'

definePageMeta({ layout: 'editorial' })

const faqs: SeoFaqItem[] = [
  {
    q: 'What is the difference between top, heart, and base notes in perfume?',
    a: 'Top notes are light, volatile molecules perceived in the first 5 to 15 minutes (citrus, herbs, aldehydes). Heart (middle) notes form the core identity from 15 minutes to 4 hours (florals, spices, aromatics). Base notes are heavy fixatives (woods, amber, resins, musks) that anchor the fragrance for 4 to 12+ hours.',
  },
  {
    q: 'What is the difference between Eau de Parfum (EDP) and Eau de Toilette (EDT)?',
    a: 'Eau de Parfum typically holds 15% to 20% fragrance oil and lasts 6 to 10 hours with a deeper heart and drydown, whereas Eau de Toilette holds 5% to 15% oil, emphasizing a brighter, airier top-note lift for 3 to 6 hours.',
  },
  {
    q: 'What is sillage versus projection in perfumery?',
    a: 'Projection is the radius a fragrance radiates outward from your skin while you stand still. Sillage (French for "wake") is the scented trail left suspended in the air behind you as you move.',
  },
  {
    q: 'Does higher oil concentration always mean louder projection?',
    a: 'Not necessarily. Extraits and Parfums contain less alcohol than EDTs, so they often sit closer to the skin with a denser, longer-lasting aura rather than projecting loudly across a room.',
  },
]

useEditorialSeo({
  title: 'Anatomy of a Scent — Notes Pyramid, Concentration & Sillage Guide',
  description:
    'Interactive guide to perfume anatomy: explore top, heart, and base notes, compare Extrait, EDP, EDT, and Cologne oil concentrations, and learn how sillage and maceration work.',
  path: '/anatomy',
  type: 'article',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Anatomy of a Scent', path: '/anatomy' },
  ],
  faqs,
  schemas: [
    {
      '@type': 'DefinedTermSet',
      name: 'Perfumery Concentration & Olfactory Architecture Glossary',
      hasDefinedTerm: [
        {
          '@type': 'DefinedTerm',
          name: 'Extrait de Parfum',
          description: 'The highest standard perfume concentration, containing 20% to 40% aromatic oil for 8 to 14+ hours of wear.',
        },
        {
          '@type': 'DefinedTerm',
          name: 'Eau de Parfum',
          description: 'A balanced perfume concentration containing 15% to 20% aromatic oil, typically lasting 6 to 10 hours.',
        },
        {
          '@type': 'DefinedTerm',
          name: 'Eau de Toilette',
          description: 'A lighter perfume concentration containing 5% to 15% aromatic oil with a bright opening lasting 3 to 6 hours.',
        },
        {
          '@type': 'DefinedTerm',
          name: 'Sillage',
          description: 'The lingering aromatic trail a fragrance leaves in the air as the wearer moves through a space.',
        },
      ],
    },
  ],
})

const pyramidTiers = [
  {
    stage: 'STAGE 01',
    window: '0 – 15 MINUTES',
    name: 'Top Notes (Head)',
    summary: 'Highly volatile, low-molecular-weight aromatics that create the immediate opening spark and invite you into the composition.',
    share: '20%',
    materials: 'Calabrian bergamot · Lemon · Petitgrain · Aldehydes · Pink pepper · Eucalyptus',
  },
  {
    stage: 'STAGE 02',
    window: '15 MIN – 4 HOURS',
    name: 'Heart Notes (Middle)',
    summary: 'The structural core of the fragrance — fuller, rounder materials that emerge once the crisp opening evaporates and carry the scent’s character.',
    share: '35%',
    materials: 'Damask rose · Jasmine sambac · Orris root · Cardamom · Black tea · Lavender',
  },
  {
    stage: 'STAGE 03',
    window: '4 – 12+ HOURS',
    name: 'Base Notes (Drydown)',
    summary: 'Heavy, slow-evaporating fixatives that bind to skin lipids and fabric, giving the fragrance depth, warmth, and lasting memory.',
    share: '45%',
    materials: 'Sandalwood · Aged oud · Ambergris · Vetiver · Labdanum · Tonka bean · Musk',
  },
]
</script>

<style scoped>
.fc-anatomy-intro {
  padding: 128px 0 48px;
  background: var(--fc-void);
}

.fc-anatomy-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 48px;
}

.fc-pyramid-grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--fc-edge);
}

.fc-tier-card {
  padding: 32px 26px;
  border-right: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--fc-obsidian);
}

.fc-tier-card:last-child {
  border-right: none;
}

.fc-tier-top {
  display: flex;
  justify-content: space-between;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-tier-window {
  color: var(--fc-flint);
}

.fc-tier-title {
  margin: 4px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 24px;
  color: var(--fc-white);
}

.fc-tier-desc {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 15px;
  line-height: 1.7;
  color: var(--fc-ice);
}

.fc-tier-bar-wrap {
  margin-top: auto;
  height: 2px;
  background: rgba(255, 255, 255, 0.14);
}

.fc-tier-bar {
  height: 100%;
  background: var(--fc-sandstone);
}

.fc-tier-footer {
  display: flex;
  justify-content: space-between;
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.26em;
  color: var(--fc-flint);
}

.fc-tier-footer strong {
  color: var(--fc-white);
  font-weight: 600;
}

.fc-tier-notes {
  margin: 4px 0 0;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--fc-flint);
}

.fc-anatomy-actions {
  margin-top: 36px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

@media (max-width: 960px) {
  .fc-pyramid-grid {
    grid-template-columns: 1fr;
  }

  .fc-tier-card {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }

  .fc-tier-card:last-child {
    border-bottom: none;
  }
}
</style>
