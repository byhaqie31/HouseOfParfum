<template>
  <div>
    <!-- Sub-page Hero -->
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">ARCHIVE</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span>RITUAL 03</span>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">DAILY RITUAL</span>
        </nav>

        <div class="fc-subhero-grid">
          <div>
            <p class="fc-eyebrow">RITUAL 03 · DAILY SCENT RECOMMENDATION</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">DAILY RITUAL</h1>
            <p class="fc-lead" style="margin-top: 22px; max-width: 54ch;">
              No more staring at a crowded shelf before leaving the house. Each morning, Today
              suggests a bottle drawn from what you already own, the climate outside, and what you wore yesterday.
            </p>

            <div class="fc-subhero-actions">
              <NuxtLink to="/auth/register" class="fc-primary-cta">
                <span>GET YOUR DAILY PICK</span>
                <span class="fc-primary-cta-arrow" aria-hidden="true">
                  <Icon name="lucide:arrow-right" size="16" />
                </span>
              </NuxtLink>
              <NuxtLink to="/almanac" class="fc-ghost-link">
                <span>READ THE ALMANAC</span>
                <Icon name="lucide:arrow-right" size="14" />
              </NuxtLink>
            </div>
          </div>

          <div class="fc-hero-plate">
            <img
              src="/images/perfumes/perfume-1.png"
              alt="Cut-crystal perfume flacon in morning light and swirling mist"
              class="fc-hero-plate-img"
            >
            <span class="fc-plate-tag">RITUAL 03 · CLIMATE &amp; MOOD PAIRING</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Climate & Mood Pairing Preview -->
    <section class="fc-band fc-band--void" aria-label="Interactive climate pairing preview">
      <div class="fc-container">
        <p class="fc-eyebrow">INTERACTIVE PAIRING GUIDE</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">How atmosphere shapes the bottle you reach for</h2>

        <div class="fc-climate-bar" role="tablist" aria-label="Choose atmosphere">
          <button
            v-for="(c, idx) in climates"
            :key="c.id"
            type="button"
            role="tab"
            class="fc-climate-btn"
            :class="{ 'is-active': activeClimate === idx }"
            :aria-selected="activeClimate === idx"
            @click="activeClimate = idx"
          >
            <span class="fc-climate-code">0{{ idx + 1 }}</span>
            <span>{{ c.label }}</span>
          </button>
        </div>

        <Transition name="fc-fade" mode="out-in">
          <div :key="currentClimate.id" class="fc-climate-panel">
            <div class="fc-climate-copy">
              <p class="fc-eyebrow">{{ currentClimate.temp }}</p>
              <h3 class="fc-climate-title">{{ currentClimate.headline }}</h3>
              <p class="fc-body" style="margin-top: 12px; max-width: 56ch;">
                {{ currentClimate.guidance }}
              </p>
            </div>

            <dl class="fc-climate-specs">
              <div class="fc-spec-line">
                <dt>FAVOURED FAMILIES</dt>
                <dd>{{ currentClimate.families }}</dd>
              </div>
              <div class="fc-spec-line">
                <dt>IDEAL CONCENTRATION</dt>
                <dd>{{ currentClimate.concentration }}</dd>
              </div>
              <div class="fc-spec-line">
                <dt>RECOMMENDED SPRAYS</dt>
                <dd>{{ currentClimate.sprays }}</dd>
              </div>
              <div class="fc-spec-line">
                <dt>KEY MATERIALS</dt>
                <dd>{{ currentClimate.materials }}</dd>
              </div>
            </dl>
          </div>
        </Transition>
      </div>
    </section>

    <!-- The 7 Olfactory Families Spectrum -->
    <section class="fc-band" aria-label="Seven olfactory families">
      <div class="fc-container">
        <p class="fc-eyebrow">THE SPECTRUM</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">Seven olfactory families inside House of Parfum</h2>
        <p class="fc-body" style="margin-top: 12px; max-width: 62ch;">
          Every bottle in the archive maps onto one of seven signature families — giving your shelf a clear
          visual balance across bright daytime citrus, quiet iris, and deep nocturnal resins.
        </p>

        <div class="fc-families-grid">
          <article v-for="(fam, idx) in families" :key="fam.key" class="fc-family-card">
            <div class="fc-family-head">
              <span class="fc-family-idx">0{{ idx + 1 }}</span>
              <span class="fc-family-my">{{ fam.my }}</span>
            </div>
            <h3 class="fc-family-name">{{ fam.label }}</h3>
            <p class="fc-family-desc">{{ fam.notes }}</p>
          </article>
        </div>
      </div>
    </section>

    <EditorialFaq
      eyebrow="DAILY RITUAL · Q&A"
      heading="Questions about choosing a daily perfume"
      :items="faqs"
    />

    <EditorialJoinBand
      title="Let your shelf speak each morning"
      subtitle="Build your rotation and unlock weather-aware daily picks."
      cta-label="CREATE"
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
    q: 'How does House of Parfum pick what perfume I should wear today?',
    a: 'Today considers the bottles currently on your shelf, rotates away from what you wore yesterday so nothing gathers dust, and matches olfactory families to the time of day, weather, and mood you select.',
  },
  {
    q: 'Which perfume families work best in hot and humid weather?',
    a: 'Citrus, Aquatic & Fresh, and sheer Floral compositions project cleanly in high humidity without turning cloying. Lighter concentrations like Eau de Toilette or two restrained sprays of Eau de Parfum hold their crispness longest.',
  },
  {
    q: 'Why should I rotate my perfumes instead of wearing one every day?',
    a: 'Rotating bottles prevents olfactory fatigue (going nose-blind to your own scent) and lets you experience how different materials respond to shifts in rain, dry air, and evening chill.',
  },
]

