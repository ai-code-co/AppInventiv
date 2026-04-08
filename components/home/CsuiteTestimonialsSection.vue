<script setup lang="ts">
import {
  csuiteCarouselAutoplayMs,
  csuiteReelHref,
  csuiteReelPoster,
  csuiteTestimonials,
  csuiteTestimonialsDefaultIndex,
  csuiteTestimonialsViewAllHref,
} from '~/constants/csuite-testimonials'

const activeIndex = ref(csuiteTestimonialsDefaultIndex)

let autoplayTimer: ReturnType<typeof setInterval> | null = null
const carouselAutoplayEnabled = ref(true)
const carouselHoverPaused = ref(false)

function clearCarouselAutoplay() {
  if (autoplayTimer != null) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

function tickCarousel() {
  const n = csuiteTestimonials.length
  activeIndex.value = (activeIndex.value + 1) % n
}

function startCarouselAutoplay() {
  clearCarouselAutoplay()
  if (!carouselAutoplayEnabled.value || carouselHoverPaused.value) {
    return
  }
  autoplayTimer = setInterval(tickCarousel, csuiteCarouselAutoplayMs)
}

function goTo(i: number) {
  activeIndex.value = ((i % csuiteTestimonials.length) + csuiteTestimonials.length) % csuiteTestimonials.length
  startCarouselAutoplay()
}

const carouselPanelRef = ref<HTMLElement | null>(null)
const showCarouselFloatBtn = ref(false)

const carouselFloatPos = ref({ x: 0, y: 0 })

const carouselFloatArrowUp = ref(true)

const CAROUSEL_FLOAT_BTN = 40
const CAROUSEL_FLOAT_PAD = 12

function centerCarouselFloatBtn() {
  const el = carouselPanelRef.value
  if (!el) {
    return
  }
  const r = el.getBoundingClientRect()
  const half = CAROUSEL_FLOAT_BTN / 2
  carouselFloatPos.value = {
    x: Math.max(CAROUSEL_FLOAT_PAD, r.width / 2 - half),
    y: Math.max(CAROUSEL_FLOAT_PAD, r.height / 2 - half),
  }
  const btnCenterY = r.top + carouselFloatPos.value.y + half
  carouselFloatArrowUp.value = btnCenterY < r.top + r.height / 2
}

function onCarouselEnter() {
  carouselHoverPaused.value = true
  clearCarouselAutoplay()
  showCarouselFloatBtn.value = true
  nextTick(() => {
    centerCarouselFloatBtn()
  })
}

function onCarouselLeave() {
  carouselHoverPaused.value = false
  startCarouselAutoplay()
  showCarouselFloatBtn.value = false
}

function onCarouselPanelMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const half = CAROUSEL_FLOAT_BTN / 2
  let x = e.clientX - rect.left - half
  let y = e.clientY - rect.top - half
  x = Math.max(
    CAROUSEL_FLOAT_PAD,
    Math.min(x, rect.width - CAROUSEL_FLOAT_PAD - CAROUSEL_FLOAT_BTN),
  )
  y = Math.max(
    CAROUSEL_FLOAT_PAD,
    Math.min(y, rect.height - CAROUSEL_FLOAT_PAD - CAROUSEL_FLOAT_BTN),
  )
  carouselFloatPos.value = { x, y }
  carouselFloatArrowUp.value = e.clientY < rect.top + rect.height / 2
}

function onCarouselFloatClick() {
  if (carouselFloatArrowUp.value) {
    goTo(activeIndex.value - 1)
  } else {
    goTo(activeIndex.value + 1)
  }
}

function linkAttrsExternal(href: string) {
  try {
    const host = new URL(href).hostname
    if (!host.endsWith('appinventiv.com')) {
      return { target: '_blank' as const, rel: 'noopener noreferrer' }
    }
  } catch {
  
  }
  return {}
}


const reelPull = ref({ x: 0, y: 0 })
const reelTarget = ref({ x: 0, y: 0 })
const reelMagneticEnabled = ref(true)
let reelRafId: number | null = null


const REEL_SMOOTH = 0.12

