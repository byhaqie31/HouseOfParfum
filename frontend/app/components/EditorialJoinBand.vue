<template>
  <section id="join" class="fc-join" aria-label="Create your fragrance archive">
    <div class="fc-join-inner">
      <div class="fc-join-left">
        <!-- Classical apothecary flacon & botanical crest -->
        <svg
          viewBox="0 0 138 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="fc-join-crest"
          aria-hidden="true"
        >
          <line x1="8" y1="50" x2="130" y2="50" stroke="#111112" stroke-width="1.2" />
          <rect x="61" y="7" width="16" height="6" stroke="#111112" stroke-width="1.15" />
          <path d="M64 13V18L56 24V46H82V24L74 18V13" stroke="#111112" stroke-width="1.15" />
          <line x1="62" y1="26" x2="62" y2="42" stroke="#111112" stroke-width="0.85" />
          <line x1="69" y1="25" x2="69" y2="42" stroke="#111112" stroke-width="0.85" />
          <line x1="76" y1="26" x2="76" y2="42" stroke="#111112" stroke-width="0.85" />
          <path d="M46 46C36 42 29 34 26 23" stroke="#111112" stroke-width="1" />
          <path d="M35 37L27 36M31 31L23 29M39 42L33 44" stroke="#111112" stroke-width="0.9" />
          <path d="M92 46C102 42 109 34 112 23" stroke="#111112" stroke-width="1" />
          <path d="M103 37L111 36M107 31L115 29M99 42L105 44" stroke="#111112" stroke-width="0.9" />
        </svg>

        <h2 class="fc-join-title">{{ title }}</h2>
        <p class="fc-join-sub">{{ subtitle }}</p>

        <form
          v-if="!auth.isLoggedIn"
          class="fc-join-form"
          @submit.prevent="handleSubmit"
        >
          <input
            v-model="email"
            type="email"
            placeholder="Enter email"
            aria-label="Email address"
            class="fc-join-input"
          >
          <button type="submit" class="fc-join-btn">
            {{ ctaLabel }}
          </button>
        </form>

        <div v-else class="fc-join-form">
          <NuxtLink to="/user/today" class="fc-join-btn fc-join-btn--wide">
            OPEN YOUR VANITY
          </NuxtLink>
        </div>

        <p class="fc-join-legal">
          Private by default. Free to build your shelf without algorithms or feeds.
          See our <NuxtLink to="/privacy" class="fc-join-legal-link">Privacy Policy</NuxtLink>.
        </p>
      </div>

      <!-- 346x414 Obsidian Vignette Card with crisp 1px white inset square -->
      <div class="fc-join-card">
        <img
          :src="image"
          :alt="imageAlt"
          class="fc-join-card-img"
        >
        <div class="fc-join-card-frame" aria-hidden="true" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    ctaLabel?: string
    image?: string
    imageAlt?: string
  }>(),
  {
    title: 'Enter the House',
    subtitle: 'The shelf begins with one bottle.',
    ctaLabel: 'JOIN',
    image: '/auth/login-hero.png',
    imageAlt: 'Monochrome chiaroscuro study of a smoking perfume flacon',
  },
)

const auth = useAuthStore()
const router = useRouter()
const email = ref('')

function handleSubmit() {
  const cleaned = email.value.trim()
  if (cleaned) {
    router.push({ path: '/auth/register', query: { email: cleaned } })
  }
  else {
    router.push('/auth/register')
  }
}

void props
</script>

<style scoped>
.fc-join {
  background: var(--fc-ice, #e2e2e2);
  color: var(--fc-obsidian, #111112);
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
  transition: background-color 0.2s ease;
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

@media (max-width: 780px) {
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
