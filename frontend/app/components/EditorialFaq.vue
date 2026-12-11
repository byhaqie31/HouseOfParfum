<template>
  <section class="fc-band" :aria-label="heading">
    <div class="fc-container--narrow">
      <p class="fc-eyebrow">{{ eyebrow }}</p>
      <h2 class="fc-section-h2" style="margin-top: 12px;">{{ heading }}</h2>
      <p v-if="intro" class="fc-body" style="margin-top: 14px; max-width: 62ch;">
        {{ intro }}
      </p>

      <div class="fc-faq-list">
        <article
          v-for="(item, idx) in items"
          :key="item.q"
          class="fc-faq-item"
          :class="{ 'is-open': openIdx === idx }"
        >
          <h3 class="fc-faq-q-wrap">
            <button
              type="button"
              class="fc-faq-trigger"
              :aria-expanded="openIdx === idx"
              @click="openIdx = openIdx === idx ? null : idx"
            >
              <span class="fc-faq-num">{{ String(idx + 1).padStart(2, '0') }}</span>
              <span class="fc-faq-q">{{ item.q }}</span>
              <span class="fc-faq-plus" aria-hidden="true">
                <span class="fc-faq-bar fc-faq-bar--h" />
                <span class="fc-faq-bar fc-faq-bar--v" />
              </span>
            </button>
          </h3>
          <!-- Kept in DOM for full SSR crawlability (AEO/GEO) -->
          <div class="fc-faq-body">
            <div class="fc-faq-inner">
              <p class="fc-faq-a">{{ item.a }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SeoFaqItem } from '~/composables/useEditorialSeo'

withDefaults(
  defineProps<{
    eyebrow?: string
    heading?: string
    intro?: string
    items: SeoFaqItem[]
  }>(),
  {
    eyebrow: 'QUESTIONS & ANSWERS',
    heading: 'Reference Notes',
    intro: '',
  },
)

// Open the first item by default so visitors immediately see concise answer depth
const openIdx = ref<number | null>(0)
</script>

<style scoped>
.fc-faq-list {
  margin-top: 40px;
  border-top: 1px solid rgba(237, 237, 237, 0.35);
}

.fc-faq-item {
  border-bottom: 1px solid rgba(237, 237, 237, 0.25);
  transition: background-color 0.25s ease;
}

.fc-faq-item:hover,
.fc-faq-item.is-open {
  background: var(--fc-smoke);
}

.fc-faq-q-wrap {
  margin: 0;
}

.fc-faq-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 44px 1fr 18px;
  align-items: center;
  gap: 16px;
  padding: 24px 20px;
  background: transparent;
  border: none;
  color: var(--fc-white);
  cursor: pointer;
  text-align: left;
}

.fc-faq-num {
  font-family: var(--fc-cond);
  font-weight: 400;
  font-size: 13px;
  letter-spacing: 0.26em;
  color: var(--fc-sandstone);
}

.fc-faq-q {
  font-family: var(--fc-serif);
  font-weight: 500;
  font-size: 19px;
  line-height: 1.35;
  color: var(--fc-white);
}

.fc-faq-plus {
  position: relative;
  width: 16px;
  height: 16px;
  color: var(--fc-ice);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.fc-faq-item.is-open .fc-faq-plus {
  transform: rotate(45deg);
}

.fc-faq-bar {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: currentColor;
}

.fc-faq-bar--h { width: 16px; height: 1px; }
.fc-faq-bar--v { width: 1px; height: 16px; }

.fc-faq-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.fc-faq-item.is-open .fc-faq-body {
  grid-template-rows: 1fr;
}

.fc-faq-inner {
  overflow: hidden;
  padding: 0 20px 0 80px;
}

.fc-faq-a {
  margin: 0 0 24px;
  font-family: var(--fc-sans);
  font-weight: 300;
  font-size: 16px;
  line-height: 1.75;
  color: var(--fc-ice);
  max-width: 66ch;
}

@media (max-width: 640px) {
  .fc-faq-trigger {
    grid-template-columns: 32px 1fr 16px;
    padding: 20px 14px;
    gap: 12px;
  }

  .fc-faq-inner {
    padding: 0 14px 0 58px;
  }

  .fc-faq-q {
    font-size: 17px;
  }
}
</style>
