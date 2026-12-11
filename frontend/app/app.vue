<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <AppToast />
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title: string | undefined) =>
    title ? `${title} · House of Parfum` : 'House of Parfum',
  meta: [
    { name: 'description', content: 'A personal architectural archive for the fragrances you own, wear, and remember.' },
    { name: 'theme-color', content: '#111112' },
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Shippori+Mincho+B1:wght@400;500;600;700&display=swap',
    },

    // Favicons (bundle in /public/favicon/)
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon/favicon.svg' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon/favicon-96x96.png' },
    { rel: 'shortcut icon', href: '/favicon/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
    { rel: 'manifest', href: '/favicon/site.webmanifest' },
  ],
  script: [
    {
      // Default to Obsidian dark mode matching the /about editorial system;
      // honour explicit user preference if they switched to light ("gallery") mode.
      key: 'canvas-mode',
      innerHTML:
        "(function(){try{var m=localStorage.getItem('hop.mode');document.documentElement.dataset.mode=(m==='light')?'light':'dark';}catch(e){document.documentElement.dataset.mode='dark';}})();",
      tagPosition: 'head',
    },
  ],
})
</script>
