<template>
  <div>
    <section class="fc-subhero">
      <div class="fc-container">
        <nav class="fc-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/about">HOUSE OF PARFUM</NuxtLink>
          <span class="fc-breadcrumb-sep">/</span>
          <span class="fc-breadcrumb-current">CONTACT</span>
        </nav>

        <div class="fc-subhero-grid">
          <div>
            <p class="fc-eyebrow">CORRESPONDENCE · SHAH ALAM, MALAYSIA</p>
            <h1 class="fc-display-h1" style="margin-top: 14px;">CONTACT THE HOUSE</h1>
            <p class="fc-lead" style="margin-top: 22px; max-width: 54ch;">
              Missing a rare house in the catalogue, have a question for The Almanac, or want to share
              feedback on House of Parfum? Reach out directly.
            </p>

            <div class="fc-subhero-actions">
              <a href="mailto:baihaqie@axelnova.tech" class="fc-primary-cta">
                <span>EMAIL THE MAISON</span>
                <span class="fc-primary-cta-arrow" aria-hidden="true">
                  <Icon name="lucide:arrow-right" size="16" />
                </span>
              </a>
              <NuxtLink to="/almanac" class="fc-ghost-link">
                <span>BROWSE THE ALMANAC</span>
                <Icon name="lucide:arrow-right" size="14" />
              </NuxtLink>
            </div>
          </div>

          <div class="fc-contact-ledger">
            <dl class="fc-contact-list">
              <div class="fc-contact-row">
                <dt>STUDIO</dt>
                <dd>Axel Nova Ventures</dd>
              </div>
              <div class="fc-contact-row">
                <dt>REGISTRATION</dt>
                <dd>202603119899 (CA0420977-U)</dd>
              </div>
              <div class="fc-contact-row">
                <dt>LOCATION</dt>
                <dd>Shah Alam, Selangor, Malaysia</dd>
              </div>
              <div class="fc-contact-row">
                <dt>DIRECT EMAIL</dt>
                <dd><a href="mailto:baihaqie@axelnova.tech">baihaqie@axelnova.tech</a></dd>
              </div>
              <div class="fc-contact-row">
                <dt>FOUNDER</dt>
                <dd>
                  <a href="https://baihaqie.com" target="_blank" rel="noopener noreferrer">
                    Baihaqie Yusri
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <EditorialJoinBand
      title="Begin your fragrance archive"
      subtitle="Create your private shelf in less than a minute."
      cta-label="CREATE"
    />
  </div>
</template>

<script setup lang="ts">
import EditorialJoinBand from '~/components/EditorialJoinBand.vue'

definePageMeta({ layout: 'editorial' })

useEditorialSeo({
  title: 'Contact House of Parfum',
  description:
    'Contact House of Parfum and Axel Nova Ventures in Shah Alam, Malaysia for catalogue requests, Almanac questions, or account support.',
  path: '/contact',
  breadcrumbs: [
    { name: 'House of Parfum', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ],
})
</script>

<style scoped>
.fc-contact-ledger {
  border: 1px solid var(--fc-edge);
  background: var(--fc-void);
  padding: 36px 32px;
}

.fc-contact-list {
  margin: 0;
  padding: 0;
}

.fc-contact-row {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 16px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.fc-contact-row:last-child {
  border-bottom: none;
}

.fc-contact-row dt {
  font-family: var(--fc-cond);
  font-size: 11.5px;
  letter-spacing: 0.3em;
  color: var(--fc-flint);
}

.fc-contact-row dd {
  margin: 0;
  font-family: var(--fc-sans);
  font-weight: 400;
  font-size: 15px;
  color: var(--fc-white);
  text-align: right;
}

.fc-contact-row a {
  color: var(--fc-sandstone);
  text-decoration: none;
}

.fc-contact-row a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
