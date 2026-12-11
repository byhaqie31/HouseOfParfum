<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()
const canvas = useCanvasStore()

const nav = [
  { to: '/user/today', label: 'Today', icon: 'lucide:home' },
  { to: '/user/wardrobe', label: 'Shelf', icon: 'lucide:library' },
  { to: '/user/journal', label: 'Journal', icon: 'lucide:calendar-days' },
  { to: '/user/perfume', label: 'Discover', icon: 'lucide:compass' },
  { to: '/user/almanac', label: 'Almanac', icon: 'lucide:book-open' },
  { to: '/user/spectrum', label: 'Spectrum', icon: 'lucide:palette' },
]

const bottomNav = [
  { to: '/user/today', label: 'Today', icon: 'lucide:home' },
  { to: '/user/wardrobe', label: 'Shelf', icon: 'lucide:library' },
  { to: '/user/journal', label: 'Journal', icon: 'lucide:calendar-days' },
  { to: '/user/almanac', label: 'Almanac', icon: 'lucide:book-open' },
]

function isActive(to: string) {
  if (to === '/user/today') return route.path === '/user/today'
  return route.path.startsWith(to)
}

const initials = computed(() => {
  const name = auth.user?.name?.trim()
  if (!name) return ''
  return name.split(/\s+/).slice(0, 2).map((p: string) => p[0]?.toUpperCase() ?? '').join('')
})

const isAdmin = computed(() => auth.user?.role === 'admin')
</script>

