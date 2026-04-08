<script setup lang="ts">
import { heroTrustBadges } from '~/constants/hero-trust-badges'

const videoRef = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  const el = videoRef.value
  if (!el) return
  el.muted = true
  const run = () => {
    el.play().catch(() => {
      
    })
  }
  run()
  el.addEventListener('loadeddata', run, { once: true })
})

function chipTitleClass(variant?: string) {
  return variant === 'entrepreneur' ? 'text-red-400' : 'text-white'
}
</script>

<template>
  <section
    class="hero-video-viewport-fill relative w-full shrink-0 overflow-hidden bg-black"
    aria-labelledby="hero-video-heading"
  >
    <div class="relative h-full min-h-[inherit] w-full">
      <video
        ref="videoRef"
        class="absolute inset-0 z-0 h-full w-full object-cover"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
      >
        <source
          src="https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/video/appi-home-hero-video.mp4"
          type="video/mp4"
        />
      </video>

      <div
        class="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/85 via-black/50 to-black/20 md:from-black/80 md:via-black/40 md:to-transparent"
        aria-hidden="true"
      />

      <div class="absolute inset-0 z-[2] flex flex-col px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-8 lg:px-10 lg:pb-10 lg:pt-10 xl:px-12">
        <div
          class="pointer-events-auto mx-auto flex w-full max-w-[var(--container-max)] flex-1 flex-col justify-center"
        >
          <div class="max-w-[34rem] lg:max-w-[36rem] xl:max-w-[40rem]">
            <h1
              id="hero-video-heading"
              class="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl sm:leading-[1.12] lg:text-5xl lg:leading-[1.1] xl:text-[2.75rem] xl:leading-[1.08]"
            >
              Engineering the Next Generation of Digital Systems with AI
            </h1>
            <p
              class="mt-4 text-base leading-relaxed text-white/95 sm:mt-5 sm:text-lg sm:leading-relaxed lg:text-[1.0625rem]"
            >
              Appinventiv engineers secure, scalable digital systems by combining strong architecture,
              data engineering, and AI capabilities, helping organizations move from strategy to
              reliable systems in production.
            </p>
            <NuxtLink
              to="#contact"
              class="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-sm font-bold text-white shadow-none transition hover:bg-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-8 sm:px-7 sm:py-3.5 sm:text-[15px]"
            >
              Consult Our Strategy Team
              <svg
                class="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 17L17 7M17 7H9M17 7V15"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>

     
      <div
        class="pointer-events-auto absolute bottom-[5.75rem] right-4 z-[3] w-[min(92vw,36rem)] max-w-full sm:bottom-24 sm:right-5 md:right-7 md:w-[min(92vw,38rem)] lg:bottom-28 lg:right-9 xl:right-11"
        role="region"
        aria-label="Awards and recognition"
      >
       
        <div
          class="hidden flex-wrap justify-end gap-x-4 gap-y-2 motion-reduce:flex motion-reduce:justify-end"
        >
          <div
            v-for="badge in heroTrustBadges"
            :key="`static-${badge.id}`"
            class="hero-trust-chip flex min-h-[5.25rem] items-center justify-center rounded-xl border border-white/20 bg-black/60 px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3"
          >
            <img
              v-if="badge.logoSrc"
              :src="badge.logoSrc"
              :alt="badge.logoAlt ?? badge.title"
              class="hero-trust-chip-logo h-10 w-full object-contain"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="text-center">
              <p
                class="text-[11px] font-semibold leading-tight sm:text-xs"
                :class="chipTitleClass(badge.variant)"
              >
                {{ badge.title }}
              </p>
              <p class="mt-0.5 text-[10px] leading-snug text-white/75 sm:text-[11px]">
                {{ badge.subtitle }}
              </p>
            </div>
          </div>
        </div>

        <div class="hero-trust-marquee-root motion-reduce:hidden">
          <div class="hero-trust-marquee-track">
            <template v-for="pass in 2" :key="`pass-${pass}`">
              <div
                v-for="badge in heroTrustBadges"
                :key="`${pass}-${badge.id}`"
                class="hero-trust-chip flex min-h-[5.25rem] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/60 px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3"
              >
                <img
                  v-if="badge.logoSrc"
                  :src="badge.logoSrc"
                  :alt="badge.logoAlt ?? badge.title"
                  class="hero-trust-chip-logo h-10 w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <div v-else class="text-center">
                  <p
                    class="text-[11px] font-semibold leading-tight sm:text-xs"
                    :class="chipTitleClass(badge.variant)"
                  >
                    {{ badge.title }}
                  </p>
                  <p class="mt-0.5 text-[10px] leading-snug text-white/75 sm:text-[11px]">
                    {{ badge.subtitle }}
                  </p>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
