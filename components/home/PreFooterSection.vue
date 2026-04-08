<script setup lang="ts">
import { officeLocations } from '~/constants/footer-offices'

const logoSrc =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/appi-blue-wht-logo.svg'

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/appinventiv/',
    icon: 'instagram',
  },
  {
    label: 'Linkedin',
    href: 'https://www.linkedin.com/company/appinventiv',
    icon: 'linkedin',
  },
  {
    label: 'X (Twitter)',
    href: 'https://twitter.com/appinventiv',
    icon: 'x',
  },
] as const
</script>

<template>
  <div
    class="border-b border-white/[0.06] bg-black text-white"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
     
      <div
        class="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16"
      >
        <div class="max-w-xl shrink-0">
          <NuxtLink to="/" class="inline-block py-1">
            <img
              :src="logoSrc"
              alt="Appinventiv"
              class="h-9 w-auto sm:h-10"
              width="200"
              height="40"
              loading="lazy"
              decoding="async"
            />
          </NuxtLink>
          <p class="mt-5 max-w-md text-[15px] font-normal leading-relaxed text-white sm:text-base">
            Digital product consulting, development, and engineering company.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <NuxtLink
              v-for="s in socialLinks"
              :key="s.label"
              :to="s.href"
              target="_blank"
              rel="noopener noreferrer"
              class="relative z-0 inline-flex items-center gap-2.5 rounded-lg border border-transparent bg-[#1A1A1A] px-4 py-2.5 text-[13px] font-medium text-white motion-safe:transition-[transform,box-shadow,background-color,border-color] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.4,0,0.2,1)] hover:z-[1] hover:-translate-y-1.5 hover:scale-[1.03] hover:border-white/10 hover:bg-[#252525] hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.75)] focus-visible:z-[1] focus-visible:-translate-y-1.5 focus-visible:scale-[1.03] focus-visible:border-white/10 focus-visible:bg-[#252525] focus-visible:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/25 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-visible:translate-y-0 motion-reduce:focus-visible:scale-100"
            >
              <span class="inline-flex h-5 w-5 shrink-0 items-center justify-center text-white">
                <svg
                  v-if="s.icon === 'instagram'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                  />
                </svg>
                <svg
                  v-else-if="s.icon === 'linkedin'"
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  />
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  class="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  />
                </svg>
              </span>
              {{ s.label }}
            </NuxtLink>
          </div>
        </div>

        <div
          class="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10 lg:flex-col lg:items-end xl:flex-row xl:items-center"
        >
         
          <div class="flex shrink-0 flex-col gap-1" aria-label="Deloitte Technology Fast 50">
            <div class="flex flex-wrap items-baseline gap-1.5 text-white">
              <span class="text-[22px] font-semibold leading-none tracking-tight sm:text-2xl">
                Deloitte
              </span>
              <span
                class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#86BC25] sm:h-2.5 sm:w-2.5"
                aria-hidden="true"
              />
              <span class="text-[22px] font-semibold leading-none sm:text-2xl">50</span>
            </div>
            <span
              class="text-[9px] font-medium uppercase tracking-[0.14em] text-neutral-400 sm:text-[10px]"
            >
              Technology Fast 50 India
            </span>
          </div>

          
          <div
            class="w-full max-w-[220px] rounded-xl border border-neutral-200/90 bg-white px-4 py-3.5 text-black shadow-sm sm:w-auto"
          >
            <div class="flex items-start gap-2">
              <span class="text-[22px] leading-none text-[#e6b325]" aria-hidden="true">★</span>
              <div class="min-w-0 flex-1">
                <p class="text-lg font-bold leading-tight text-black">4.6/5</p>
                <NuxtLink
                  to="#"
                  class="mt-0.5 block text-[13px] font-medium text-[#17313f] underline decoration-[#17313f]/30 underline-offset-2 hover:text-[#0f232e]"
                >
                  89 reviews
                </NuxtLink>
                <p class="mt-2 text-[10px] font-medium uppercase tracking-wide text-neutral-500">
                  Powered by Clutch
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div class="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 xl:mt-24 xl:grid-cols-6">
        <div
          v-for="office in officeLocations"
          :key="office.id"
          class="flex min-h-[200px] flex-col rounded-[20px] border border-[#222222] bg-transparent p-5 sm:min-h-[220px]"
        >
          <div
            class="mb-4 h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/10 bg-black/40"
          >
            <img
              :src="`https://flagcdn.com/w80/${office.flagCode}.png`"
              :srcset="`https://flagcdn.com/w160/${office.flagCode}.png 2x`"
              width="44"
              height="44"
              class="h-full w-full object-cover"
              :alt="`${office.country} flag`"
              loading="lazy"
            />
          </div>
          <h3 class="text-base font-bold leading-snug text-white">
            {{ office.country }}
          </h3>
          <p class="mt-2 text-[13px] font-normal leading-relaxed text-white/65">
            {{ office.address }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
