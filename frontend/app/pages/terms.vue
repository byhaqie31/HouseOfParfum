<template>
  <div>
    <section class="fc-subhero">
      <div class="fc-container--narrow">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">TERMS &amp; CONDITIONS</span>
        </nav>

        <p class="fc-eyebrow">LEGAL · TERMS OF USE</p>
        <h1 class="fc-display-h1" style="margin-top: 14px;">TERMS &amp; CONDITIONS</h1>
        <p class="fc-lead" style="margin-top: 18px;">
          Clear, plain-spoken terms governing use of House of Parfum's public reference pages and
          authenticated fragrance archive tools.
        </p>
      </div>
    </section>

    <section class="fc-band">
      <div class="fc-container--narrow fc-legal-stack">
        <article class="fc-legal-block">
          <span class="fc-legal-num">01</span>
          <div>
            <h2>Scope of Service</h2>
            <p>
              House of Parfum provides an editorial fragrance reference volume (The Almanac and Anatomy
              guides) alongside a personal perfume shelf, wear diary, and daily recommendation service
              operated by Axel Nova Ventures.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">02</span>
          <div>
            <h2>Accounts &amp; Responsibility</h2>
            <p>
              You are responsible for maintaining the confidentiality of your login credentials and for
              entries logged under your account. Automated scraping, abuse of API endpoints, or attempts
              to interfere with service availability are prohibited.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">03</span>
          <div>
            <h2>Intellectual Property &amp; Catalogue References</h2>
            <p>
              Fragrance house names and perfume titles referenced in our discovery catalogue remain the
              trademarks of their respective owners and are indexed purely for personal collection
              identification and editorial reference.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">04</span>
          <div>
            <h2>Contact &amp; Governing Law</h2>
            <p>
              These terms are governed by the laws of Malaysia. For inquiries regarding these terms,
              contact <a href="mailto:baihaqie@axelnova.tech">baihaqie@axelnova.tech</a>.
            </p>
          </div>
        </article>
      </div>
    </section>

    <EditorialJoinBand />
  </div>
</template>

<script setup lang="ts">
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'

definePageMeta({ layout: 'editorial' })

useEditorialSeo({
  title: 'Terms & Conditions',
  description:
    'Terms and conditions for using House of Parfum, its public Perfumery Almanac, and personal fragrance collection tools.',
  path: '/terms',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Terms & Conditions', path: '/terms' },
  ],
})
</script>

<style scoped>
.fc-legal-stack {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--fc-edge);
}

.fc-legal-block {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 24px;
  padding: 36px 0;
  border-bottom: 1px solid var(--fc-edge);
}

.fc-legal-num {
  font-family: var(--fc-cond);
  font-size: 13px;
  letter-spacing: 0.28em;
  color: var(--fc-sandstone);
  padding-top: 6px;
}

.fc-legal-block h2 {
  margin: 0 0 14px;
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 24px;
  color: var(--fc-white);
}

.fc-legal-block p {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 16px;
  line-height: 1.78;
  color: var(--fc-ice);
}

.fc-legal-block a {
  color: var(--fc-sandstone);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 640px) {
  .fc-legal-block {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>
