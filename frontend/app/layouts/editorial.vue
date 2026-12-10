<template>
  <div class="fc-page">
    <!-- Ambient film grain -->
    <div class="fc-grain" aria-hidden="true" />

    <!-- ─────────── Global Sticky Header (80px, blurred obsidian) ─────────── -->
    <header class="fc-header" :class="{ 'is-scrolled': scrolled }">
      <div class="fc-header-inner">
        <!-- Left navigation: direct top-level pages -->
        <nav class="fc-nav" aria-label="Primary navigation">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="fc-nav-link"
            :class="{ 'is-active': route.path === link.to }"
          >
            {{ link.label }}
          </NuxtLink>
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

        <!-- Centered serif wordmark -->
        <NuxtLink to="/about" class="fc-wordmark">
          HOUSE OF PARFUM
        </NuxtLink>

        <!-- Right utility CTA + profile/sign-in -->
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
        <NuxtLink to="/about" class="fc-mobile-link" @click="mobileMenuOpen = false">ABOUT</NuxtLink>
        <NuxtLink to="/wardrobe" class="fc-mobile-link" @click="mobileMenuOpen = false">THE SHELF</NuxtLink>
        <NuxtLink to="/journal" class="fc-mobile-link" @click="mobileMenuOpen = false">THE JOURNAL</NuxtLink>
        <NuxtLink to="/ritual" class="fc-mobile-link" @click="mobileMenuOpen = false">DAILY RITUAL</NuxtLink>
        <NuxtLink to="/anatomy" class="fc-mobile-link" @click="mobileMenuOpen = false">ANATOMY</NuxtLink>
        <NuxtLink to="/almanac" class="fc-mobile-link" @click="mobileMenuOpen = false">THE ALMANAC</NuxtLink>
        <NuxtLink to="/contact" class="fc-mobile-link" @click="mobileMenuOpen = false">CONTACT</NuxtLink>
        <NuxtLink
          :to="auth.isLoggedIn ? '/user/today' : '/auth/register'"
          class="fc-mobile-link is-accent"
          @click="mobileMenuOpen = false"
        >
          {{ auth.isLoggedIn ? 'OPEN VANITY →' : 'CREATE YOUR SHELF →' }}
        </NuxtLink>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <!-- ─────────── Monumental Architectural Footer ─────────── -->
    <footer id="footer" class="fc-footer">
      <div class="fc-footer-bg" aria-hidden="true">
        <img src="/images/perfumes/perfume-2.png" alt="" class="fc-footer-bg-img">
        <div class="fc-footer-bg-fade" />
      </div>

      <div class="fc-footer-inner">
        <div class="fc-footer-top">
          <!-- Left columns: FEATURES & REFERENCE -->
          <div class="fc-footer-cols">
            <div class="fc-footer-col">
              <h3 class="fc-footer-col-title">FEATURES</h3>
              <ul class="fc-footer-links">
                <li><NuxtLink to="/wardrobe">The Shelf</NuxtLink></li>
                <li><NuxtLink to="/journal">The Journal</NuxtLink></li>
                <li><NuxtLink to="/ritual">Daily Ritual</NuxtLink></li>
                <li>
                  <NuxtLink :to="auth.isLoggedIn ? '/user/today' : '/auth/register'">
                    {{ auth.isLoggedIn ? 'Open Vanity' : 'Create Account' }}
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <div class="fc-footer-col">
              <h3 class="fc-footer-col-title">REFERENCE</h3>
              <ul class="fc-footer-links">
                <li><NuxtLink to="/almanac">The Almanac</NuxtLink></li>
                <li><NuxtLink to="/anatomy">Anatomy of a Scent</NuxtLink></li>
                <li><NuxtLink to="/about">About House of Parfum</NuxtLink></li>
              </ul>
            </div>
          </div>

          <!-- Centered monumental white crest + wordmark -->
          <NuxtLink to="/about" class="fc-footer-brand">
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
          </NuxtLink>

          <!-- Right column: HOUSE & LEGAL -->
          <div class="fc-footer-cols fc-footer-cols--right">
            <div class="fc-footer-col">
              <h3 class="fc-footer-col-title">HOUSE</h3>
              <ul class="fc-footer-links">
                <li><NuxtLink to="/contact">Contact</NuxtLink></li>
                <li><NuxtLink to="/auth/login">Sign In</NuxtLink></li>
                <li><NuxtLink to="/privacy">Privacy Policy</NuxtLink></li>
                <li><NuxtLink to="/terms">Terms &amp; Conditions</NuxtLink></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="fc-footer-bottom">
          <div class="fc-footer-socials">
            <NuxtLink to="/almanac" aria-label="Perfumery Almanac" class="fc-social-link">
              <Icon name="lucide:book-open" size="19" />
            </NuxtLink>
            <NuxtLink to="/anatomy" aria-label="Anatomy of a Scent" class="fc-social-link">
              <Icon name="lucide:sparkles" size="19" />
            </NuxtLink>
            <NuxtLink to="/contact" aria-label="Contact House of Parfum" class="fc-social-link">
              <Icon name="lucide:mail" size="19" />
            </NuxtLink>
          </div>

          <p class="fc-footer-copy">
            &copy; {{ new Date().getFullYear() }} HOUSE OF PARFUM &middot; AXEL NOVA VENTURES &mdash; ALL RIGHTS RESERVED
          </p>

          <nav class="fc-footer-legal" aria-label="Legal and policy links">
            <NuxtLink to="/privacy">PRIVACY POLICY</NuxtLink>
            <NuxtLink to="/terms">TERMS &amp; CONDITIONS</NuxtLink>
            <NuxtLink to="/cookies">COOKIE POLICY</NuxtLink>
            <NuxtLink to="/contact">SHAH ALAM, MY</NuxtLink>
          </nav>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import '~/assets/css/editorial.css'

