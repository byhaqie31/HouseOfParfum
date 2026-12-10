<template>
  <div>
    <section class="fc-subhero">
      <div class="fc-container--narrow">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">PRIVACY POLICY</span>
        </nav>

        <p class="fc-eyebrow">LEGAL · DATA STEWARDSHIP</p>
        <h1 class="fc-display-h1" style="margin-top: 14px;">PRIVACY POLICY</h1>
        <p class="fc-lead" style="margin-top: 18px;">
          House of Parfum is built as a private collector's instrument. We collect only what is needed to
          preserve your shelf and wear journal — never to sell, profile, or serve advertisements.
        </p>
      </div>
    </section>

    <section class="fc-band">
      <div class="fc-container--narrow fc-legal-stack">
        <article class="fc-legal-block">
          <span class="fc-legal-num">01</span>
          <div>
            <h2>Operator &amp; Controller</h2>
            <p>
              House of Parfum is operated by Axel Nova Ventures (Registration No. 202603119899 / CA0420977-U),
              based in Shah Alam, Malaysia. Questions regarding your data may be directed to
              <a href="mailto:baihaqie@axelnova.tech">baihaqie@axelnova.tech</a>.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">02</span>
          <div>
            <h2>Information We Collect</h2>
            <p>
              When you create an account, we store your name, email address, encrypted password, and the
              records you choose to add — including perfume bottles on your Shelf, daily Journal entries,
              and theme preferences. Public pages such as the Almanac and Anatomy guides require no account
              and store no personal profile.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">03</span>
          <div>
            <h2>How Your Data Is Used</h2>
            <p>
              Your records power your personal Wardrobe, Scent Calendar, and Daily Ritual suggestions.
              We do not sell personal information, run third-party ad networks, or publish your private
              collection publicly.
            </p>
          </div>
        </article>

        <article class="fc-legal-block">
          <span class="fc-legal-num">04</span>
          <div>
            <h2>Retention, Export &amp; Deletion</h2>
            <p>
              You remain in control of your archive. You may request export or permanent deletion of your
              account and all associated wardrobe and journal entries at any time by writing to
              <a href="mailto:baihaqie@axelnova.tech">baihaqie@axelnova.tech</a>.
            </p>
          </div>
        </article>
      </div>
    </section>

    <EditorialJoinBand
      title="Private by design"
      subtitle="Build your personal fragrance archive with zero ads and zero noise."
      cta-label="BEGIN"
    />
  </div>
</template>

<script setup lang="ts">
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'

definePageMeta({ layout: 'editorial' })

useEditorialSeo({
  title: 'Privacy Policy',
  description:
    'Read how House of Parfum (Axel Nova Ventures) protects your private perfume wardrobe, wear journal, and account data with zero advertising trackers.',
  path: '/privacy',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Privacy Policy', path: '/privacy' },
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
