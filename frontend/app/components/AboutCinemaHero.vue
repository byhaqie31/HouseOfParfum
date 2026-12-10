<template>
  <section class="cinema-hero" aria-label="House of Parfum cinematic introduction">
    <!-- Full-bleed living cinema backdrop (multi-plate slow Ken Burns film reel) -->
    <div class="cinema-media" aria-hidden="true">
      <div
        v-for="(frame, idx) in frames"
        :key="frame.src"
        class="cinema-slide"
        :class="{ 'is-active': activeFrame === idx }"
      >
        <img
          :src="frame.src"
          alt=""
          class="cinema-img"
          :class="`cinema-pan--${idx}`"
        >
      </div>

      <!-- Subtle 60fps drifting aromatic mist & illuminated atomizer motes -->
      <canvas ref="mistCanvas" class="cinema-canvas" />

      <!-- Flat obsidian scrim + edge vignettes for razor-sharp contrast -->
      <div class="cinema-scrim" />
    </div>

    <!-- Centered Editorial Stack (matches Forum Cases 100svh homepage hero) -->
    <div class="cinema-content">
      <img
        src="/images/hop-crest-white.png"
        alt="House of Parfum botanical monogram"
        class="cinema-mark"
      >

      <h1 class="cinema-headline">
        WEAR WHAT<br>MOVES YOU
      </h1>

      <p class="cinema-subline">
        A refined personal fragrance archive for quiet rituals,
        daily wear diaries, and enduring scent memory.
      </p>

      <div class="cinema-actions">
        <NuxtLink
          :to="auth.isLoggedIn ? '/user/today' : '/auth/register'"
          class="cinema-cta"
        >
          <span class="cinema-cta-text">
            {{ auth.isLoggedIn ? 'OPEN YOUR VANITY' : 'BEGIN YOUR SHELF' }}
          </span>
          <span class="cinema-cta-arrow" aria-hidden="true">
            <svg viewBox="0 0 28 8" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="7">
              <line x1="0" y1="4" x2="26" y2="4" stroke="currentColor" stroke-width="1.2" />
              <polyline points="22,1 26.5,4 22,7" stroke="currentColor" stroke-width="1.2" fill="none" />
            </svg>
          </span>
        </NuxtLink>
      </div>

      <!-- Forum Cases signature vertical fading scroll arrow -->
      <a
        href="#pillars"
        class="cinema-scroll-arrow"
        :style="{ opacity: arrowOpacity, transform: `translateX(-50%) translateY(${arrowShift}px)` }"
        aria-label="Scroll to explore House of Parfum"
      >
        <svg viewBox="0 0 8 112" fill="none" xmlns="http://www.w3.org/2000/svg" width="8" height="112">
          <defs>
            <linearGradient id="hop-arrow-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
              <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.95" />
            </linearGradient>
          </defs>
          <line x1="4" y1="0" x2="4" y2="108" stroke="url(#hop-arrow-fade)" stroke-width="1" />
          <polyline points="1,105 4,110 7,105" stroke="#FFFFFF" stroke-width="1" fill="none" />
        </svg>
      </a>
    </div>

    <!-- Subtle bottom corner cinema reel indicator -->
    <div class="cinema-reel-bar" aria-hidden="true">
      <button
        v-for="(frame, idx) in frames"
        :key="frame.label"
        type="button"
        class="cinema-reel-step"
        :class="{ 'is-active': activeFrame === idx }"
        tabindex="-1"
        @click="jumpFrame(idx)"
      >
        <span class="cinema-reel-num">0{{ idx + 1 }}</span>
        <span class="cinema-reel-track">
          <span class="cinema-reel-fill" />
        </span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
const auth = useAuthStore()

const frames = [
  { src: '/images/perfumes/perfume-3.png', label: 'Obsidian Flacon' },
  { src: '/images/perfumes/perfume-5.png', label: 'Nocturnal Amber' },
  { src: '/images/perfumes/perfume-1.png', label: 'Aromatic Mist' },
]

const activeFrame = ref(0)
let frameTimer: ReturnType<typeof setInterval> | null = null

function startReel() {
  if (frameTimer) clearInterval(frameTimer)
  frameTimer = setInterval(() => {
    activeFrame.value = (activeFrame.value + 1) % frames.length
  }, 7500)
}

function jumpFrame(idx: number) {
  activeFrame.value = idx
  startReel()
}

// Smoothly fade the signature vertical scroll arrow as the visitor scrolls
const arrowOpacity = ref(1)
const arrowShift = ref(0)

function onScroll() {
  const y = window.scrollY
  arrowOpacity.value = Math.max(0, 1 - y / 220)
  arrowShift.value = Math.min(24, y * 0.14)
}

