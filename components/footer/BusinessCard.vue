<script setup lang="ts">
import type { BusinessUnit } from '~/constants/footer-data'

defineProps<{
  unit: BusinessUnit
}>()
</script>

<template>
  <div
    class="business-unit-card group/card relative z-0 flex min-h-[5.25rem] flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/10 px-5 py-4 motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.4,0,0.2,1)] hover:z-[1] hover:-translate-y-2 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)] focus-within:z-[1] focus-within:-translate-y-2 focus-within:scale-[1.02] focus-within:border-white/25 focus-within:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-within:translate-y-0 motion-reduce:focus-within:scale-100 sm:min-h-[5.5rem] sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-4"
  >
    <div class="min-h-[36px] min-w-0 shrink-0 sm:max-w-[42%] lg:max-w-[40%]">
      <template v-if="unit.variant === 'inventivai'">
        <p class="text-[1.05rem] font-medium tracking-tight text-white sm:text-[1.15rem]">
          Inventiv<span class="font-semibold text-white">Ai</span>
        </p>
      </template>
      <template v-else-if="unit.variant === 'digital'">
        <div class="flex flex-col leading-tight">
          <span class="text-[0.95rem] font-normal lowercase text-white sm:text-[1.02rem]">
            appinventiv
          </span>
          <span class="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
            DIGITAL
          </span>
        </div>
      </template>
      <template v-else>
        <div class="flex flex-col leading-tight">
          <span class="text-[0.95rem] font-normal lowercase text-white sm:text-[1.02rem]">
            appinventiv
          </span>
          <span class="text-[0.88rem] font-normal lowercase text-white/90">foundation</span>
        </div>
      </template>
    </div>
    <NuxtLink
      :to="unit.href"
      class="business-card-link group min-w-0 w-full text-left text-[13px] font-medium leading-snug text-white/95 transition-colors hover:text-white sm:w-auto sm:flex-1 sm:text-right"
    >
      <span
        class="inline-flex max-w-full flex-wrap items-center justify-start gap-x-1 gap-y-0.5 break-words sm:justify-end"
      >
        <span class="business-card-link__text">
          {{ unit.knowMoreLabel }}
        </span>
        <span class="inline-flex items-center">
          <svg
            class="h-3.5 w-3.5 shrink-0 translate-y-px motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 13L13 3M13 3H5M13 3v8"
              stroke="currentColor"
              stroke-width="1.3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.business-card-link__text {
  position: relative;
  display: inline-block;
  padding-bottom: 1px;
}

.business-card-link__text::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.9);
  transform-origin: left;
  transform: scaleX(1);
  transition: transform 280ms ease;
}

.business-card-link:hover .business-card-link__text::after,
.business-card-link:focus-visible .business-card-link__text::after {
  transform: scaleX(0);
}
</style>
