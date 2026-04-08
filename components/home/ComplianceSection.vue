<script setup lang="ts">
import { complianceAccordionItems } from '~/constants/compliance-section'

const iconSrc =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/compliance-driven-icon.svg'

const itemCount = complianceAccordionItems.length

const sectionRef = ref<HTMLElement | null>(null)

const openIndex = ref(-1)

const sequenceStarted = ref(false)

const autoPlaying = ref(false)

const activeLoaderIndex = ref(-1)

const loaderCycleKey = ref(0)

let loaderTimeout: ReturnType<typeof setTimeout> | null = null
let observer: IntersectionObserver | null = null

function clearLoaderTimeout() {
  if (loaderTimeout !== null) {
    clearTimeout(loaderTimeout)
    loaderTimeout = null
  }
}

function onRowComplete(i: number) {
  if (!autoPlaying.value || i !== activeLoaderIndex.value) {
    return
  }
  clearLoaderTimeout()

  if (i < itemCount - 1) {
    openIndex.value = i + 1
    activeLoaderIndex.value = i + 1
    loaderCycleKey.value += 1
    scheduleLoaderFallback(i + 1)
  } else {
    autoPlaying.value = false
    activeLoaderIndex.value = itemCount
    openIndex.value = i
  }
}

function scheduleLoaderFallback(i: number) {
  clearLoaderTimeout()
  loaderTimeout = setTimeout(() => onRowComplete(i), 6_100)
}

function startComplianceSequence() {
  if (sequenceStarted.value) {
    return
  }
  sequenceStarted.value = true

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion) {
    openIndex.value = 0
    activeLoaderIndex.value = itemCount
    autoPlaying.value = false
    return
  }

  autoPlaying.value = true
  activeLoaderIndex.value = 0
  openIndex.value = 0
  loaderCycleKey.value += 1
  scheduleLoaderFallback(0)
}

function toggle(i: number) {
  autoPlaying.value = false
  clearLoaderTimeout()
  openIndex.value = openIndex.value === i ? -1 : i
}

function isOpen(i: number) {
  return openIndex.value === i
}


function isLoaderPassed(i: number) {
  return sequenceStarted.value && i < activeLoaderIndex.value
}

function onLoaderAnimationEnd(i: number, ev: Event) {
  const ae = ev as AnimationEvent
  if (!ae.animationName?.includes('compliance-row-loader')) {
    return
  }
  onRowComplete(i)
}

onMounted(() => {
  const el = sectionRef.value
  if (!el || typeof IntersectionObserver === 'undefined') {
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      const hit = entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.12)
      if (hit) {
        startComplianceSequence()
      }
    },
    { threshold: [0, 0.12, 0.25] },
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
  clearLoaderTimeout()
})
</script>

<template>
  <section
    ref="sectionRef"
    class="bg-[#2b7fff] py-14 text-white sm:py-16 lg:py-20 xl:py-24"
    aria-labelledby="compliance-section-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12 xl:px-16">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:items-start lg:gap-12 xl:gap-16">
       
        <div class="h-fit lg:sticky lg:top-[calc(var(--site-sticky-header-h)+1rem)] lg:col-span-2">
          <img
            :src="iconSrc"
            alt=""
            role="presentation"
            class="mb-6 h-[72px] w-[72px] object-contain sm:mb-8 sm:h-[88px] sm:w-[88px]"
            width="88"
            height="88"
            loading="lazy"
            decoding="async"
          />
          <UiDropRevealTitle
            id="compliance-section-heading"
            :lines="['Building With Compliance and Risk in Mind']"
            heading-class="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2rem] lg:leading-snug xl:text-4xl xl:leading-tight"
          />
          <p class="mt-5 max-w-xl text-[15px] leading-relaxed text-white sm:text-base lg:mt-6">
            At Appinventiv, we integrate
            <span class="compliance-inline-link" tabindex="0">compliance</span>
            into every layer of our engineering process, ensuring your enterprise can navigate complex
            regulations while maintaining both security and high performance.
          </p>
        </div>

       
        <div class="lg:col-span-3">
          <div class="flex flex-col">
            <div
              v-for="(item, i) in complianceAccordionItems"
              :key="item.id"
              class="flex flex-col"
              :class="i < itemCount - 1 ? 'border-b border-white/25' : ''"
            >
             
              <div
                class="relative h-[3px] w-full overflow-hidden bg-white/25"
                aria-hidden="true"
              >
                <div
                  v-if="isLoaderPassed(i)"
                  class="absolute inset-0 bg-white/50"
                />
                <div
                  v-if="autoPlaying && activeLoaderIndex === i"
                  :key="`fill-${i}-${loaderCycleKey}`"
                  class="compliance-row-loader-fill absolute inset-0 bg-white"
                  @animationend="onLoaderAnimationEnd(i, $event)"
                />
              </div>

              <button
                type="button"
                class="flex w-full items-start gap-3 py-4 text-left transition hover:bg-white/5 sm:gap-4 sm:py-5"
                :aria-expanded="isOpen(i)"
                :aria-controls="`compliance-panel-${item.id}`"
                :id="`compliance-trigger-${item.id}`"
                @click="toggle(i)"
              >
                <span class="mt-0.5 shrink-0 font-mono text-[13px] text-white/90 sm:text-sm">
                  [{{ i + 1 }}]
                </span>
                <span class="min-w-0 flex-1 text-[15px] font-bold leading-snug text-white sm:text-base">
                  {{ item.title }}
                </span>
                <span
                  class="mt-1 shrink-0 text-white transition-transform duration-200"
                  :class="isOpen(i) ? '' : 'rotate-180'"
                  aria-hidden="true"
                >
                  <svg class="h-4 w-4" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 8l4-4 4 4"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <div
                v-show="isOpen(i)"
                :id="`compliance-panel-${item.id}`"
                role="region"
                :aria-labelledby="`compliance-trigger-${item.id}`"
                class="border-t border-white/20 pb-5 pl-[2.35rem] pr-1 pt-3 sm:pl-[2.75rem] sm:pt-4"
              >
                <div class="flex flex-wrap gap-2.5 sm:gap-3">
                  <div
                    v-for="tag in item.tags"
                    :key="tag.label"
                    class="inline-flex max-w-full items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-left shadow-none"
                  >
                    <svg
                      class="h-4 w-4 shrink-0 text-[#1d4ed8]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"
                      />
                    </svg>
                    <span
                      class="text-[11px] font-semibold leading-tight text-[#1d4ed8] sm:text-xs"
                    >
                      {{ tag.label }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.compliance-inline-link {
  position: relative;
  display: inline-block;
  padding-bottom: 1px;
  text-decoration: none;
}

.compliance-inline-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.95);
  transform-origin: left center;
  transform: scaleX(1);
  transition: transform 280ms ease;
}

.compliance-inline-link:hover::after,
.compliance-inline-link:focus-visible::after {
  transform: scaleX(0);
}

@media (prefers-reduced-motion: reduce) {
  .compliance-inline-link::after {
    transition: none;
  }
}
</style>
