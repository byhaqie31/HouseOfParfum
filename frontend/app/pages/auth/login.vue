<template>
  <div class="auth-shell">
    <div class="hop-grain" aria-hidden="true" />

    <!-- Left architectural visual panel -->
    <aside class="auth-aside">
      <img
        v-show="!heroFailed"
        :src="heroSrc"
        alt=""
        aria-hidden="true"
        class="auth-aside-img"
        @error="heroFailed = true"
      >
      <div class="auth-aside-scrim" aria-hidden="true" />
      <div class="auth-aside-frame" aria-hidden="true" />

      <div class="auth-aside-top">
        <NuxtLink to="/about" class="auth-brand">
          <img src="/images/hop-crest-white.png" alt="" class="auth-crest">
          <span class="auth-wordmark">HOUSE OF PARFUM</span>
        </NuxtLink>
        <NuxtLink to="/about" class="auth-back-link">
          <Icon name="lucide:arrow-left" size="13" />
          <span>ABOUT</span>
        </NuxtLink>
      </div>

      <div class="auth-aside-copy">
        <p class="auth-eyebrow">PERSONAL FRAGRANCE ARCHIVE</p>
        <h1 class="auth-headline">
          A companion for the bottles you wear,
          <em>and the ones you remember.</em>
        </h1>
        <p class="auth-lead">
          Catalogue your shelf, record daily wears in your scent journal,
          and unlock all twelve chapters of The Perfumery Almanac.
        </p>
      </div>

      <div class="auth-aside-bottom">
        <span>&copy; {{ new Date().getFullYear() }} HOUSE OF PARFUM &middot; AXEL NOVA VENTURES</span>
        <NuxtLink to="/almanac" class="auth-aside-link">READ ALMANAC CH. 01 →</NuxtLink>
      </div>
    </aside>

    <!-- Right form panel -->
    <section class="auth-main">
      <div class="auth-card">
        <NuxtLink to="/about" class="auth-mobile-brand">
          <img src="/images/hop-crest-white.png" alt="" class="auth-crest">
          <span>HOUSE OF PARFUM</span>
        </NuxtLink>

        <p class="auth-form-eyebrow">MEMBER ACCESS</p>
        <h2 class="auth-form-title">Welcome back</h2>
        <p class="auth-form-sub">Sign in to enter your Vanity.</p>

        <form class="auth-form" @submit.prevent="handleLogin">
          <div class="auth-field">
            <label for="email" class="auth-label">EMAIL</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              autocomplete="email"
              placeholder="you@example.com"
              class="auth-input"
            >
          </div>

          <div class="auth-field">
            <label for="password" class="auth-label">PASSWORD</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              autocomplete="current-password"
              placeholder="••••••••"
              class="auth-input"
            >
          </div>

          <p v-if="error" class="auth-error">{{ error }}</p>

          <button type="submit" :disabled="submitting" class="auth-submit">
            <span>{{ submitting ? 'SIGNING IN…' : 'SIGN IN' }}</span>
            <Icon name="lucide:arrow-right" size="15" />
          </button>
        </form>

        <div class="auth-switch">
          <span>NEW TO THE HOUSE?</span>
          <NuxtLink to="/auth/register" class="auth-switch-link">CREATE ACCOUNT →</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Sign In' })

const heroSrc = '/auth/login-hero.png'
const heroFailed = ref(false)

const api = useApi()
const auth = useAuthStore()
const router = useRouter()

const form = reactive({ email: '', password: '' })
const error = ref('')
const submitting = ref(false)

const handleLogin = async () => {
  error.value = ''
  submitting.value = true
  try {
    const data = await api.post('/login', form)
    auth.setToken(data.token)
    auth.setUser(data.user)
    await router.push(data.user.role === 'admin' ? '/admin' : '/user/today')
  }
  catch (_e) {
    error.value = 'Invalid email or password.'
  }
  finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.auth-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  background: #111112;
  color: #ffffff;
}

.auth-aside {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 44px 52px;
  background: #050506;
  border-right: 1px solid rgba(237, 237, 237, 0.16);
  overflow: hidden;
}