// Subtle 60fps atmospheric aromatic mist + drifting light motes canvas
const mistCanvas = ref<HTMLCanvasElement | null>(null)
let rafId: number | null = null

interface MistParticle {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  warm: boolean
  phase: number
}

function initMistCanvas() {
  const canvas = mistCanvas.value
  if (!canvas) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = 0
  let height = 0

  function resize() {
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  resize()
  window.addEventListener('resize', resize)

  // Soft rising mist plumes + fine suspended atomizer dust
  const plumes: MistParticle[] = Array.from({ length: 14 }, (_, i) => ({
    x: (width / 14) * i + Math.random() * 80,
    y: height * (0.35 + Math.random() * 0.75),
    r: 120 + Math.random() * 190,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -(0.14 + Math.random() * 0.24),
    alpha: 0.025 + Math.random() * 0.032,
    warm: i % 3 === 0,
    phase: Math.random() * Math.PI * 2,
  }))

  const motes: MistParticle[] = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.7 + Math.random() * 1.6,
    vx: (Math.random() - 0.5) * 0.22,
    vy: -(0.12 + Math.random() * 0.3),
    alpha: 0.12 + Math.random() * 0.32,
    warm: Math.random() > 0.35,
    phase: Math.random() * Math.PI * 2,
  }))

  let tick = 0
  function draw() {
    if (!ctx) return
    tick += 0.008
    ctx.clearRect(0, 0, width, height)

    // Drifting translucent vapor plumes
    for (const p of plumes) {
      p.x += p.vx + Math.sin(tick + p.phase) * 0.15
      p.y += p.vy
      if (p.y + p.r < -40) {
        p.y = height + p.r + 20
        p.x = Math.random() * width
      }
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
      const rgb = p.warm ? '246, 226, 206' : '226, 226, 232'
      grad.addColorStop(0, `rgba(${rgb}, ${p.alpha})`)
      grad.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Fine suspended atomizer light motes
    for (const m of motes) {
      m.x += m.vx + Math.cos(tick * 1.4 + m.phase) * 0.1
      m.y += m.vy
      if (m.y < -10) {
        m.y = height + 10
        m.x = Math.random() * width
      }
      if (m.x < -10) m.x = width + 10
      if (m.x > width + 10) m.x = -10
      const flicker = 0.65 + 0.35 * Math.sin(tick * 2.2 + m.phase)
      const rgb = m.warm ? '246, 226, 206' : '255, 255, 255'
      ctx.fillStyle = `rgba(${rgb}, ${(m.alpha * flicker).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
      ctx.fill()
    }

    rafId = requestAnimationFrame(draw)
  }

  rafId = requestAnimationFrame(draw)

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize)
  })
}

onMounted(() => {
  startReel()
  initMistCanvas()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (frameTimer) clearInterval(frameTimer)
  if (rafId !== null) cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.cinema-hero {
  position: relative;
  width: 100%;
  height: 100svh;
  min-height: 680px;
  max-height: 1080px;
  overflow: hidden;
  background: #0b0b0c;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ─────────── Living Cinema Background ─────────── */
.cinema-media {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.cinema-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 2.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.cinema-slide.is-active {
  opacity: 1;
}

.cinema-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  filter: saturate(0.54) contrast(1.12) brightness(0.58);
  will-change: transform;
}

.cinema-pan--0 {
  animation: cinema-drift-0 18s ease-in-out infinite alternate;
}

.cinema-pan--1 {
  animation: cinema-drift-1 18s ease-in-out infinite alternate;
}

.cinema-pan--2 {
  animation: cinema-drift-2 18s ease-in-out infinite alternate;
}

@keyframes cinema-drift-0 {
  from { transform: scale(1.06) translate3d(0, 0, 0); }
  to { transform: scale(1.14) translate3d(-1.5%, -1%, 0); }
}

@keyframes cinema-drift-1 {
  from { transform: scale(1.12) translate3d(1%, -0.5%, 0); }
  to { transform: scale(1.05) translate3d(-1%, 1%, 0); }
}

@keyframes cinema-drift-2 {
  from { transform: scale(1.06) translate3d(-1%, 0.5%, 0); }
  to { transform: scale(1.15) translate3d(1.2%, -1.2%, 0); }
}

.cinema-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.cinema-scrim {
  position: absolute;
  inset: 0;
  z-index: 3;
  background:
    radial-gradient(ellipse 68% 58% at 50% 50%, rgba(17, 17, 18, 0.28) 0%, rgba(17, 17, 18, 0.68) 100%),
    linear-gradient(to bottom, rgba(17, 17, 18, 0.52) 0%, rgba(17, 17, 18, 0.14) 38%, rgba(17, 17, 18, 0.72) 100%);
}

/* ─────────── Centered Hero Stack (exact Forum homepage rhythm) ─────────── */
.cinema-content {
  position: relative;
  z-index: 5;
  width: 640px;
  max-width: calc(100% - 48px);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 26px;
  padding-top: 24px;
  margin-bottom: 44px;
}

.cinema-mark {
  width: 108px;
  height: 108px;
  object-fit: contain;
  display: block;
  opacity: 0.95;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.45));
}

.cinema-headline {
  margin: 0;
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', Arial, sans-serif;
  font-weight: 500;
  font-size: clamp(34px, 4.4vw, 52px);
  line-height: 1.32;
  letter-spacing: 0.26em;
  padding-left: 0.26em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 10px 36px rgba(0, 0, 0, 0.45);
}

.cinema-subline {
  margin: 0;
  max-width: 540px;
  text-wrap: balance;
  font-family: 'Barlow', Arial, sans-serif;
  font-weight: 300;
  font-size: clamp(17px, 1.8vw, 22px);
  line-height: 1.65;
  letter-spacing: 0.02em;
  color: rgba(243, 241, 237, 0.9);
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.cinema-actions {
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Frosted glass center-expanding CTA button (Forum .fx-cta--opens-center) */
.cinema-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  padding: 0 32px;
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(22.5px);
  -webkit-backdrop-filter: blur(22.5px);
  color: #ffffff;
  text-decoration: none;
  font-family: 'Barlow', Arial, sans-serif;
  font-weight: 600;
  font-size: 15px;
  line-height: 32px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    background-color 0.24s cubic-bezier(0.42, 0, 0.58, 1),
    border-color 0.24s cubic-bezier(0.42, 0, 0.58, 1),
    color 0.24s cubic-bezier(0.42, 0, 0.58, 1),
    padding 0.24s cubic-bezier(0.42, 0, 0.58, 1);
}

.cinema-cta-arrow {
  display: inline-flex;
  align-items: center;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  transform: translateX(-8px);
  transition:
    max-width 0.26s cubic-bezier(0.42, 0, 0.58, 1),
    opacity 0.22s ease,
    transform 0.26s cubic-bezier(0.42, 0, 0.58, 1),
    margin-left 0.26s cubic-bezier(0.42, 0, 0.58, 1);
}

.cinema-cta:hover,
.cinema-cta:focus-visible {
  background: #ffffff;
  border-color: #ffffff;
  color: #111112;
  padding: 0 38px;
}

.cinema-cta:hover .cinema-cta-arrow,
.cinema-cta:focus-visible .cinema-cta-arrow {
  max-width: 28px;
  opacity: 1;
  margin-left: 12px;
  transform: translateX(0);
}

/* Signature fading vertical scroll arrow */
.cinema-scroll-arrow {
  position: absolute;
  left: 50%;
  top: calc(100% + 28px);
  display: block;
  will-change: transform, opacity;
  transition: opacity 0.15s linear;
}

/* Subtle bottom-right reel progress strip */
.cinema-reel-bar {
  position: absolute;
  right: 44px;
  bottom: 28px;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 14px;
}

.cinema-reel-step {
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  padding: 4px 0;
  cursor: pointer;
}

.cinema-reel-num {
  font-family: 'Barlow Semi Condensed', 'Arial Narrow', sans-serif;
  font-weight: 500;
  font-size: 10px;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.42);
  transition: color 0.25s ease;
}

.cinema-reel-step.is-active .cinema-reel-num {
  color: #f6e2ce;
}

.cinema-reel-track {
  width: 28px;
  height: 1px;
  background: rgba(255, 255, 255, 0.22);
  overflow: hidden;
  display: block;
}

.cinema-reel-fill {
  display: block;
  width: 0;
  height: 100%;
  background: #ffffff;
}

.cinema-reel-step.is-active .cinema-reel-fill {
  animation: reel-progress 7.5s linear forwards;
}

@keyframes reel-progress {
  from { width: 0%; }
  to { width: 100%; }
}

@media (max-height: 820px) {
  .cinema-scroll-arrow {
    display: none;
  }

  .cinema-content {
    margin-bottom: 0;
  }
}

@media (max-width: 780px) {
  .cinema-hero {
    min-height: 600px;
  }

  .cinema-mark {
    width: 82px;
    height: 82px;
  }

  .cinema-reel-bar {
    right: 24px;
    bottom: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cinema-img,
  .cinema-reel-step.is-active .cinema-reel-fill {
    animation: none !important;
  }
}
</style>
