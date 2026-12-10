<template>
  <section id="exhibit" class="exhibit-shell" aria-label="Anatomy of a Scent interactive exhibit">
    <div
      class="exhibit-stage"
      :class="{
        'is-inspecting': activeIndex !== null,
        [`is-phase-${activePhase}`]: true,
      }"
    >
      <!-- Dynamic overhead elliptical spotlight responding to olfactory phase -->
      <div class="exhibit-glow" aria-hidden="true" />
      <!-- Fine architectural drafting crosshairs & concentric radar halo -->
      <div class="exhibit-reticle" aria-hidden="true">
        <span class="exhibit-ring exhibit-ring--outer" />
        <span class="exhibit-ring exhibit-ring--inner" />
      </div>

      <!-- Framed Masthead -->
      <header class="exhibit-masthead">
        <div class="exhibit-frame">
          <h2 class="exhibit-wordmark">PARFUM</h2>
          <span class="exhibit-kicker">ANATOMY OF A SCENT</span>
        </div>

        <!-- Olfactory Phase Filter Bar (brings interactive discovery before clicking dots) -->
        <div class="exhibit-phase-bar" role="tablist" aria-label="Filter anatomy by olfactory phase">
          <button
            v-for="phase in phases"
            :key="phase.key"
            type="button"
            role="tab"
            class="exhibit-phase-btn"
            :class="{ 'is-active': activePhase === phase.key }"
            :aria-selected="activePhase === phase.key"
            @click="selectPhase(phase.key)"
          >
            <span class="exhibit-phase-dot" aria-hidden="true" />
            <span>{{ phase.label }}</span>
            <span v-if="phase.window" class="exhibit-phase-win">{{ phase.window }}</span>
          </button>
        </div>
      </header>

      <!-- Interactive Floating Centerpiece + Hotspots -->
      <div class="exhibit-canvas" @click.self="closeDetail">
        <!-- Subtle left-side telemetry readout -->
        <div class="exhibit-hud" aria-hidden="true">
          <div class="exhibit-hud-row">
            <span class="exhibit-hud-key">PHASE</span>
            <span class="exhibit-hud-val">{{ currentHud.phase }}</span>
          </div>
          <div class="exhibit-hud-row">
            <span class="exhibit-hud-key">WINDOW</span>
            <span class="exhibit-hud-val">{{ currentHud.window }}</span>
          </div>
          <div class="exhibit-hud-row">
            <span class="exhibit-hud-key">VOLATILITY</span>
            <span class="exhibit-hud-val">{{ currentHud.volatility }}</span>
          </div>
        </div>

        <div class="exhibit-rig" :class="{ 'is-shifted': activeIndex !== null }">
          <div class="exhibit-vessel-wrap">
            <div class="exhibit-shadow" aria-hidden="true" />

            <img
              src="/images/perfumes/perfume-3.png"
              alt="Architectural perfume flacon anatomy exhibit showing top notes, sillage mist, house plaque, heart accord, vessel glass, and drydown base"
              class="exhibit-vessel-img"
              draggable="false"
            >

            <!-- 6 Pulsing Hotspots pinned directly to bottle anatomy -->
            <button
              v-for="(item, idx) in hotspots"
              :key="item.id"
              type="button"
              class="exhibit-point"
              :class="{
                'is-active': activeIndex === idx,
                'is-dimmed': isPointDimmed(item, idx),
              }"
              :style="{ left: `${item.x}%`, top: `${item.y}%` }"
              :aria-label="`Inspect ${item.railLabel}: ${item.title}`"
              :aria-expanded="activeIndex === idx"
              @mouseenter="hoveredIndex = idx"
              @mouseleave="hoveredIndex = null"
              @click.stop="selectPoint(idx)"
            >
              <span class="exhibit-point-ping" aria-hidden="true" />
              <span class="exhibit-point-ring" aria-hidden="true" />
              <span class="exhibit-point-core" aria-hidden="true" />
              <span class="exhibit-point-tip">
                <span class="exhibit-tip-code">{{ String(idx + 1).padStart(2, '0') }}</span>
                <span>{{ item.railLabel }}</span>
              </span>
            </button>
          </div>
        </div>

        <!-- Subtle interaction prompt when idle -->
        <p v-if="activeIndex === null" class="exhibit-hint">
          SELECT A MARKER OR INDEX BELOW TO INSPECT EACH LAYER
        </p>
      </div>

      <!-- Slide-Over Frosted Dark Glass Detail Drawer -->
      <aside
        class="exhibit-drawer"
        :class="{ 'is-open': activeItem !== null }"
        aria-live="polite"
      >
        <template v-if="activeItem">
          <div class="exhibit-drawer-top">
            <span class="exhibit-drawer-eyebrow">{{ activeItem.railLabel }}</span>
            <button
              type="button"
              class="exhibit-shut"
              aria-label="Close detail panel"
              @click="closeDetail"
            >
              <Icon name="lucide:x" size="16" />
            </button>
          </div>

          <div class="exhibit-drawer-media">
            <img
              src="/images/perfumes/perfume-3.png"
              :alt="activeItem.title"
              class="exhibit-drawer-img"
              :style="{
                objectPosition: activeItem.cropPosition,
                transform: `scale(${activeItem.cropScale})`,
              }"
            >
            <span class="exhibit-drawer-plate">
              DETAIL {{ String((activeIndex ?? 0) + 1).padStart(2, '0') }} · {{ activeItem.window }}
            </span>
          </div>

          <div class="exhibit-drawer-body">
            <h3 class="exhibit-drawer-title">{{ activeItem.title }}</h3>
            <p class="exhibit-drawer-copy">{{ activeItem.description }}</p>

            <div class="exhibit-drawer-specs">
              <div class="exhibit-drawer-spec">
                <span>NOTES</span>
                <strong>{{ activeItem.notes }}</strong>
              </div>
              <div class="exhibit-drawer-spec">
                <span>ROLE</span>
                <strong>{{ activeItem.role }}</strong>
              </div>
            </div>
          </div>

          <div class="exhibit-drawer-nav">
            <button type="button" class="exhibit-step" @click="step(-1)">
              <Icon name="lucide:arrow-left" size="13" />
              <span>Previous</span>
            </button>
            <span class="exhibit-counter">
              {{ (activeIndex ?? 0) + 1 }} / {{ hotspots.length }}
            </span>
            <button type="button" class="exhibit-step" @click="step(1)">
              <span>Next</span>
              <Icon name="lucide:arrow-right" size="13" />
            </button>
          </div>
        </template>
      </aside>

      <!-- Bottom Full-Width Hairline Index Rail -->
      <nav class="exhibit-rail" aria-label="Scent anatomy index">
        <div class="exhibit-rail-inner">
          <button
            v-for="(item, idx) in hotspots"
            :key="item.id"
            type="button"
            class="exhibit-rail-btn"
            :class="{
              'is-active': activeIndex === idx,
              'is-phase-match': activePhase !== 'all' && item.phase === activePhase,
            }"
            @click="selectPoint(idx)"
          >
            {{ item.railLabel }}
          </button>

          <NuxtLink
            v-if="showFullLink"
            to="/anatomy"
            class="exhibit-rail-more"
          >
            FULL ANATOMY GUIDE
            <Icon name="lucide:arrow-right" size="12" />
          </NuxtLink>
        </div>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