<template>
  <ClientOnly>
    <div class="min-h-screen" style="background: var(--color-canvas);">
      <div class="hop-grain" aria-hidden="true" />

      <!-- ── Obsidian Architectural Sidebar (lg+) ─────────────────────── -->
      <aside
        class="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r px-5 py-6 lg:flex"
        style="border-color: var(--color-rule); background: var(--color-surface);"
      >
        <NuxtLink to="/user/today" class="flex items-center gap-3 px-1 pb-6 border-b" style="border-color: var(--color-rule);">
          <img
            src="/images/hop-crest-white.png"
            alt=""
            class="h-9 w-9 shrink-0 object-contain"
            :style="{ filter: canvas.isDark ? 'none' : 'invert(1)' }"
          >
          <div class="min-w-0">
            <div class="fd uppercase leading-none" style="font-size: 13px; letter-spacing: 0.18em; color: var(--color-ink);">
              House of Parfum
            </div>
            <div class="kicker mt-1.5" style="font-size: 9px; letter-spacing: 0.26em;">
              Your vanity
            </div>
          </div>
        </NuxtLink>

        <nav class="mt-6 flex flex-col gap-0.5" aria-label="Vanity navigation">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="portal-nav-link flex items-center gap-3.5 px-3.5 py-3"
            :class="{ 'is-active': isActive(item.to) }"
          >
            <Icon :name="item.icon" size="16" class="shrink-0" />
            <span class="fm uppercase" style="font-size: 11px; letter-spacing: 0.22em;">{{ item.label }}</span>
          </NuxtLink>
        </nav>

        <NuxtLink
          to="/user/wardrobe/add"
          class="hop-cta mt-6 w-full py-3"
          style="font-size: 11px;"
        >
          <Icon name="lucide:plus" size="15" />
          <span>Add a bottle</span>
        </NuxtLink>

        <div class="mt-auto flex flex-col gap-3 pt-5 border-t" style="border-color: var(--color-rule);">
          <PortalSwitch v-if="isAdmin" current="app" />

          <CanvasToggle variant="row" />

          <NuxtLink
            to="/user/profile"
            class="flex items-center gap-3 border px-3 py-2.5 transition-colors hover:bg-[var(--color-surface-2)]"
            style="border-color: var(--color-rule);"
          >
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center border"
              style="border-color: var(--color-accent); background: var(--color-accent-soft); color: var(--color-accent);"
            >
              <span class="fd" style="font-size: 12px;">{{ initials || '·' }}</span>
            </span>
            <span class="min-w-0">
              <span class="fb block truncate" style="font-size: 13px; font-weight: 400; color: var(--color-ink);">
                {{ auth.user?.name || 'Collector' }}
              </span>
              <span class="fb block truncate" style="font-size: 11px; color: var(--color-ink-mute);">
                {{ auth.user?.email || '—' }}
              </span>
            </span>
          </NuxtLink>
        </div>
      </aside>

      <!-- ── Mobile top bar (below lg) ────────────────────────────────── -->
      <header
        class="sticky top-0 z-30 flex items-center justify-between border-b px-5 py-3.5 lg:hidden"
        style="border-color: var(--color-rule); background: color-mix(in oklab, var(--color-canvas) 88%, transparent); backdrop-filter: blur(16px);"
      >
        <NuxtLink to="/user/today" class="flex items-center gap-2.5">
          <img
            src="/images/hop-crest-white.png"
            alt=""
            class="h-7 w-7 object-contain"
            :style="{ filter: canvas.isDark ? 'none' : 'invert(1)' }"
          >
          <span class="fd uppercase" style="font-size: 13px; letter-spacing: 0.2em; color: var(--color-ink);">
            House of Parfum
          </span>
        </NuxtLink>
        <div class="flex items-center gap-2">
          <NuxtLink
            v-if="isAdmin"
            to="/admin"
            class="flex h-9 w-9 items-center justify-center border"
            style="border-color: var(--color-rule); background: var(--color-surface); color: var(--color-ink-soft);"
            aria-label="Admin portal"
          >
            <Icon name="lucide:layout-dashboard" size="16" />
          </NuxtLink>
          <CanvasToggle variant="icon" />
          <NuxtLink
            to="/user/profile"
            class="flex h-9 w-9 items-center justify-center border"
            style="border-color: var(--color-accent); background: var(--color-accent-soft); color: var(--color-accent);"
            aria-label="Profile"
          >
            <span class="fd" style="font-size: 12px;">{{ initials || '·' }}</span>
          </NuxtLink>
        </div>
      </header>

      <!-- ── Main content ─────────────────────────────────────────────── -->
      <main class="lg:pl-64">
        <div class="mx-auto w-full max-w-330 px-5 pb-28 pt-6 md:px-10 md:pt-10 lg:pb-14">
          <slot />
        </div>
      </main>

      <!-- ── Mobile bottom nav (below lg) ─────────────────────────────── -->
      <nav
        class="fixed inset-x-0 bottom-0 z-40 flex items-stretch justify-around border-t px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 lg:hidden"
        style="border-color: var(--color-rule); background: color-mix(in oklab, var(--color-canvas) 94%, transparent); backdrop-filter: blur(16px);"
      >
        <NuxtLink
          v-for="item in bottomNav.slice(0, 2)"
          :key="item.to"
          :to="item.to"
          class="flex flex-1 flex-col items-center gap-1 py-1.5"
          :style="{ color: isActive(item.to) ? 'var(--color-accent)' : 'var(--color-ink-mute)' }"
        >
          <Icon :name="item.icon" size="19" />
          <span class="fm uppercase" style="font-size: 8.5px; letter-spacing: 0.16em;">{{ item.label }}</span>
        </NuxtLink>

        <div class="flex flex-1 items-center justify-center">
          <NuxtLink
            to="/user/wardrobe/add"
            class="-mt-4 flex h-12 w-12 items-center justify-center border"
            style="border-color: var(--color-ink); background: var(--color-ink); color: var(--color-canvas);"
            aria-label="Add a bottle"
          >
            <Icon name="lucide:plus" size="20" />
          </NuxtLink>
        </div>

        <NuxtLink
          v-for="item in bottomNav.slice(2)"
          :key="item.to"
          :to="item.to"
          class="flex flex-1 flex-col items-center gap-1 py-1.5"
          :style="{ color: isActive(item.to) ? 'var(--color-accent)' : 'var(--color-ink-mute)' }"
        >
          <Icon :name="item.icon" size="19" />
          <span class="fm uppercase" style="font-size: 8.5px; letter-spacing: 0.16em;">{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <LogWearModal />
    </div>

    <template #fallback>
      <div class="flex min-h-screen items-center justify-center" style="background: #111112;">
        <div class="fd uppercase animate-pulse" style="font-size: 16px; letter-spacing: 0.28em; color: #8a8a8a;">
          House of Parfum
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
