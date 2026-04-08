<script setup lang="ts">
import { legalLinks } from '~/constants/footer-data'
</script>

<template>
  <div
    class="mx-auto flex max-w-[var(--container-max)] flex-col items-center gap-4 border-t border-white/10 px-4 py-8 text-[12px] text-white/75 sm:px-6 lg:flex-row lg:justify-between lg:gap-6 lg:px-8 lg:py-7"
  >
    <div class="flex flex-wrap items-center justify-center gap-x-0.5 gap-y-1 lg:justify-start">
      <template v-for="(link, i) in legalLinks" :key="link.label">
        <span v-if="i > 0" class="px-1.5 text-white/35" aria-hidden="true">|</span>
        <NuxtLink
          :to="link.href"
          class="legal-bar-link text-white/90 transition-colors hover:text-white focus-visible:text-white"
        >
          <span class="legal-bar-link__text">{{ link.label }}</span>
        </NuxtLink>
      </template>
    </div>
    <p class="max-w-xl text-center text-[11px] leading-relaxed text-white/70 lg:text-[12px]">
      Copyright ©2026—2027 Appinventiv All Rights Reserved.
    </p>
    <div class="flex justify-center lg:justify-end">
      <a
        href="https://www.dmca.com/Protection/Status.aspx"
        target="_blank"
        rel="noopener noreferrer"
        class="dmca-badge group inline-flex items-center gap-2.5 rounded-[10px] border border-white bg-transparent px-3 py-2 text-white shadow-none outline-none transition-shadow motion-safe:duration-300 motion-safe:ease-out hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-white/50 sm:gap-3 sm:px-3.5 sm:py-2.5"
        aria-label="DMCA Protected"
      >
        <span class="shrink-0 text-white" aria-hidden="true">
          <svg
            class="h-7 w-7 sm:h-8 sm:w-8"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </span>
        <span class="flex min-w-0 flex-col leading-none">
          <span class="font-sans text-[1.05rem] font-bold tracking-tight text-white sm:text-[1.15rem]">
            DMCA
          </span>
          <span
            class="mt-1 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white sm:text-[0.65rem]"
          >
            Protected
          </span>
        </span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.legal-bar-link__text {
  position: relative;
  display: inline-block;
  padding-bottom: 1px;
}

.legal-bar-link__text::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.85);
  transform-origin: left;
  transform: scaleX(1);
  transition: transform 280ms ease;
}

.legal-bar-link:hover .legal-bar-link__text::after,
.legal-bar-link:focus-visible .legal-bar-link__text::after {
  transform: scaleX(0);
}

@media (prefers-reduced-motion: reduce) {
  .legal-bar-link__text::after {
    transition: none;
  }
}
</style>