useEditorialSeo({
  title: 'Daily Ritual — Weather-Aware Perfume Recommendations',
  description:
    'Discover which perfume to wear each morning. House of Parfum pairs your existing bottle collection with weather, mood, and seven olfactory families.',
  path: '/ritual',
  image: '/images/perfumes/perfume-1.png',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Daily Ritual', path: '/ritual' },
  ],
  faqs,
})

const climates = [
  {
    id: 'humid',
    label: 'WARM & HUMID',
    temp: '28°C – 34°C · TROPICAL DAY',
    headline: 'Keep the air crisp and uncrowded',
    guidance:
      'Heat accelerates evaporation and amplifies sweet resins. Reach for sharp bergamot, neroli, green tea, or mineral marine accords that refresh the skin without heavy density.',
    families: 'CITRUS · AQUATIC & FRESH',
    concentration: 'EDT / LIGHT EDP',
    sprays: '2–3 SPRAYS',
    materials: 'Bergamot · Petitgrain · Sea Salt · Vetiver',
  },
  {
    id: 'rain',
    label: 'COOL & RAINY',
    temp: '18°C – 24°C · MONSOON / OVERCAST',
    headline: 'Warm woods cut cleanly through wet air',
    guidance:
      'Rain softens projection and invites deeper textures. Dry cedar, sandalwood, cardamom, and smoky tea feel grounding and serene against cool damp streets.',
    families: 'WOODY & OUD · SPICY & LEATHER',
    concentration: 'EAU DE PARFUM',
    sprays: '3 SPRAYS',
    materials: 'Cardamom · Cedarwood · Sandalwood · Vetiver',
  },
  {
    id: 'night',
    label: 'AFTER DARK',
    temp: 'EVENING · DINNER & CEREMONY',
    headline: 'Unfold slowly over four to twelve hours',
    guidance:
      'Cooler evening air lets dense fixatives shine. Resinous amber, roasted tonka, saffron, and aged oud create an architectural trail that deepens well past midnight.',
    families: 'GOURMAND · SPICY & LEATHER · WOODY',
    concentration: 'EDP / EXTRAIT DE PARFUM',
    sprays: '2–3 SPRAYS',
    materials: 'Amber · Oud · Tonka Bean · Frankincense',
  },
  {
    id: 'office',
    label: 'QUIET STUDIO',
    temp: 'INDOOR · AIR-CONDITIONED',
    headline: 'Present for you, polite to the room',
    guidance:
      'Close-quarter rooms reward composure over volume. Clean iris root, ambrette, soft florals, and sheer musks stay refined within arm’s length all day.',
    families: 'POWDERY & IRIS · FLORAL',
    concentration: 'EAU DE PARFUM',
    sprays: '1–2 SPRAYS',
    materials: 'Florentine Orris · White Musk · Peony · Suede',
  },
]

