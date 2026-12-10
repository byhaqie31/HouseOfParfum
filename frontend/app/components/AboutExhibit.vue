<template>
  <section id="exhibit" class="exhibit-shell" aria-label="Anatomy of a Scent interactive exhibit">
    <div class="exhibit-stage" :class="{ 'is-inspecting': activeIndex !== null }">
      <!-- Overhead elliptical gallery spotlight -->
      <div class="exhibit-glow" aria-hidden="true" />

      <!-- Framed Masthead (Forum Cases boxed serif motif) -->
      <header class="exhibit-masthead">
        <div class="exhibit-frame">
          <h2 class="exhibit-wordmark">PARFUM</h2>
          <span class="exhibit-kicker">ANATOMY OF A SCENT</span>
        </div>
      </header>

      <!-- Interactive Floating Centerpiece + Hotspots -->
      <div class="exhibit-canvas" @click.self="closeDetail">
        <div class="exhibit-rig" :class="{ 'is-shifted': activeIndex !== null }">
          <div class="exhibit-vessel-wrap">
            <!-- Soft elliptical cast shadow beneath the flacon -->
            <div class="exhibit-shadow" aria-hidden="true" />

            <!-- Real studio flacon blended seamlessly into the #050506 void -->
            <img
              src="/images/perfumes/perfume-3.png"
              alt="Architectural perfume flacon study"
              class="exhibit-vessel-img"
              draggable="false"
            >

            <!-- 6 Interactive Hotspots pinned to the flacon anatomy -->
            <button
              v-for="(item, idx) in hotspots"
              :key="item.id"
              type="button"
              class="exhibit-point"
              :class="{
                'is-active': activeIndex === idx,
                'is-dimmed': activeIndex !== null && activeIndex !== idx,
              }"
              :style="{ left: `${item.x}%`, top: `${item.y}%` }"
              :aria-label="`Inspect ${item.railLabel}: ${item.title}`"
              :aria-expanded="activeIndex === idx"
              @click.stop="selectPoint(idx)"
            >
              <span class="exhibit-point-ping" aria-hidden="true" />
              <span class="exhibit-point-ring" aria-hidden="true" />
              <span class="exhibit-point-core" aria-hidden="true" />
              <span class="exhibit-point-tip">{{ item.railLabel }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Slide-over Frosted Dark Glass Detail Drawer (full stage height above rail) -->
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
                DETAIL {{ String((activeIndex ?? 0) + 1).padStart(2, '0') }}
              </span>
            </div>

            <div class="exhibit-drawer-body">
              <h3 class="exhibit-drawer-title">{{ activeItem.title }}</h3>
              <p class="exhibit-drawer-copy">{{ activeItem.description }}</p>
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
            :class="{ 'is-active': activeIndex === idx }"
            @click="selectPoint(idx)"
          >
            {{ item.railLabel }}
          </button>
        </div>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ExhibitHotspot {
  id: string
  railLabel: string
  title: string
  description: string
  x: number
  y: number
  cropPosition: string
  cropScale: number
}

const hotspots: ExhibitHotspot[] = [
  {
    id: 'top-notes',
    railLabel: 'TOP NOTES',
    title: 'The Opening Impression',
    description:
      'Volatile citruses, crisp herbs, and bright aldehydes strike the air in the first fifteen minutes. Log your opening impression in the Journal before the top notes evaporate into the heart.',
    x: 50,
    y: 17,
    cropPosition: '50% 14%',
    cropScale: 1.55,
  },
  {
    id: 'sillage',
    railLabel: 'SILLAGE & MIST',
    title: 'Dispersion in the Air',
    description:
      'Fine atomization determines how cleanly an accord lifts off skin and trails behind you. Track spray count, projection, and climate behavior across every bottle you wear.',
    x: 69,
    y: 32,
    cropPosition: '68% 28%',
    cropScale: 1.65,
  },
  {
    id: 'provenance',
    railLabel: 'HOUSE PLAQUE',
    title: 'Provenance & Concentration',
    description:
      'House, perfumer, oil concentration, release year, and bottle size — indexed in one quiet archive. Full flacons, travel sprays, and 2 ml discovery decants all sit side by side.',
    x: 46,
    y: 53,
    cropPosition: '46% 52%',
    cropScale: 1.5,
  },
  {
    id: 'heart-accord',
    railLabel: 'HEART ACCORD',
    title: 'The Soul of the Composition',
    description:
      'Once the opening settles, florals, spices, and green aromatics carry the fragrance for hours. House of Parfum maps each bottle into eight tactile olfactory worlds.',
    x: 61,
    y: 62,
    cropPosition: '60% 62%',
    cropScale: 1.55,
  },
  {
    id: 'preservation',
    railLabel: 'VESSEL & CARE',
    title: 'Maceration & Longevity',
    description:
      'Heat, light, and humidity silently degrade delicate naturals. The Almanac pairs practical storage guidance with over a hundred concise answers on perfumery craft.',
    x: 34,
    y: 44,
    cropPosition: '34% 46%',
    cropScale: 1.55,
  },
  {
    id: 'drydown-base',
    railLabel: 'DRYDOWN BASE',
    title: 'Resins, Woods & Memory',
    description:
      'Deep fixatives — amber, sandalwood, oud, vetiver, and skin musks — anchor a fragrance until nightfall. Today recommends your next reach from what you own and how the air feels.',
    x: 50,
    y: 86,
    cropPosition: '50% 88%',
    cropScale: 1.5,
  },
]

const activeIndex = ref<number | null>(null)
const activeItem = computed(() =>
  activeIndex.value === null ? null : (hotspots[activeIndex.value] ?? null),
)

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
  min-height: 700px;
}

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
}

