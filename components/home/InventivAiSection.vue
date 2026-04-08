<script setup lang="ts">
import {
  inventivAiDiscoverHref,
  inventivAiFeatures,
  inventivAiVideoSrc,
} from '~/constants/inventiv-ai-section'

const videoRef = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  const el = videoRef.value
  if (!el) return
  el.muted = true
  const run = () => {
    el.play().catch(() => {})
  }
  run()
  el.addEventListener('loadeddata', run, { once: true })
})

function discoverLinkAttrs() {
  try {
    const host = new URL(inventivAiDiscoverHref).hostname
    if (!host.endsWith('appinventiv.com')) {
      return { target: '_blank' as const, rel: 'noopener noreferrer' }
    }
  } catch {
    /* ignore */
  }
  return {}
}
</script>

<template>
  <section
    class="inventiv-ai-section shrink-0 bg-black text-white"
    aria-labelledby="inventiv-ai-heading"
  >
    <div
      class="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:px-0 lg:py-20 xl:gap-16 xl:py-24"
    >
     
      <div
        class="relative min-h-[280px] w-full overflow-hidden bg-neutral-950 sm:min-h-[340px] lg:min-h-[28rem] xl:min-h-[32rem]"
      >
        <video
          ref="videoRef"
          class="absolute inset-0 z-0 h-full w-full object-cover"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
        >
          <source :src="inventivAiVideoSrc" type="video/mp4" />
        </video>
        <div
          class="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/40 via-transparent to-black/25"
          aria-hidden="true"
        />

        <div class="absolute left-5 top-5 z-10 sm:left-6 sm:top-6">
          <p class="flex items-baseline gap-0 text-xl font-semibold tracking-tight sm:text-2xl">
            <span class="text-white">Inventiv</span>
            <span class="relative inline-flex items-start text-sky-400">
              <span class="absolute -top-1.5 left-[0.35em] text-[0.45em] leading-none text-sky-300" aria-hidden="true">✦</span>
              <span>Ai</span>
            </span>
          </p>
        </div>
      </div>

      
      <div class="flex flex-col justify-center lg:pr-8 xl:pr-10">
        <UiDropRevealTitle
          id="inventiv-ai-heading"
          :lines="['Building AI Ecosystem', 'That Align With Your Organization']"
          heading-class="max-w-xl"
          :line-classes="[
            'block text-lg font-medium text-white/95 sm:text-xl',
            'mt-1 block text-2xl font-bold leading-tight tracking-tight sm:mt-2 sm:text-3xl lg:text-4xl',
          ]"
        />

        <p class="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:mt-6 sm:text-base sm:leading-relaxed">
          <strong class="font-bold text-white">InventivAI</strong>
          is our dedicated center of excellence, to help enterprises navigate the AI revolution. From custom LLMs to
          automated workflows, we move your business beyond the hype into practical, revenue-generating AI
          implementation.
        </p>

        <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3 lg:mt-10 lg:gap-4">
          <div
            v-for="feature in inventivAiFeatures"
            :key="feature.id"
            class="flex flex-col rounded-xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm sm:p-4 lg:p-5"
          >
         
            <div v-if="feature.icon === 'genai'" class="mb-3 text-white" aria-hidden="true">
              <svg class="h-9 w-9" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <path d="M9 7h14v18H9V7z" stroke-linejoin="round" />
                <path stroke="#38bdf8" stroke-linecap="round" d="M12 12h8M12 16h6M12 20h5" />
                <path stroke="#38bdf8" stroke-linecap="round" d="M23 5l3 3M26 5v4M22 9h4" />
              </svg>
            </div>
            <div v-else-if="feature.icon === 'vision'" class="mb-3 text-white" aria-hidden="true">
              <svg class="h-9 w-9" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <ellipse cx="16" cy="16" rx="10" ry="6" />
                <circle cx="16" cy="16" r="3" stroke="#38bdf8" />
              </svg>
            </div>
            <div v-else class="mb-3 text-white" aria-hidden="true">
              <svg class="h-9 w-9" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25">
                <ellipse cx="16" cy="13" rx="7" ry="4.5" />
                <path d="M9 13v5c0 1.8 3 3.5 7 3.5s7-1.7 7-3.5v-5" />
                <circle cx="23" cy="7" r="2.2" fill="#38bdf8" stroke="none" />
              </svg>
            </div>

            <h3 class="text-sm font-bold text-white sm:text-base">
              {{ feature.title }}
            </h3>
            <ul class="mt-3 space-y-2">
              <li
                v-for="(item, i) in feature.items"
                :key="`${feature.id}-${i}`"
                class="flex gap-2 text-xs leading-snug text-white/85 sm:text-[13px]"
              >
                <span class="mt-0.5 shrink-0 text-sky-400" aria-hidden="true">
                  <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2.5 8.2l3.2 3.3L7.8 9.4M8.2 8.2l3.2 3.3L13.5 9.4"
                      stroke="currentColor"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <NuxtLink
            to="#contact"
            class="group inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-center text-sm font-bold text-[#050b1a] transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span class="relative inline-block min-w-0 overflow-hidden align-middle">
              <span
                class="block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
              >
                Book Your AI Advisory Session
              </span>
              <span
                class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
                aria-hidden="true"
              >
                Book Your AI Advisory Session
              </span>
            </span>
          </NuxtLink>
          <NuxtLink
            :to="inventivAiDiscoverHref"
            v-bind="discoverLinkAttrs()"
            class="group inline-flex items-center justify-center rounded-full border border-white/80 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <span class="relative inline-block min-w-0 overflow-hidden align-middle">
              <span
                class="inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
              >
                Discover InventivAI
                <svg
                  class="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
              <span
                class="absolute left-0 top-0 inline-flex w-full items-center justify-center gap-2 -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
                aria-hidden="true"
              >
                Discover InventivAI
                <svg
                  class="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      </div>
    </div>
  </section>
</template>
