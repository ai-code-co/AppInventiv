<script setup lang="ts">
import { headerNavItems } from '~/constants/site-nav'
</script>

<template>
  <header class="bg-black text-white">
    <div
      class="mx-auto flex h-[75px] max-w-[var(--container-max)] items-center justify-between px-6 sm:px-8 lg:px-12"
    >
      <NuxtLink to="/" class="flex shrink-0 items-center py-1">
        <img
          src="https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/appi-blue-wht-logo.svg"
          alt="Appinventiv"
          class="h-8 w-auto sm:h-9"
          width="200"
          height="40"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
      </NuxtLink>

      <div
        class="hidden items-center md:flex md:gap-10 lg:gap-14"
      >
        <nav class="flex items-center gap-6 lg:gap-7" aria-label="Primary">
          <NuxtLink
            v-for="item in headerNavItems"
            :key="item.label"
            :to="item.href"
            class="inline-flex items-center gap-1.5 text-[15px] font-normal text-white transition hover:text-white/90"
          >
            <span>{{ item.label }}</span>
            <svg
              class="h-2.5 w-2.5 shrink-0 text-white/70"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1.5 3.5L5 7l3.5-3.5"
                stroke="currentColor"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </NuxtLink>
        </nav>

        <NuxtLink
          to="#contact"
          class="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2563eb] px-6 py-2.5 text-sm font-bold text-white shadow-none transition hover:bg-[#1d4ed8]"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.6 10.8c1.7 3.4 4.3 6 7.7 7.7l2.6-2.6c.4-.4 1-.5 1.5-.3 1.6.5 3.3.8 5.1.8.8 0 1.5.7 1.5 1.5V21c0 .8-.7 1.5-1.5 1.5C10.4 22.5 1.5 13.6 1.5 2.5 1.5 1.7 2.2 1 3 1h3.5c.8 0 1.5.7 1.5 1.5 0 1.8.3 3.5.8 5.1.2.5.1 1.1-.3 1.5l-2.6 2.6z"
              fill="currentColor"
            />
          </svg>
          Contact Us
        </NuxtLink>
      </div>

      <NuxtLink
        to="#contact"
        class="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-xs font-bold text-white md:hidden"
      >
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M6.6 10.8c1.7 3.4 4.3 6 7.7 7.7l2.6-2.6c.4-.4 1-.5 1.5-.3 1.6.5 3.3.8 5.1.8.8 0 1.5.7 1.5 1.5V21c0 .8-.7 1.5-1.5 1.5C10.4 22.5 1.5 13.6 1.5 2.5 1.5 1.7 2.2 1 3 1h3.5c.8 0 1.5.7 1.5 1.5 0 1.8.3 3.5.8 5.1.2.5.1 1.1-.3 1.5l-2.6 2.6z"
          />
        </svg>
        Contact
      </NuxtLink>
    </div>
  </header>
</template>