type PhaseKey = 'all' | 'top' | 'heart' | 'base'

withDefaults(
  defineProps<{
    showFullLink?: boolean
  }>(),
  {
    showFullLink: true,
  },
)

interface ExhibitHotspot {
  id: string
  railLabel: string
  phase: Exclude<PhaseKey, 'all'>
  window: string
  volatility: string
  notes: string
  role: string
  title: string
  description: string
  x: number
  y: number
  cropPosition: string
  cropScale: number
}

const phases: { key: PhaseKey, label: string, window?: string }[] = [
  { key: 'all', label: 'ALL LAYERS' },
  { key: 'top', label: 'TOP', window: '0–15M' },
  { key: 'heart', label: 'HEART', window: '15M–4H' },
  { key: 'base', label: 'BASE', window: '4–12H+' },
]

const hotspots: ExhibitHotspot[] = [
  {
    id: 'top-notes',
    railLabel: 'TOP NOTES',
    phase: 'top',
    window: '0–15 MIN',
    volatility: 'HIGH',
    notes: 'Bergamot · Petitgrain · Aldehydes',
    role: 'Immediate Lift & First Impression',
    title: 'The Opening Impression',
    description:
      'Small, volatile aroma molecules flash off skin in the first fifteen minutes. Capture this fleeting bright lift in your Journal before the composition turns inward.',
    x: 50,
    y: 17,
    cropPosition: '50% 14%',
    cropScale: 1.55,
  },
  {
    id: 'sillage',
    railLabel: 'SILLAGE & MIST',
    phase: 'top',
    window: '0–2 HRS',
    volatility: 'AIRBORNE',
    notes: 'Fine Atomization · Ethanol Carrier',
    role: 'Trail & Radius in Air',
    title: 'Dispersion in the Air',
    description:
      'Fine micro-mist dispersion governs how smoothly a fragrance lifts off skin and trails behind you. Track spray count, projection, and humidity response per bottle.',
    x: 69,
    y: 32,
    cropPosition: '68% 28%',
    cropScale: 1.65,
  },
  {
    id: 'provenance',
    railLabel: 'HOUSE PLAQUE',
    phase: 'heart',
    window: 'ARCHIVE',
    volatility: 'PERMANENT',
    notes: 'House · Nose · Concentration · Batch',
    role: 'Collector Provenance',
    title: 'Provenance & Concentration',
    description:
      'House, perfumer, oil concentration, release year, and bottle volume — indexed cleanly in one private archive. Full flacons, travel sprays, and 2 ml decants sit side by side.',
    x: 46,
    y: 53,
    cropPosition: '46% 52%',
    cropScale: 1.5,
  },
  {
    id: 'heart-accord',
    railLabel: 'HEART ACCORD',
    phase: 'heart',
    window: '15M–4 HRS',
    volatility: 'MEDIUM',
    notes: 'Rose · Orris · Cardamom · Jasmine',
    role: 'Signature Character & Core',
    title: 'The Soul of the Composition',
    description:
      'Once the volatile opening softens, florals, spices, and green aromatics carry the fragrance for hours. House of Parfum maps every bottle across seven tactile olfactory families.',
    x: 61,
    y: 62,
    cropPosition: '60% 62%',
    cropScale: 1.55,
  },
  {
    id: 'preservation',
    railLabel: 'VESSEL & CARE',
    phase: 'base',
    window: 'YEARS',
    volatility: 'STABILITY',
    notes: 'Cool · Dark · Upright Storage',
    role: 'Maceration & Longevity',
    title: 'Maceration & Preservation',
    description:
      'Heat, UV light, and bathroom humidity silently oxidize delicate naturals. Pair your shelf record with our open Perfumery Almanac to preserve every bottle for years.',
    x: 34,
    y: 44,
    cropPosition: '34% 46%',
    cropScale: 1.55,
  },
  {
    id: 'drydown-base',
    railLabel: 'DRYDOWN BASE',
    phase: 'base',
    window: '4–12+ HRS',
    volatility: 'LOW · FIXATIVE',
    notes: 'Oud · Amber · Sandalwood · Vetiver',
    role: 'Anchor & Skin Memory',
    title: 'Resins, Woods & Memory',
    description:
      'Dense fixatives anchor a composition onto skin until nightfall. Daily Ritual draws your morning recommendation from what you own, the air outside, and what lingered yesterday.',
    x: 50,
    y: 86,
    cropPosition: '50% 88%',
    cropScale: 1.5,
  },
]