function cancelReelRaf() {
  if (reelRafId != null) {
    cancelAnimationFrame(reelRafId)
    reelRafId = null
  }
}

function reelOffsetFromEvent(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const dx = e.clientX - cx
  const dy = e.clientY - cy
  const strength = 0.26
  const max = Math.min(28, rect.width * 0.08, rect.height * 0.08)
  return {
    x: Math.max(-max, Math.min(max, dx * strength)),
    y: Math.max(-max, Math.min(max, dy * strength)),
  }
}

function reelLerpStep() {
  reelRafId = null
  const tx = reelTarget.value.x
  const ty = reelTarget.value.y
  const x = reelPull.value.x + (tx - reelPull.value.x) * REEL_SMOOTH
  const y = reelPull.value.y + (ty - reelPull.value.y) * REEL_SMOOTH
  reelPull.value = { x, y }

  const dist = Math.hypot(tx - x, ty - y)
  if (dist > 0.02) {
    reelRafId = requestAnimationFrame(reelLerpStep)
  } else {
    reelPull.value = { x: tx, y: ty }
  }
}

function queueReelLerp() {
  if (reelRafId == null) {
    reelRafId = requestAnimationFrame(reelLerpStep)
  }
}

onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  const sync = () => {
    reelMagneticEnabled.value = !mq.matches
    if (!reelMagneticEnabled.value) {
      cancelReelRaf()
      reelTarget.value = { x: 0, y: 0 }
      reelPull.value = { x: 0, y: 0 }
    }
    carouselAutoplayEnabled.value = !mq.matches
    if (!carouselAutoplayEnabled.value) {
      clearCarouselAutoplay()
    } else {
      startCarouselAutoplay()
    }
  }
  sync()
  mq.addEventListener('change', sync)
})

onUnmounted(() => {
  cancelReelRaf()
  clearCarouselAutoplay()
  carouselResizeObserver?.disconnect()
  carouselResizeObserver = null
})

function onReelCardMove(e: MouseEvent) {
  if (!reelMagneticEnabled.value) {
    reelPull.value = reelOffsetFromEvent(e)
    return
  }
  reelTarget.value = reelOffsetFromEvent(e)
  queueReelLerp()
}

function onReelCardLeave() {
  if (!reelMagneticEnabled.value) {
    reelPull.value = { x: 0, y: 0 }
    return
  }
  reelTarget.value = { x: 0, y: 0 }
  queueReelLerp()
}

const reelBtnStyle = computed(() => ({
  transform: `translate3d(${reelPull.value.x}px, ${reelPull.value.y}px, 0)`,
}))

const slideCount = computed(() => csuiteTestimonials.length)

/** Measured viewport height (px) so one slide = one viewport; avoids %-based flex/translate bugs. */
const carouselViewportRef = ref<HTMLElement | null>(null)
const carouselViewportH = ref(0)

function updateCarouselViewportHeight() {
  const el = carouselViewportRef.value
  carouselViewportH.value = el ? Math.round(el.getBoundingClientRect().height) : 0
}

let carouselResizeObserver: ResizeObserver | null = null

watch(
  () => carouselViewportRef.value,
  (el) => {
    carouselResizeObserver?.disconnect()
    carouselResizeObserver = null
    if (!el || typeof ResizeObserver === 'undefined') {
      carouselViewportH.value = 0
      return
    }
    updateCarouselViewportHeight()
    carouselResizeObserver = new ResizeObserver(() => {
      updateCarouselViewportHeight()
    })
    carouselResizeObserver.observe(el)
  },
  { flush: 'post', immediate: true },
)

const carouselTrackStyle = computed(() => {
  const h = carouselViewportH.value
  const n = slideCount.value
  if (h <= 0 || n === 0) {
    return {}
  }
  return {
    height: `${h * n}px`,
    transform: `translate3d(0, -${activeIndex.value * h}px, 0)`,
  }
})

const carouselSlideStyle = computed(() => {
  const h = carouselViewportH.value
  if (h <= 0) {
    return {}
  }
  return {
    height: `${h}px`,
    flexShrink: 0,
  }
})
</script>

