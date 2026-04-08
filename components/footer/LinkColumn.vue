<script setup lang="ts">
import type { FooterColumn } from '~/constants/footer-data'

defineProps<{
  column: FooterColumn
}>()
</script>

<template>
  <div class="min-w-0">
    <h3 class="mb-4 text-[17px] font-bold leading-tight tracking-tight text-white">
      {{ column.title }}
    </h3>
    <ul class="space-y-3">
      <li v-for="link in column.links" :key="link.label">
        <NuxtLink
          :to="link.href"
          class="footer-col-link text-[14px] font-normal leading-relaxed text-white/90 transition-colors hover:text-white focus-visible:text-white"
        >
          <span class="footer-col-link__label">{{ link.label }}</span>
        </NuxtLink>
      </li>
    </ul>
    <NuxtLink
      v-if="column.viewMoreHref"
      :to="column.viewMoreHref"
      class="view-more-link group relative z-0 mt-5 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-[14px] font-normal text-white motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.4,0,0.2,1)] hover:z-[1] hover:-translate-y-1.5 hover:scale-[1.04] hover:text-white hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.55)] focus-visible:z-[1] focus-visible:-translate-y-1.5 focus-visible:scale-[1.04] focus-visible:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.55)] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-visible:translate-y-0 motion-reduce:focus-visible:scale-100"
    >
      <span class="view-more-link__text">View More</span>
      <svg
        class="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 10L10 2M10 2H4M10 2v6"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </NuxtLink>
    <div v-if="column.showGetInTouch" class="mt-7">
      <NuxtLink
        to="#contact"
        class="git-touch-btn group inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-[14px] font-bold leading-none text-black transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/25"
      >
        <span class="git-touch-btn__mask relative inline-block overflow-hidden align-middle">
          <span class="git-touch-btn__out block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0">
            Get In Touch
          </span>
          <span
            class="git-touch-btn__in absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
            aria-hidden="true"
          >
            Get In Touch
          </span>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>

.footer-col-link__label {
  position: relative;
  display: inline-block;
  padding-bottom: 2px;
}

.footer-col-link__label::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.9);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 280ms ease;
}

.footer-col-link:hover .footer-col-link__label::after,
.footer-col-link:focus-visible .footer-col-link__label::after {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: reduce) {
  .footer-col-link__label::after {
    transition: none;
  }
}

.view-more-link__text {
  position: relative;
  display: inline-block;
  padding-bottom: 1px;
}

.view-more-link__text::after {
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

.view-more-link:hover .view-more-link__text::after,
.view-more-link:focus-visible .view-more-link__text::after {
  transform: scaleX(0);
}

@media (prefers-reduced-motion: reduce) {
  .view-more-link__text::after {
    transition: none;
  }
}
</style>
