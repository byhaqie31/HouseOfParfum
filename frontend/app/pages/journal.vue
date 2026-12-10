<template>
  <div>
    <!-- Sub-page Hero -->
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">ARCHIVE</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span>RITUAL 02</span>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">THE JOURNAL</span>
        </nav>

        <div class="fc-subhero-grid">
          <div>
            <p class="fc-eyebrow">RITUAL 02 · SCENT WEAR DIARY</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">THE JOURNAL</h1>
            <p class="fc-lead" style="margin-top: 22px; max-width: 54ch;">
              A quiet diary written in scent. Log what you wore today, how many sprays you applied,
              how the air carried it, and which bottle stayed with you until midnight.
            </p>

            <div class="fc-subhero-actions">
              <NuxtLink to="/auth/register" class="fc-primary-cta">
                <span>START YOUR JOURNAL</span>
                <span class="fc-primary-cta-arrow" aria-hidden="true">
                  <Icon name="lucide:arrow-right" size="16" />
                </span>
              </NuxtLink>
              <NuxtLink to="/ritual" class="fc-ghost-link">
                <span>NEXT · DAILY RITUAL</span>
                <Icon name="lucide:arrow-right" size="14" />
              </NuxtLink>
            </div>
          </div>

          <div class="fc-hero-plate">
            <img
              src="/images/perfumes/perfume-5.png"
              alt="Candlelit amber perfume bottle surrounded by vanilla pods and warm shadows"
              class="fc-hero-plate-img"
            >
            <span class="fc-plate-tag">RITUAL 02 · DAILY WEAR LOG</span>
          </div>
        </div>
      </div>
    </section>

    <!-- GEO / AEO Summary Box -->
    <section class="fc-band fc-band--void">
      <div class="fc-container">
        <div class="fc-summary-box">
          <p class="fc-summary-label">WHY KEEP A FRAGRANCE WEAR JOURNAL?</p>
          <p class="fc-body" style="color: var(--fc-ice);">
            Perfume transforms with temperature, humidity, skin hydration, and memory. Logging a 15-second wear
            entry each day uncovers which bottles truly earn repeat wears, how many sprays work best indoors versus
            outdoors, and which seasons bring a fragrance to life.
          </p>
        </div>
      </div>
    </section>

    <!-- Interactive Wear Log Study -->
    <section class="fc-band" aria-label="Interactive wear journal sample entries">
      <div class="fc-container">
        <p class="fc-eyebrow">INTERACTIVE STUDY</p>
        <h2 class="fc-section-h2" style="margin-top: 12px;">Inspect three logged wears</h2>

        <div class="fc-log-tabs" role="tablist" aria-label="Sample wear journal entries">
          <button
            v-for="(entry, idx) in sampleEntries"
            :key="entry.id"
            type="button"
            role="tab"
            class="fc-log-tab"
            :class="{ 'is-active': activeEntry === idx }"
            :aria-selected="activeEntry === idx"
            @click="activeEntry = idx"
          >
            <span class="fc-log-date">{{ entry.date }}</span>
            <span class="fc-log-moment">{{ entry.moment }}</span>
          </button>
        </div>

        <Transition name="fc-fade" mode="out-in">
          <article :key="currentEntry.id" class="fc-log-card">
            <div class="fc-log-main">
              <p class="fc-eyebrow">{{ currentEntry.house }}</p>
              <h3 class="fc-log-bottle">{{ currentEntry.bottle }}</h3>
              <p class="fc-log-quote">"{{ currentEntry.note }}"</p>
            </div>

            <dl class="fc-log-telemetry">
              <div class="fc-log-row">
                <dt>SPRAYS</dt>
                <dd>{{ currentEntry.sprays }}</dd>
              </div>
              <div class="fc-log-row">
                <dt>CLIMATE</dt>
                <dd>{{ currentEntry.climate }}</dd>
              </div>
              <div class="fc-log-row">
                <dt>LONGEVITY</dt>
                <dd>{{ currentEntry.longevity }}</dd>
              </div>
              <div class="fc-log-row">
                <dt>SILLAGE</dt>
                <dd>{{ currentEntry.sillage }}</dd>
              </div>
              <div class="fc-log-row">
                <dt>MOOD</dt>
                <dd>{{ currentEntry.mood }}</dd>
              </div>
            </dl>
          </article>
        </Transition>

        <div class="fc-journal-funnel">
          <div>
            <p class="fc-eyebrow">CALENDAR MEMORY</p>
            <p class="fc-body" style="margin-top: 8px; max-width: 58ch;">
              Every wear builds a visual scent calendar — glance back at last autumn or a memorable trip
              and see the exact bottle that defined the week.
            </p>
          </div>
          <NuxtLink to="/auth/register" class="fc-primary-cta">
            <span>BEGIN YOUR SCENT DIARY</span>
            <span class="fc-primary-cta-arrow" aria-hidden="true">
              <Icon name="lucide:arrow-right" size="16" />
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Sibling Rituals -->
    <section class="fc-band fc-band--void">
      <div class="fc-container">
        <p class="fc-eyebrow">CONTINUE THE ARCHITECTURE</p>
        <div class="fc-sibling-grid">
          <NuxtLink to="/wardrobe" class="fc-sibling-card">
            <span class="fc-sibling-num">RITUAL 01</span>
            <span class="fc-sibling-title">← The Shelf</span>
            <span class="fc-sibling-copy">Index your bottles, decants, and discovery sets in one private vault.</span>
          </NuxtLink>
          <NuxtLink to="/ritual" class="fc-sibling-card">
            <span class="fc-sibling-num">RITUAL 03</span>
            <span class="fc-sibling-title">Daily Ritual →</span>
            <span class="fc-sibling-copy">Turn your wear history into calm, weather-aware morning picks.</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <EditorialFaq
      eyebrow="THE JOURNAL · Q&A"
      heading="Questions about fragrance journaling"
      :items="faqs"
    />

    <EditorialJoinBand
      title="Remember what moved you"
      subtitle="Log today's wear in fifteen seconds."
      cta-label="START"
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
    q: 'What should I record in a perfume wear journal?',
    a: 'Record the fragrance worn, number of sprays, weather or temperature, how long the scent lasted on skin, and a one-sentence impression of the opening and drydown. Short, consistent entries reveal your true preferences far better than long reviews.',
  },
  {
    q: 'How does tracking wears help me make better fragrance decisions?',
    a: 'Seeing your real wear frequency prevents impulsive duplicate purchases, highlights forgotten bottles on your shelf, and shows which concentrations actually perform in your local climate.',
  },
  {
    q: 'Can I log multiple wears on the same day (daytime and evening)?',
    a: 'Yes. House of Parfum lets you log both morning and after-dark wears so your calendar accurately reflects layering or evening scent changes.',
  },
]