const auth = useAuthStore()
const route = useRoute()

const navLinks = [
  { label: 'ABOUT', to: '/about' },
  { label: 'SHELF', to: '/wardrobe' },
  { label: 'JOURNAL', to: '/journal' },
  { label: 'ANATOMY', to: '/anatomy' },
  { label: 'ALMANAC', to: '/almanac' },
]

const scrolled = ref(false)
const mobileMenuOpen = ref(false)

watch(() => route.fullPath, () => {
  mobileMenuOpen.value = false
})

function onScroll() {
  scrolled.value = window.scrollY > 24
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
  background: rgba(17, 17, 18, 0.82);
}

.fc-header-inner {
  max-width: 1440px;
  height: 80px;
  margin: 0 auto;
  padding: 0 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.fc-nav {
  display: flex;
  align-items: center;
  gap: 24px;
}

.fc-nav-link {
  font-family: var(--fc-cond);
  font-weight: 500;
  font-size: 12px;
  line-height: 1.06;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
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
  right: 0.28em;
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
  font-size: 20px;
  line-height: 1;
  letter-spacing: 0.24em;
  padding-left: 0.24em;
  text-transform: uppercase;
  color: var(--fc-white);
  text-decoration: none;
  white-space: nowrap;
}

.fc-header-right {
  display: flex;
  align-items: center;
  gap: 22px;
}

.fc-header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border: 1px solid var(--fc-white);
  font-family: var(--fc-cond);
  font-weight: 600;
  font-size: 12.5px;
  line-height: 1;
  letter-spacing: 0.26em;
  padding-left: calc(18px + 0.13em);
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
  background: rgba(17, 17, 18, 0.97);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  gap: 14px;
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

/* ─────────── Monumental Architectural Footer ─────────── */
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
  gap: 64px;
}

.fc-footer-cols--right {
  justify-content: flex-end;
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
  text-decoration: none;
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

@media (max-width: 1240px) {
  .fc-header-inner {
    padding: 0 24px;
  }

  .fc-nav {
    display: none;
  }

  .fc-mobile-toggle {
    display: inline-flex;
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

  .fc-footer-cols--right {
    justify-content: flex-start;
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
}
</style>
