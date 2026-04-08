<script setup lang="ts">
type ServiceIcon = 'consulting' | 'engineering' | 'ai' | 'cloud'

const services = [
  {
    icon: 'consulting' as ServiceIcon,
    title: 'Strategic Technology Consulting',
    description:
      'We align technology with business goals through assessments, roadmaps, and execution plans that reduce risk and accelerate outcomes.',
    buttonText: 'View Consulting Services',
  },
  {
    icon: 'engineering' as ServiceIcon,
    title: 'Digital Product Development & Engineering',
    description:
      'End-to-end product engineering—from discovery and UX to scalable builds, QA, and continuous delivery across web and mobile.',
    buttonText: 'View Development Services',
  },
  {
    icon: 'ai' as ServiceIcon,
    title: 'AI, Data and Analytics Solutions',
    description:
      'Modern data platforms, ML workflows, and analytics that turn fragmented data into reliable insights and automations.',
    buttonText: 'View AI & Analytics Services',
  },
  {
    icon: 'cloud' as ServiceIcon,
    title: 'Cloud Operations and Cybersecurity',
    description:
      'Secure cloud foundations, DevOps, observability, and compliance-aware operations so your systems stay resilient.',
    buttonText: 'View Cloud Services',
  },
]

const sceneRef = ref<HTMLElement | null>(null)
const progress = ref(0)
const isDesktop = ref(false)
let rafId: number | null = null

const sceneHeightClass = computed(() => (isDesktop.value ? 'lg:h-[350vh]' : 'h-auto'))

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function easeOutCubic(t: number) {
  const x = clamp(t)
  return 1 - (1 - x) ** 3
}

function getCardLocalProgress(index: number) {
  if (!isDesktop.value) return 1
  if (index === 0) return 1

  const start = 0.08 + (index - 1) * 0.2
  const end = start + 0.22
  return clamp((progress.value - start) / (end - start))
}

function cardStyle(index: number) {
  if (!isDesktop.value) return {}
  if (index === 0) return {}

  const eased = easeOutCubic(getCardLocalProgress(index))
  const startOffsetByIndex = [0, 230, 320, 410]
  const translateY = (1 - eased) * (startOffsetByIndex[index] ?? 0)
  const opacity = 0.25 + eased * 0.75

  return {
    transform: `translate3d(0, ${translateY}px, 0)`,
    opacity: String(opacity),
    willChange: 'transform, opacity',
  }
}

function updateLayoutMode() {
  isDesktop.value = window.innerWidth >= 1024
}

function updateProgress() {
  const el = sceneRef.value
  if (!el || !isDesktop.value) {
    progress.value = 1
    return
  }

  const rect = el.getBoundingClientRect()
  const totalScrollable = el.offsetHeight - window.innerHeight
  if (totalScrollable <= 0) {
    progress.value = 1
    return
  }

  progress.value = clamp(-rect.top / totalScrollable)
}

function onScrollOrResize() {
  if (rafId != null) return
  rafId = window.requestAnimationFrame(() => {
    updateLayoutMode()
    updateProgress()
    rafId = null
  })
}

onMounted(() => {
  updateLayoutMode()
  updateProgress()
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
  if (rafId != null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
})
</script>

<template>
  <section class="border-t border-neutral-200 bg-[#f9f9f9] px-4 pb-10 sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
    <div ref="sceneRef" class="relative" :class="sceneHeightClass">
      <div
        class="static pb-20 lg:sticky lg:top-[var(--site-sticky-header-h)] lg:flex lg:h-[calc(100vh-var(--site-sticky-header-h))] lg:items-start lg:overflow-hidden lg:pt-2 lg:pb-0"
      >
        <div class="mx-auto w-full max-w-[var(--container-max)]">
          <div class="grid grid-cols-1 lg:grid-cols-4">
            <div
              v-for="(item, i) in services"
              :key="item.title"
              class="motion-reduce:!transform-none motion-reduce:!opacity-100"
              :style="cardStyle(i)"
            >
              <HomeServiceColumn
                :icon="item.icon"
                :title="item.title"
                :description="item.description"
                :button-text="item.buttonText"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mx-auto mt-4 flex w-full max-w-[var(--container-max)] justify-center lg:mt-6">
      <NuxtLink
        to="#contact"
        class="group inline-flex items-center justify-center rounded-full border border-[#2b7fff]/55 px-7 py-3 text-sm font-semibold text-[#2b7fff] transition-colors hover:border-[#2b7fff] hover:bg-[#2b7fff]/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7fff]/45"
      >
        <span class="relative inline-block overflow-hidden align-middle">
          <span
            class="inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
          >
            View All Services
            <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
            View All Services
            <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none">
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
  </section>
</template>