<template>
  <section
    class="csuite-testimonials bg-black text-white"
    aria-labelledby="csuite-testimonials-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28">
      
      <div
        class="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-center sm:justify-between md:mb-14"
      >
        <UiDropRevealTitle
          id="csuite-testimonials-heading"
          :lines="['Words From Our C-Suite Partners']"
          heading-class="max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-[1.75rem] lg:text-4xl"
        />
        <NuxtLink
          :to="csuiteTestimonialsViewAllHref"
          v-bind="linkAttrsExternal(csuiteTestimonialsViewAllHref)"
          class="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/80 bg-transparent px-4 py-2.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          View All Client Testimonials
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 13L13 3M13 3H5M13 3v8"
              stroke="currentColor"
              stroke-width="1.3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </NuxtLink>
      </div>

      
      <div class="csuite-pair w-full max-w-full">
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-8">
        
        <div
          class="relative aspect-square w-full cursor-pointer overflow-hidden rounded-[1.5rem] bg-neutral-900 sm:rounded-[1.75rem] lg:min-h-0 lg:self-start"
          @mousemove="onReelCardMove"
          @mouseleave="onReelCardLeave"
        >
          <img
            :src="csuiteReelPoster"
            alt=""
            class="absolute inset-0 h-full w-full object-cover"
            width="960"
            height="1200"
            loading="lazy"
            decoding="async"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          <div class="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
            <NuxtLink
              :to="csuiteReelHref"
              v-bind="linkAttrsExternal(csuiteReelHref)"
              :style="reelMagneticEnabled ? reelBtnStyle : undefined"
              class="pointer-events-auto inline-flex items-center gap-3 rounded-full bg-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black transition-colors duration-300 ease-out will-change-transform hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/35 sm:gap-3.5 sm:px-10 sm:py-3.5 sm:text-xs sm:tracking-[0.22em]"
            >
              <svg
                class="h-6 w-6 shrink-0 text-black sm:h-7 sm:w-7"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9.25" stroke="currentColor" stroke-width="1.25" />
                <path
                  fill="currentColor"
                  d="M10.35 8.4v7.2L16.1 12 10.35 8.4z"
                />
              </svg>
              Watch reel
            </NuxtLink>
          </div>
        </div>

        
        <div
          ref="carouselPanelRef"
          class="relative flex min-h-[240px] flex-col overflow-hidden rounded-[1.5rem] sm:min-h-[270px] sm:rounded-[1.75rem] lg:h-[calc((100cqw_-_2rem)*4/11)] lg:min-h-0 lg:w-full lg:self-start"
          @mouseenter="onCarouselEnter"
          @mouseleave="onCarouselLeave"
          @mousemove="onCarouselPanelMove"
        >
          
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#f5ebe3] from-[8%] via-[#ffd8c8] via-[45%] to-[#f59e6b] to-[95%]"
            aria-hidden="true"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_95%_75%_at_0%_100%,rgba(255,252,248,0.92)_0%,transparent_52%)]"
            aria-hidden="true"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_100%_0%,rgba(251,146,60,0.28)_0%,transparent_55%)]"
            aria-hidden="true"
          />

         
          <button
            v-show="showCarouselFloatBtn"
            type="button"
            class="pointer-events-auto absolute z-20 flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.07] bg-white/90 text-neutral-900 shadow-[0_2px_14px_-3px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.05] transition-[opacity,transform] duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]/50 motion-reduce:transition-none"
            :style="{
              left: `${carouselFloatPos.x}px`,
              top: `${carouselFloatPos.y}px`,
            }"
            :aria-label="carouselFloatArrowUp ? 'Previous testimonial' : 'Next testimonial'"
            @click.stop="onCarouselFloatClick"
          >
            <svg
              v-if="carouselFloatArrowUp"
              class="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 15 6-6 6 6" />
            </svg>
            <svg
              v-else
              class="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

      
          <div
            class="absolute right-2.5 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-1 sm:right-3.5 md:right-4"
            role="tablist"
            aria-label="Testimonial slides"
          >
            <button
              v-for="(item, i) in csuiteTestimonials"
              :key="item.id"
              type="button"
              role="tab"
              :aria-selected="activeIndex === i"
              class="flex min-h-[44px] w-10 items-center justify-center py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/90"
              :aria-label="`Show testimonial ${i + 1} of ${slideCount}`"
              @click="goTo(i)"
            >
              <span
                class="block h-1 w-3 rounded-full transition-all duration-300 ease-out motion-reduce:transition-none"
                :class="
                  activeIndex === i
                    ? 'bg-white'
                    : 'bg-white/50 group-hover:bg-white/[0.65]'
                "
              />
            </button>
          </div>

          <div
            class="relative flex min-h-0 flex-1 flex-col p-6 pr-12 sm:p-8 sm:pr-14 md:p-10 md:pr-18 lg:pr-20"
          >
            <div
              ref="carouselViewportRef"
              class="csuite-carousel-viewport relative min-h-[220px] w-full flex-1 overflow-hidden sm:min-h-[260px] lg:min-h-0"
              role="region"
              aria-roledescription="carousel"
              :aria-label="`Client testimonials, slide ${activeIndex + 1} of ${slideCount}`"
            >
              <div
                class="csuite-carousel-track flex w-full flex-col transition-transform duration-[520ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] will-change-transform motion-reduce:transition-none"
                :style="carouselTrackStyle"
              >
                <article
                  v-for="(item, i) in csuiteTestimonials"
                  :key="item.id"
                  class="csuite-carousel-slide box-border flex w-full flex-col overflow-hidden px-0"
                  :style="carouselSlideStyle"
                  :aria-hidden="i !== activeIndex"
                >
                  <div
                    class="csuite-quote-card mx-auto flex h-full min-h-0 w-full max-w-[30rem] flex-col overflow-hidden rounded-[1.75rem] border border-neutral-200/70 bg-white p-8 sm:max-w-[32rem] sm:rounded-[2rem] sm:p-10 md:p-12"
                  >
                    <svg
                      class="mb-6 h-8 w-10 shrink-0 text-[#2563eb] sm:mb-8 sm:h-9 sm:w-11"
                      viewBox="0 0 40 32"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 32V18.5C0 6.2 6.8 0 20.4 0v6.4c-5.2 0-8.4 1-9.6 3.1-1.2 2-1.8 5.6-1.8 10.8H20V32H0zm19.6 0V18.5c0-12.3 6.8-18.5 20.4-18.5v6.4c-5.2 0-8.4 1-9.6 3.1-1.2 2-1.8 5.6-1.8 10.8H40V32H19.6z"
                      />
                    </svg>

                    <p
                      class="line-clamp-[12] min-h-0 flex-1 text-left text-[15px] font-normal leading-[1.6] tracking-[-0.01em] text-neutral-950 antialiased sm:line-clamp-[14] sm:text-base md:text-[17px] md:leading-[1.55] md:tracking-normal"
                    >
                      {{ item.quote }}
                    </p>
                    <div class="mt-8 flex shrink-0 items-start gap-4 sm:mt-10">
                      <img
                        :src="item.avatarSrc"
                        :alt="item.name"
                        class="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-neutral-200/90"
                        width="56"
                        height="56"
                        loading="lazy"
                        decoding="async"
                      />
                      <div class="min-w-0 pt-0.5 text-left">
                        <p class="text-lg font-bold leading-snug tracking-tight text-neutral-950 sm:text-xl">
                          {{ item.name }}
                        </p>
                        <p class="mt-1.5 text-sm font-normal leading-relaxed text-neutral-500 md:text-[0.9375rem]">
                          {{ item.role }}
                        </p>
                        <p
                          v-if="item.roleSub"
                          class="mt-1 text-sm font-normal leading-relaxed text-neutral-500 md:text-[0.9375rem]"
                        >
                          {{ item.roleSub }}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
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

.csuite-pair {
  container-type: inline-size;
  container-name: csuite;
}


.csuite-carousel-viewport {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  min-height: 0;
}

.csuite-carousel-slide {
  box-sizing: border-box;
}

.csuite-quote-card {
  box-shadow:
    0 10px 44px -14px rgba(15, 23, 42, 0.14),
    0 4px 16px -8px rgba(15, 23, 42, 0.08);
}

</style>
