<script setup lang="ts">
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const canvas = useCanvasStore()

const nav = [
  { to: '/admin', label: 'Overview', icon: 'lucide:layout-dashboard', exact: true },
  { to: '/admin/perfumes', label: 'Registry', icon: 'lucide:spray-can' },
  { to: '/admin/brands', label: 'Houses', icon: 'lucide:building-2' },
  { to: '/admin/users', label: 'Members', icon: 'lucide:users' },
  { to: '/admin/almanac', label: 'Almanac', icon: 'lucide:book-open' },
  { to: '/admin/community', label: 'Community', icon: 'lucide:messages-square' },
]

const sidebarOpen = ref(false)

function isActive(item: { to: string; exact?: boolean }) {
  if (item.exact) return route.path === item.to
  return route.path === item.to || route.path.startsWith(item.to + '/')
}

const initials = computed(() => {
  const name = auth.user?.name?.trim()
  if (!name) return 'A'
  return name.split(/\s+/).slice(0, 2).map((p: string) => p[0]?.toUpperCase() ?? '').join('')
})

watch(() => route.path, () => { sidebarOpen.value = false })

async function handleLogout() {
  const api = useApi()
  try { await api.post('/logout', {}) } catch {}
  auth.logout()
  await router.push('/auth/login')
}
</script>

<template>
  <ClientOnly>
    <div class="min-h-screen lg:flex" style="background: var(--color-canvas);">
      <div class="hop-grain" aria-hidden="true" />

      <Transition
        enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0" enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100" leave-to-class="opacity-0"
      >
        <div
          v-if="sidebarOpen"
          class="fixed inset-0 z-40 lg:hidden"
          style="background: rgba(0, 0, 0, 0.65);"
          @click="sidebarOpen = false"
        />
      </Transition>

      <aside
        class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r px-5 py-6
               transition-transform duration-200 ease-in-out
               -translate-x-full lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
        :class="{ 'translate-x-0': sidebarOpen }"
        style="border-color: var(--color-rule); background: var(--color-surface);"
      >
        <div class="flex items-center justify-between gap-2 border-b px-1 pb-6" style="border-color: var(--color-rule);">
          <NuxtLink to="/admin" class="flex items-center gap-3">
            <img
              src="/images/hop-crest-white.png"
              alt=""
              class="h-9 w-9 shrink-0 object-contain"
              :style="{ filter: canvas.isDark ? 'none' : 'invert(1)' }"
            >
            <div>
              <div class="fd uppercase leading-none" style="font-size: 13px; letter-spacing: 0.18em; color: var(--color-ink);">
                House of Parfum
              </div>
              <div class="kicker mt-1.5" style="font-size: 9px; letter-spacing: 0.26em;">
                Admin portal
              </div>
            </div>
          </NuxtLink>
          <button
            class="lg:hidden"
            style="color: var(--color-ink-mute);"
            aria-label="Close menu"
            @click="sidebarOpen = false"
          >
            <Icon name="lucide:x" size="18" />
          </button>
        </div>

        <nav class="mt-6 flex flex-col gap-0.5" aria-label="Admin navigation">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="portal-nav-link flex items-center gap-3.5 px-3.5 py-3"
            :class="{ 'is-active': isActive(item) }"
          >
            <Icon :name="item.icon" size="16" class="shrink-0" />
            <span class="fm uppercase" style="font-size: 11px; letter-spacing: 0.22em;">{{ item.label }}</span>
          </NuxtLink>
        </nav>

        <div class="mt-auto flex flex-col gap-3 border-t pt-5" style="border-color: var(--color-rule);">
          <PortalSwitch current="admin" />
          <CanvasToggle variant="row" />

          <div class="flex items-center gap-3 border px-3 py-2.5" style="border-color: var(--color-rule);">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center border"
              style="border-color: var(--color-accent); background: var(--color-accent-soft); color: var(--color-accent);"
            >
              <span class="fd" style="font-size: 12px;">{{ initials }}</span>
            </span>
            <div class="min-w-0 flex-1">
              <div class="fb block truncate" style="font-size: 13px; font-weight: 400; color: var(--color-ink);">
                {{ auth.user?.name || 'Admin' }}
              </div>
              <div class="fb block truncate" style="font-size: 11px; color: var(--color-ink-mute);">
                Curation team
              </div>
            </div>
            <button
              class="shrink-0 transition-colors hover:text-[var(--color-ink)]"
              style="color: var(--color-ink-mute);"
              aria-label="Sign out"
              title="Sign out"
              @click="handleLogout"
            >
              <Icon name="lucide:log-out" size="15" />
            </button>
          </div>
        </div>
      </aside>

      <div class="flex min-w-0 flex-1 flex-col">
        <header
          class="sticky top-0 z-30 flex items-center gap-3 border-b px-5 py-3.5 lg:hidden"
          style="border-color: var(--color-rule); background: color-mix(in oklab, var(--color-canvas) 88%, transparent); backdrop-filter: blur(16px);"
        >
          <button style="color: var(--color-ink-soft);" aria-label="Open menu" @click="sidebarOpen = true">
            <Icon name="lucide:menu" size="20" />
          </button>
          <NuxtLink to="/admin" class="fd uppercase" style="font-size: 13px; letter-spacing: 0.2em; color: var(--color-ink);">
            House of Parfum
          </NuxtLink>
          <span class="kicker ml-auto" style="font-size: 9px;">Admin</span>
        </header>

        <main class="mx-auto w-full max-w-330 flex-1 px-5 pb-14 pt-6 md:px-10 md:pt-10">
          <slot />
        </main>
      </div>
    </div>

    <template #fallback>
      <div class="flex min-h-screen items-center justify-center" style="background: #111112;">
        <div class="fd uppercase animate-pulse" style="font-size: 16px; letter-spacing: 0.28em; color: #8a8a8a;">
          House of Parfum · Admin
        </div>
      </div>
    </template>
  </ClientOnly>
</template>

<style scoped>
.portal-nav-link {
  position: relative;
  color: var(--color-ink-mute);
  border-left: 2px solid transparent;
  transition: color 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
}

.portal-nav-link:hover {
  color: var(--color-ink);
  background: var(--color-surface-2);
}

.portal-nav-link.is-active {
  color: var(--color-ink);
  background: var(--color-surface-2);
  border-left-color: var(--color-accent);
}
</style>