/* ─────────── Masthead ─────────── */
.exhibit-masthead {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  padding: 52px 24px 12px;
}

.exhibit-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.42);
  padding: 20px clamp(36px, 7vw, 88px) 24px;
  text-align: center;
}

.exhibit-wordmark {
  font-family: 'Shippori Mincho B1', 'Times New Roman', serif;
  font-weight: 400;
  font-size: clamp(36px, 5.4vw, 72px);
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

/* ─────────── Stage Canvas ─────────── */
.exhibit-canvas {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 490px;
  padding: 24px 24px 36px;
}

.exhibit-rig {
  position: relative;
  width: min(740px, 88vw);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.exhibit-rig.is-shifted {
  transform: translateX(-16%) scale(0.92);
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
  filter: saturate(0.45) contrast(1.18) brightness(0.86);
  -webkit-mask-image: radial-gradient(ellipse 46% 52% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.72) 72%, transparent 96%);
  mask-image: radial-gradient(ellipse 46% 52% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.72) 72%, transparent 96%);
  user-select: none;
}

/* ─────────── Pulsing Hotspots ─────────── */
.exhibit-point {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 34px;
  height: 34px;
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
  opacity: 0.3;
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
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.65);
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
  transform: scale(1.22);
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
  border-color: rgba(246, 226, 206, 0.6);
}

@keyframes exhibit-ping {
  0% { transform: scale(0.9); opacity: 0.7; }
  45% { transform: scale(2.1); opacity: 0; }
  100% { transform: scale(2.1); opacity: 0; }
}

.exhibit-point-tip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  white-space: nowrap;
  padding: 6px 12px;
  background: rgba(17, 17, 18, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  bottom: 76px;
  width: min(400px, 34vw);
  min-width: 310px;
  z-index: 12;
  display: flex;
  flex-direction: column;
  background: linear-gradient(200deg, rgba(20, 20, 21, 0.92), rgba(6, 6, 7, 0.95));
  backdrop-filter: blur(22px) saturate(0.9);
  -webkit-backdrop-filter: blur(22px) saturate(0.9);
  border: 1px solid rgba(255, 255, 255, 0.13);
  transform: translateX(calc(100% + 32px));
  opacity: 0;
  pointer-events: none;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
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
  padding: 18px 22px;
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
  height: 220px;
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
  background: rgba(5, 5, 6, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-size: 10px;
  letter-spacing: 0.28em;
  color: #e2e2e2;
}

.exhibit-drawer-body {
  flex: 1;
  padding: 24px 22px;
  overflow-y: auto;
}

.exhibit-drawer-title {
  font-family: 'Cormorant Garamond', 'Shippori Mincho B1', serif;
  font-weight: 300;
  font-size: clamp(26px, 2.2vw, 34px);
  line-height: 1.08;
  color: #f3f1ed;
  margin: 0 0 14px;
}

.exhibit-drawer-copy {
  font-family: 'Barlow', sans-serif;
  font-weight: 300;
  font-size: 14.5px;
  line-height: 1.72;
  letter-spacing: 0.02em;
  color: #c8c8cc;
  margin: 0;
}

.exhibit-drawer-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 22px;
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
  gap: 10px 28px;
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

.exhibit-rail-btn:hover {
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

/* ─────────── Responsive ─────────── */
@media (max-width: 1024px) {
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
    max-height: 78vh;
    transform: translateY(calc(100% + 24px));
  }

  .exhibit-drawer.is-open {
    transform: translateY(0);
  }
}

@media (max-width: 640px) {
  .exhibit-stage {
    min-height: 540px;
  }

  .exhibit-canvas {
    min-height: 320px;
    padding: 16px 12px 24px;
  }

  .exhibit-masthead {
    padding-top: 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .exhibit-vessel-wrap,
  .exhibit-point-ping {
    animation: none !important;
  }
}
</style>