const activePhase = ref<PhaseKey>('all')
const activeIndex = ref<number | null>(null)
const hoveredIndex = ref<number | null>(null)

const activeItem = computed(() =>
  activeIndex.value === null ? null : (hotspots[activeIndex.value] ?? null),
)

const currentHud = computed(() => {
  const focus = activeIndex.value !== null
    ? hotspots[activeIndex.value]
    : hoveredIndex.value !== null
      ? hotspots[hoveredIndex.value]
      : null

  if (focus) {
    return {
      phase: focus.phase.toUpperCase(),
      window: focus.window,
      volatility: focus.volatility,
    }
  }

  if (activePhase.value === 'top') return { phase: 'TOP NOTES', window: '0–15 MIN', volatility: 'HIGH' }
  if (activePhase.value === 'heart') return { phase: 'HEART ACCORD', window: '15M–4 HRS', volatility: 'MEDIUM' }
  if (activePhase.value === 'base') return { phase: 'DRYDOWN BASE', window: '4–12+ HRS', volatility: 'LOW · FIXATIVE' }
  return { phase: 'FULL PYRAMID', window: '0M – 12H+', volatility: '6 MARKERS' }
})

function isPointDimmed(item: ExhibitHotspot, idx: number) {
  if (activeIndex.value !== null) return activeIndex.value !== idx
  if (activePhase.value !== 'all') return item.phase !== activePhase.value
  return false
}