const activeClimate = ref(0)
const currentClimate = computed(() => climates[activeClimate.value] ?? climates[0]!)

const families = [
  { key: 'floral', label: 'Floral', my: 'BUNGA', notes: 'Rose, jasmine, tuberose, orange blossom, peony' },
  { key: 'woody', label: 'Woody & Oud', my: 'KAYU', notes: 'Sandalwood, cedar, vetiver, agarwood, guaiac' },
  { key: 'aquatic', label: 'Aquatic & Fresh', my: 'LAUT', notes: 'Sea salt, mineral ozone, green leaf, cypress' },
  { key: 'spicy', label: 'Spicy & Leather', my: 'REMPAH', notes: 'Cardamom, saffron, black pepper, smoked suede' },
  { key: 'powdery', label: 'Powdery & Iris', my: 'SERBUK', notes: 'Orris butter, violet, heliotrope, clean musk' },
  { key: 'citrus', label: 'Citrus', my: 'SITRUS', notes: 'Bergamot, yuzu, petitgrain, bitter orange, lemon' },
  { key: 'gourmand', label: 'Gourmand', my: 'MANIS', notes: 'Madagascar vanilla, tonka bean, cacao, amber resin' },
]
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

.fc-climate-bar {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--fc-edge);
}

.fc-climate-btn {
  position: relative;
  padding: 20px 22px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  cursor: pointer;
  font-family: var(--fc-cond);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.fc-climate-btn:last-child {
  border-right: none;
}

.fc-climate-code {
  font-weight: 300;
  font-size: 12px;
  color: var(--fc-sandstone);
}

.fc-climate-btn.is-active {
  background: var(--fc-smoke);
  color: var(--fc-white);
}

.fc-climate-btn.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--fc-white);
}

.fc-climate-panel {
  border: 1px solid var(--fc-edge);
  border-top: none;
  background: var(--fc-obsidian);
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
}

.fc-climate-copy {
  padding: 36px 32px;
  border-right: 1px solid var(--fc-edge);
}

.fc-climate-title {
  margin: 12px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 28px;
  color: var(--fc-white);
}

.fc-climate-specs {
  margin: 0;
  padding: 28px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.fc-spec-line {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.fc-spec-line:last-child {
  border-bottom: none;
}

.fc-spec-line dt {
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-flint);
}

.fc-spec-line dd {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.18em;
  color: var(--fc-ice);
  text-align: right;
}

.fc-families-grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--fc-edge);
  border-left: 1px solid var(--fc-edge);
}

.fc-family-card {
  padding: 26px 22px;
  border-right: 1px solid var(--fc-edge);
  border-bottom: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fc-family-head {
  display: flex;
  justify-content: space-between;
  font-family: var(--fc-cond);
  font-size: 10.5px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-family-my {
  color: var(--fc-flint);
}

.fc-family-name {
  margin: 6px 0 0;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 20px;
  color: var(--fc-white);
}

.fc-family-desc {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 14px;
  line-height: 1.6;
  color: var(--fc-flint);
}

@media (max-width: 960px) {
  .fc-climate-bar,
  .fc-families-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .fc-climate-panel {
    grid-template-columns: 1fr;
  }

  .fc-climate-copy {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }
}

@media (max-width: 640px) {
  .fc-climate-bar,
  .fc-families-grid {
    grid-template-columns: 1fr;
  }

  .fc-climate-btn {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }
}
</style>
