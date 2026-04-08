<script setup lang="ts">
import { alliancesRow1, alliancesRow2 } from '~/constants/strategic-alliances'
</script>

<template>
  <section
    class="bg-black py-16 text-white lg:py-20 xl:py-24"
    aria-labelledby="strategic-alliances-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)]">
      <UiDropRevealTitle
        id="strategic-alliances-heading"
        :lines="['Strategic Alliances that', 'Power Innovation']"
        heading-class="mx-auto max-w-[22ch] px-4 text-center text-[1.65rem] font-bold leading-[1.2] tracking-tight text-white sm:max-w-none sm:px-6 sm:text-3xl sm:leading-[1.15] lg:px-10 lg:text-[2.25rem] lg:leading-[1.12]"
      />


      <div class="strategic-alliances-row mt-12 lg:mt-16">
        <div class="strategic-alliances-track">
          <div class="strategic-alliances-strip">
            <article
              v-for="p in alliancesRow1"
              :key="`r1a-${p.id}`"
              class="strategic-alliance-card"
            >
              <div class="strategic-alliance-card__logo">
                <span class="strategic-alliance-card__logo-text">{{ p.logo }}</span>
              </div>
              <p class="strategic-alliance-card__name">{{ p.name }}</p>
            </article>
            <article
              v-for="p in alliancesRow1"
              :key="`r1b-${p.id}`"
              class="strategic-alliance-card"
              aria-hidden="true"
            >
              <div class="strategic-alliance-card__logo">
                <span class="strategic-alliance-card__logo-text">{{ p.logo }}</span>
              </div>
              <p class="strategic-alliance-card__name">{{ p.name }}</p>
            </article>
          </div>
        </div>
      </div>

     
      <div class="strategic-alliances-row mt-5 lg:mt-5">
        <div class="strategic-alliances-track strategic-alliances-track--ltr">
          <div class="strategic-alliances-strip">
            <article
              v-for="p in alliancesRow2"
              :key="`r2a-${p.id}`"
              class="strategic-alliance-card"
            >
              <div class="strategic-alliance-card__logo">
                <span class="strategic-alliance-card__logo-text">{{ p.logo }}</span>
              </div>
              <p class="strategic-alliance-card__name">{{ p.name }}</p>
            </article>
            <article
              v-for="p in alliancesRow2"
              :key="`r2b-${p.id}`"
              class="strategic-alliance-card"
              aria-hidden="true"
            >
              <div class="strategic-alliance-card__logo">
                <span class="strategic-alliance-card__logo-text">{{ p.logo }}</span>
              </div>
              <p class="strategic-alliance-card__name">{{ p.name }}</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.strategic-alliances-strip {
  display: flex;
  width: max-content;
  flex-wrap: nowrap;
  align-items: stretch;
  gap: 1.25rem;
}

@media (min-width: 1024px) {
  .strategic-alliances-strip {
    gap: 1.5rem;
  }
}


.strategic-alliance-card {
  box-sizing: border-box;
  display: flex;
  width: 176px;
  min-width: 176px;
  max-width: 176px;
  aspect-ratio: 1 / 1;
  flex: 0 0 auto;
  flex-direction: column;
  flex-shrink: 0;
  align-items: stretch;
  justify-content: space-between;
  border-radius: 1.75rem;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background-color: #1a1a1a;
  padding: 1.35rem 1rem 1.1rem;
  text-align: center;
}

@media (min-width: 640px) {
  .strategic-alliance-card {
    width: 200px;
    min-width: 200px;
    max-width: 200px;
    padding: 1.5rem 1.125rem 1.2rem;
    border-radius: 1.85rem;
  }
}

.strategic-alliance-card__logo {
  display: flex;
  min-height: 0;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 0.25rem 0.125rem 0.5rem;
}

.strategic-alliance-card__logo-text {
  display: block;
  max-width: 100%;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: #ffffff;
}

@media (min-width: 640px) {
  .strategic-alliance-card__logo-text {
    font-size: 1rem;
    line-height: 1.15;
  }
}

.strategic-alliance-card__name {
  margin-top: auto;
  flex-shrink: 0;
  padding-top: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.02em;
  color: rgba(255, 255, 255, 0.88);
}

@media (min-width: 640px) {
  .strategic-alliance-card__name {
    font-size: 0.8125rem;
  }
}
</style>