function selectPhase(phase: PhaseKey) {
  activePhase.value = phase
  if (phase !== 'all' && activeIndex.value !== null) {
    const current = hotspots[activeIndex.value]
    if (current && current.phase !== phase) {
      const firstMatch = hotspots.findIndex((h) => h.phase === phase)
      activeIndex.value = firstMatch >= 0 ? firstMatch : null
    }
  }
}

function selectPoint(idx: number) {
  activeIndex.value = activeIndex.value === idx ? null : idx
}

function closeDetail() {
  activeIndex.value = null
}

function step(delta: number) {
  if (activeIndex.value === null) {
    activeIndex.value = 0
    return
  }
  activeIndex.value = (activeIndex.value + delta + hotspots.length) % hotspots.length
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeDetail()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.exhibit-shell {
  background: #0b0b0c;
  padding: clamp(14px, 3vw, 40px);
}

.exhibit-stage {
  position: relative;
  background: #050506;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 760px;
}

/* Dynamic stage spotlight reacts subtly to selected olfactory phase */
.exhibit-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse 62% 48% at 50% 0%,
    rgba(142, 142, 144, 0.22) 0%,
    rgba(142, 142, 144, 0.05) 45%,
    transparent 74%
  );
  transition: background 0.6s ease;
}

.exhibit-stage.is-phase-top .exhibit-glow {
  background: radial-gradient(
    ellipse 64% 50% at 50% 0%,
    rgba(198, 212, 224, 0.22) 0%,
    rgba(142, 166, 179, 0.06) 45%,
    transparent 74%
  );
}

.exhibit-stage.is-phase-heart .exhibit-glow {
  background: radial-gradient(
    ellipse 64% 50% at 50% 0%,
    rgba(246, 226, 206, 0.22) 0%,
    rgba(246, 226, 206, 0.05) 45%,
    transparent 74%
  );
}

.exhibit-stage.is-phase-base .exhibit-glow {
  background: radial-gradient(
    ellipse 64% 50% at 50% 0%,
    rgba(196, 152, 110, 0.22) 0%,
    rgba(140, 102, 70, 0.06) 45%,
    transparent 74%
  );
}

/* Concentric architectural radar rings behind the vessel */
.exhibit-reticle {
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.exhibit-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.045);
  margin-top: 64px;
}

.exhibit-ring--outer {
  width: min(560px, 78vw);
  height: min(560px, 78vw);
}

.exhibit-ring--inner {
  width: min(380px, 56vw);
  height: min(380px, 56vw);
  border-style: dashed;
  border-color: rgba(246, 226, 206, 0.07);
}

/* ─────────── Masthead + Phase Selector ─────────── */
.exhibit-masthead {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 48px 24px 8px;
}

.exhibit-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.42);
  padding: 18px clamp(32px, 6.5vw, 84px) 22px;
  text-align: center;
}

.exhibit-wordmark {
  font-family: 'Shippori Mincho B1', 'Times New Roman', serif;
  font-weight: 400;
  font-size: clamp(34px, 5vw, 68px);
  line-height: 0.98;
  letter-spacing: 0.24em;
  padding-left: 0.24em;
  text-transform: uppercase;
  color: #f3f1ed;
  margin: 0;
}

.exhibit-kicker {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, 50%);
  background: #050506;
  padding: 0 18px;
  white-space: nowrap;
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 11px;
  line-height: 1;
  letter-spacing: 0.42em;
  padding-left: calc(18px + 0.42em);
  text-transform: uppercase;
  color: #9c9ea1;
}

.exhibit-phase-bar {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(17, 17, 18, 0.72);
}

