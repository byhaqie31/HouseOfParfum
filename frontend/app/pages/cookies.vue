<template>
  <div>
    <section class="fc-subhero">
      <div class="fc-container--narrow">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">COOKIE POLICY</span>
        </nav>

        <p class="fc-eyebrow">LEGAL · BROWSER STORAGE</p>
        <h1 class="fc-display-h1" style="margin-top: 14px;">COOKIE POLICY</h1>
        <p class="fc-lead" style="margin-top: 18px;">
          House of Parfum uses minimal, strictly functional browser storage to keep you signed in and
          remember your display preferences — with zero advertising pixels or cross-site tracking cookies.
        </p>
      </div>
    </section>

    <section class="fc-band">
      <div class="fc-container--narrow">
        <div class="fc-table-wrap">
          <table class="fc-table">
            <thead>
              <tr>
                <th>STORAGE KEY</th>
                <th>TYPE</th>
                <th>PURPOSE</th>
                <th>RETENTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Authentication Token</td>
                <td>Strictly Necessary</td>
                <td>Maintains your signed-in session between the app and Laravel Sanctum API</td>
                <td>Until sign-out or session expiry</td>
              </tr>
              <tr>
                <td>hop.mode</td>
                <td>Preference (localStorage)</td>
                <td>Remembers Daytime vs After Dark canvas theme to prevent flash on load</td>
                <td>Persists until cleared</td>
              </tr>
              <tr>
                <td>Advertising / Retargeting</td>
                <td>None</td>
                <td>House of Parfum sets zero ad-network or third-party behavioural cookies</td>
                <td>Not applicable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <EditorialJoinBand />
  </div>
</template>

<script setup lang="ts">
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'

definePageMeta({ layout: 'editorial' })

useEditorialSeo({
  title: 'Cookie Policy',
  description:
    'Learn about the minimal, strictly necessary cookies and local storage keys used by House of Parfum.',
  path: '/cookies',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Cookie Policy', path: '/cookies' },
  ],
})
</script>