.auth-aside-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 62%;
  filter: grayscale(0.75) contrast(1.16) brightness(0.62);
}

.auth-aside-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(11, 11, 12, 0.72) 0%, rgba(11, 11, 12, 0.18) 42%, rgba(11, 11, 12, 0.86) 100%);
}

.auth-aside-frame {
  position: absolute;
  inset: 22px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  pointer-events: none;
  z-index: 2;
}

.auth-aside-top,
.auth-aside-copy,
.auth-aside-bottom {
  position: relative;
  z-index: 3;
}

.auth-aside-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #ffffff;
}

.auth-crest {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.auth-wordmark {
  font-family: var(--font-display);
  font-size: 15px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.auth-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-data);
  font-size: 11px;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  transition: color 0.2s ease;
}

.auth-back-link:hover {
  color: #f6e2ce;
}

.auth-aside-copy {
  max-width: 520px;
}

.auth-eyebrow {
  margin: 0 0 16px;
  font-family: var(--font-data);
  font-size: 11px;
  letter-spacing: 0.3em;
  color: #f6e2ce;
}

.auth-headline {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(30px, 3.3vw, 46px);
  line-height: 1.18;
  color: #ffffff;
}

.auth-headline em {
  font-family: var(--font-italic);
  font-style: italic;
  font-weight: 300;
  color: #f6e2ce;
}

.auth-lead {
  margin: 22px 0 0;
  font-family: var(--font-body);
  font-weight: 300;
  font-size: 16px;
  line-height: 1.72;
  color: rgba(226, 226, 226, 0.84);
  max-width: 44ch;
}

.auth-aside-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-family: var(--font-data);
  font-size: 10px;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.56);
}

.auth-aside-link {
  color: #f6e2ce;
  text-decoration: none;
}

.auth-aside-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* Right form panel */
.auth-main {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  background: #111112;
}

.auth-card {
  width: 100%;
  max-width: 400px;
}

.auth-mobile-brand {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 36px;
  text-decoration: none;
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 15px;
  letter-spacing: 0.24em;
}

.auth-form-eyebrow {
  margin: 0;
  font-family: var(--font-data);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: #f6e2ce;
}

.auth-form-title {
  margin: 12px 0 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 34px;
  line-height: 1.15;
  color: #ffffff;
}

.auth-form-sub {
  margin: 10px 0 0;
  font-family: var(--font-body);
  font-weight: 300;
  font-size: 15px;
  color: #8a8a8a;
}

.auth-form {
  margin-top: 36px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.auth-label {
  font-family: var(--font-data);
  font-size: 10.5px;
  letter-spacing: 0.24em;
  color: #c8c8cc;
}

.auth-input {
  width: 100%;
  height: 50px;
  padding: 0 16px;
  background: #161618;
  border: 1px solid rgba(237, 237, 237, 0.22);
  border-radius: 0;
  font-family: var(--font-body);
  font-weight: 300;
  font-size: 15px;
  color: #ffffff;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.auth-input::placeholder {
  color: #6d6f72;
}

.auth-input:focus {
  border-color: #f6e2ce;
  background: #1c1c1f;
}

.auth-error {
  margin: 0;
  font-family: var(--font-body);
  font-size: 13.5px;
  color: #f08a80;
}

.auth-submit {
  margin-top: 6px;
  width: 100%;
  height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 1px solid #ffffff;
  background: transparent;
  color: #ffffff;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 13px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.24s ease, color 0.24s ease;
}

.auth-submit:hover:not(:disabled) {
  background: #ffffff;
  color: #111112;
}

.auth-submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.auth-switch {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(237, 237, 237, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-data);
  font-size: 10.5px;
  letter-spacing: 0.2em;
  color: #8a8a8a;
}

.auth-switch-link {
  color: #f6e2ce;
  text-decoration: none;
}

.auth-switch-link:hover {
  color: #ffffff;
}

@media (max-width: 960px) {
  .auth-shell {
    grid-template-columns: 1fr;
  }

  .auth-aside {
    display: none;
  }

  .auth-mobile-brand {
    display: inline-flex;
    width: 100%;
  }
}
</style>