.exhibit-phase-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: transparent;
  border: none;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #8a8a8a;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.exhibit-phase-btn:last-child {
  border-right: none;
}

.exhibit-phase-btn:hover {
  color: #f6e2ce;
}

.exhibit-phase-btn.is-active {
  background: #202020;
  color: #ffffff;
}

.exhibit-phase-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.28);
  transition: background-color 0.2s ease;
}

.exhibit-phase-btn.is-active .exhibit-phase-dot {
  background: #f6e2ce;
}

.exhibit-phase-win {
  color: #6d6f72;
  font-weight: 400;
}

.exhibit-phase-btn.is-active .exhibit-phase-win {
  color: #f6e2ce;
}

/* ─────────── Stage Canvas ─────────── */
.exhibit-canvas {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 490px;
  padding: 12px 24px 28px;
}

.exhibit-hud {
  position: absolute;
  left: 32px;
  bottom: 24px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(11, 11, 12, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  min-width: 196px;
}

.exhibit-hud-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.exhibit-hud-key {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 10px;
  letter-spacing: 0.28em;
  color: #6d6f72;
}

.exhibit-hud-val {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.22em;
  color: #f6e2ce;
}

.exhibit-rig {
  position: relative;
  width: min(720px, 86vw);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.exhibit-rig.is-shifted {
  transform: translateX(-17%) scale(0.92);
}

.exhibit-vessel-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  animation: exhibit-drift 9.5s ease-in-out infinite;
}

.exhibit-stage.is-inspecting .exhibit-vessel-wrap {
  animation-play-state: paused;
}

@keyframes exhibit-drift {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}

.exhibit-shadow {
  position: absolute;
  left: 50%;
  bottom: 2%;
  width: 46%;
  height: 26px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.9) 0%, transparent 72%);
  filter: blur(8px);
  pointer-events: none;
}

.exhibit-vessel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  filter: saturate(0.45) contrast(1.18) brightness(0.88);
  -webkit-mask-image: radial-gradient(ellipse 46% 52% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.72) 72%, transparent 96%);
  mask-image: radial-gradient(ellipse 46% 52% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.72) 72%, transparent 96%);
  user-select: none;
}

.exhibit-hint {
  margin: 12px 0 0;
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 400;
  font-size: 10.5px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: #6d6f72;
  text-align: center;
}