useEditorialSeo({
  title: 'The Journal — Daily Perfume Wear Diary & Scent Log',
  description:
    'Keep a private fragrance wear journal. Track daily perfume wears, spray counts, climate performance, longevity, and personal scent memories on House of Parfum.',
  path: '/journal',
  image: '/images/perfumes/perfume-5.png',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'The Journal', path: '/journal' },
  ],
  faqs,
})

const sampleEntries = [
  {
    id: 'rain',
    date: '14 OCT · 08:15',
    moment: 'MONSOON MORNING',
    house: 'CÔTE MINÉRALE',
    bottle: 'Sel & Cyprès',
    note: 'Two sprays under a linen collar before the morning rain. Bright mineral salt held crisp for four hours in heavy humidity before settling into dry cedarwood.',
    sprays: '2 SPRAYS · COLLAR & WRIST',
    climate: '27°C · HUMID RAIN',
    longevity: '6.5 HOURS',
    sillage: 'INTIMATE – MODERATE',
    mood: 'COMPOSED & CLEAR',
  },
  {
    id: 'evening',
    date: '18 OCT · 20:40',
    moment: 'AFTER DARK',
    house: 'RESIN & SMOKE',
    bottle: 'Oud Labdanum',
    note: 'Saffron opened sharp and dry, then melted into warm frankincense over dinner. Still audible on the wool cuff the following morning.',
    sprays: '3 SPRAYS · CHEST & NECK',
    climate: '21°C · COOL EVENING',
    longevity: '11+ HOURS',
    sillage: 'PRONOUNCED TRAIL',
    mood: 'CEREMONIAL & WARM',
  },
  {
    id: 'studio',
    date: '22 OCT · 09:00',
    moment: 'QUIET DESK DAY',
    house: 'MAISON D’OR',
    bottle: 'Iris Poudré',
    note: 'Chalky Florentine orris and clean suede — close to the skin all afternoon without ever crowding a meeting room.',
    sprays: '2 SPRAYS · WRISTS',
    climate: '23°C · AIR-CONDITIONED',
    longevity: '8 HOURS',
    sillage: 'CLOSE SKIN AURA',
    mood: 'FOCUSED & QUIET',
  },
]

const activeEntry = ref(0)
const currentEntry = computed(() => sampleEntries[activeEntry.value] ?? sampleEntries[0]!)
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
  filter: saturate(0.62) contrast(1.08) brightness(0.9);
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

.fc-log-tabs {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--fc-edge);
}

.fc-log-tab {
  position: relative;
  padding: 20px 24px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.fc-log-tab:last-child {
  border-right: none;
}

.fc-log-tab.is-active {
  background: var(--fc-smoke);
}

.fc-log-tab.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--fc-white);
}

.fc-log-date {
  font-family: var(--fc-cond);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
}

.fc-log-moment {
  font-family: var(--fc-cond);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.3em;
  color: var(--fc-white);
}

.fc-log-card {
  border: 1px solid var(--fc-edge);
  border-top: none;
  background: var(--fc-void);
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.9fr);
}

.fc-log-main {
  padding: 40px 36px;
  border-right: 1px solid var(--fc-edge);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.fc-log-bottle {
  margin: 12px 0 20px;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: clamp(28px, 2.6vw, 38px);
  color: var(--fc-white);
}

.fc-log-quote {
  margin: 0;
  font-family: var(--fc-display-italic);
  font-style: italic;
  font-weight: 300;
  font-size: 24px;
  line-height: 1.5;
  color: var(--fc-bone);
}

.fc-log-telemetry {
  margin: 0;
  padding: 32px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.fc-log-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.fc-log-row:last-child {
  border-bottom: none;
}

.fc-log-row dt {
  font-family: var(--fc-cond);
  font-size: 11.5px;
  letter-spacing: 0.3em;
  color: var(--fc-flint);
}

.fc-log-row dd {
  margin: 0;
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.22em;
  color: var(--fc-ice);
  text-align: right;
}

.fc-journal-funnel {
  margin-top: 32px;
  padding: 30px 28px;
  border: 1px solid var(--fc-edge);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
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

@media (max-width: 900px) {
  .fc-log-card {
    grid-template-columns: 1fr;
  }

  .fc-log-main {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }
}

@media (max-width: 640px) {
  .fc-log-tabs,
  .fc-sibling-grid {
    grid-template-columns: 1fr;
  }

  .fc-log-tab,
  .fc-sibling-card {
    border-right: none;
    border-bottom: 1px solid var(--fc-edge);
  }

  .fc-log-tab:last-child,
  .fc-sibling-card:last-child {
    border-bottom: none;
  }
}
</style>