/* ─────────── Pulsing Hotspots ─────────── */
.exhibit-point {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 4;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.exhibit-point.is-dimmed {
  opacity: 0.24;
}

.exhibit-point:hover,
.exhibit-point.is-active {
  opacity: 1;
  z-index: 8;
}

.exhibit-point-core {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 14px rgba(255, 255, 255, 0.7);
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.exhibit-point.is-active .exhibit-point-core {
  transform: scale(1.25);
  background: #f6e2ce;
}

.exhibit-point-ring {
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.55);
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.exhibit-point:hover .exhibit-point-ring,
.exhibit-point.is-active .exhibit-point-ring {
  transform: scale(1.24);
  border-color: #f6e2ce;
}

.exhibit-point-ping {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.45);
  animation: exhibit-ping 5s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
  pointer-events: none;
}

.exhibit-point.is-active .exhibit-point-ping {
  border-color: rgba(246, 226, 206, 0.65);
}

@keyframes exhibit-ping {
  0% { transform: scale(0.9); opacity: 0.7; }
  45% { transform: scale(2.15); opacity: 0; }
  100% { transform: scale(2.15); opacity: 0; }
}

.exhibit-point-tip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(17, 17, 18, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #f3f1ed;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.exhibit-tip-code {
  color: #f6e2ce;
}

.exhibit-point:hover .exhibit-point-tip,
.exhibit-point:focus-visible .exhibit-point-tip,
.exhibit-point.is-active .exhibit-point-tip {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* ─────────── Slide-Over Frosted Glass Drawer ─────────── */
.exhibit-drawer {
  position: absolute;
  top: 24px;
  right: 24px;
  bottom: 78px;
  width: min(392px, 31vw);
  min-width: 310px;
  z-index: 12;
  display: flex;
  flex-direction: column;
  background: linear-gradient(200deg, rgba(20, 20, 21, 0.94), rgba(6, 6, 7, 0.96));
  backdrop-filter: blur(22px) saturate(0.9);
  -webkit-backdrop-filter: blur(22px) saturate(0.9);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transform: translateX(calc(100% + 36px));
  opacity: 0;
  pointer-events: none;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
}

.exhibit-drawer.is-open {
  transform: translateX(0);
  opacity: 1;
  pointer-events: auto;
}

.exhibit-drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.exhibit-drawer-eyebrow {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: #f6e2ce;
}

.exhibit-shut {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: transparent;
  color: #f3f1ed;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.exhibit-shut:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: #ffffff;
}

.exhibit-drawer-media {
  position: relative;
  height: 204px;
  flex-shrink: 0;
  overflow: hidden;
  background: #0b0b0c;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.exhibit-drawer-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.55) contrast(1.12) brightness(0.9);
  transition: object-position 0.5s ease, transform 0.5s ease;
}

.exhibit-drawer-plate {
  position: absolute;
  left: 14px;
  bottom: 12px;
  padding: 4px 10px;
  background: rgba(5, 5, 6, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-size: 10px;
  letter-spacing: 0.26em;
  color: #e2e2e2;
}

.exhibit-drawer-body {
  flex: 1;
  padding: 22px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.exhibit-drawer-title {
  font-family: 'Cormorant Garamond', 'Shippori Mincho B1', serif;
  font-weight: 300;
  font-size: clamp(25px, 2vw, 31px);
  line-height: 1.08;
  color: #f3f1ed;
  margin: 0 0 12px;
}

.exhibit-drawer-copy {
  font-family: 'Barlow', sans-serif;
  font-weight: 300;
  font-size: 14.5px;
  line-height: 1.68;
  letter-spacing: 0.015em;
  color: #c8c8cc;
  margin: 0 0 18px;
}

.exhibit-drawer-specs {
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exhibit-drawer-spec {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
}

.exhibit-drawer-spec span {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  letter-spacing: 0.26em;
  color: #6d6f72;
}

.exhibit-drawer-spec strong {
  font-family: 'Barlow', sans-serif;
  font-weight: 400;
  color: #f6e2ce;
  text-align: right;
}

.exhibit-drawer-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
}

.exhibit-step {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #9c9ea1;
  cursor: pointer;
  padding: 4px 0;
  transition: color 0.2s ease;
}

.exhibit-step:hover {
  color: #ffffff;
}

.exhibit-counter {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.22em;
  color: #6d6f72;
}

/* ─────────── Bottom Index Rail ─────────── */
.exhibit-rail {
  position: relative;
  z-index: 3;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 18px 24px;
}

.exhibit-rail-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px 26px;
}

.exhibit-rail-btn {
  background: transparent;
  border: none;
  padding: 4px 0;
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #6d6f72;
  cursor: pointer;
  position: relative;
  transition: color 0.25s ease;
}

.exhibit-rail-btn:hover,
.exhibit-rail-btn.is-phase-match {
  color: #f6e2ce;
}

.exhibit-rail-btn.is-active {
  color: #ffffff;
}

.exhibit-rail-btn.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1px;
  background: #f6e2ce;
}

.exhibit-rail-more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 8px;
  padding: 6px 14px;
  border: 1px solid rgba(246, 226, 206, 0.45);
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 600;
  font-size: 10.5px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #f6e2ce;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.exhibit-rail-more:hover {
  background: #f6e2ce;
  color: #111112;
}

/* ─────────── Responsive ─────────── */
@media (max-width: 1120px) {
  .exhibit-hud {
    display: none;
  }

  .exhibit-rig.is-shifted {
    transform: none;
  }

  .exhibit-drawer {
    position: fixed;
    top: auto;
    left: 16px;
    right: 16px;
    bottom: 16px;
    width: auto;
    min-width: 0;
    max-height: 82vh;
    transform: translateY(calc(100% + 24px));
  }

  .exhibit-drawer.is-open {
    transform: translateY(0);
  }
}

@media (max-width: 640px) {
  .exhibit-stage {
    min-height: 580px;
  }

  .exhibit-canvas {
    min-height: 320px;
    padding: 12px 12px 24px;
  }

  .exhibit-phase-btn {
    padding: 8px 12px;
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .exhibit-vessel-wrap,
  .exhibit-point-ping {
    animation: none !important;
  }
}
</style>
