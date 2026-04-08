<script setup lang="ts">
type Sector = {
  title: string
  image: string
  imageAlt: string
  description: string
}

const sectors: Sector[] = [
  {
    title: 'Healthcare',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Healthcare professionals reviewing patient data',
    description:
      'We build HIPAA-ready healthcare platforms with secure patient journeys, intelligent triage, and interoperable systems that improve outcomes while reducing operational overhead.',
  },
  {
    title: 'Finance',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Finance dashboard with analytics charts',
    description:
      'Our fintech solutions modernize lending, payments, and fraud controls with real-time analytics and resilient cloud architecture designed for high-volume transactions.',
  },
  {
    title: 'Banking',
    image:
      'https://images.unsplash.com/photo-1556742031-c6961e8560b0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Banking app being used on a mobile phone',
    description:
      'We engineer secure digital banking ecosystems that modernize core infrastructure with AI-driven credit risk modeling and hyper-personalized financial experiences.',
  },
  {
    title: 'Restaurant',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Restaurant manager using a digital operations dashboard',
    description:
      'We create dynamic restaurant apps and software that boost operational efficiency with AI-driven route optimization, workforce planning, and predictive maintenance.',
  },
  {
    title: 'eCommerce',
    image:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Mobile eCommerce shopping experience',
    description:
      'Our custom eCommerce solutions optimize online stores with AI-generated product content, personalized journeys, and conversion-led experiences across every channel.',
  },
  {
    title: 'EV',
    image:
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Electric vehicle charging infrastructure',
    description:
      'From charging networks to connected fleet intelligence, we deliver EV platforms that improve uptime, telemetry quality, and user trust for mobility brands.',
  },
  {
    title: 'SaaS',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Cloud software architecture visualization',
    description:
      'We accelerate SaaS products with scalable multi-tenant architecture, AI copilots, and product analytics frameworks that support predictable growth.',
  },
  {
    title: 'Travel',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Travel booking and itinerary planning interface',
    description:
      'We power travel ecosystems with dynamic pricing engines, seamless booking journeys, and real-time support workflows that increase customer lifetime value.',
  },
  {
    title: 'Logistics',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Logistics warehouse and supply chain operations',
    description:
      'Our logistics platforms unify dispatch, route planning, and warehouse intelligence to reduce delays, improve tracking, and optimize fulfillment costs.',
  },
  {
    title: 'Education',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Digital learning environment in education',
    description:
      'We build modern edtech products with adaptive learning paths, interactive assessments, and analytics dashboards that improve learner outcomes at scale.',
  },
  {
    title: 'Real Estate',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Modern real estate property and digital sales tools',
    description:
      'From smart property discovery to CRM automation, we create real estate platforms that speed up sales cycles and improve buyer engagement.',
  },
  {
    title: 'Insurance',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Insurance planning and claims documentation',
    description:
      'We help insurers digitize policy servicing and claims with automation, fraud intelligence, and customer-centric self-service experiences.',
  },
  {
    title: 'Telecom',
    image:
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Telecom infrastructure and connectivity systems',
    description:
      'Our telecom solutions streamline subscriber journeys, network operations, and service monetization with AI-assisted support and predictive insights.',
  },
  {
    title: 'Media',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Media production and digital content workspace',
    description:
      'We build media platforms for creation, distribution, and audience analytics so teams can launch content faster and optimize engagement in real time.',
  },
  {
    title: 'Gaming',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Gaming setup with immersive digital experience',
    description:
      'Our gaming engineering enables real-time multiplayer experiences, monetization systems, and live-ops tooling that keeps players engaged longer.',
  },
]

const activeSectorIndex = ref(0)
const sectorRefs = ref<(HTMLElement | null)[]>([])
let rafId: number | null = null

const activeSector = computed(() => sectors[activeSectorIndex.value] ?? sectors[0])

function setSectorRef(el: Element | null, index: number) {
  sectorRefs.value[index] = el as HTMLElement | null
}

function updateActiveSectorByViewportCenter() {
  const viewportCenter = window.innerHeight / 2
  let closestIndex = activeSectorIndex.value
  let closestDistance = Number.POSITIVE_INFINITY

  for (const [index, el] of sectorRefs.value.entries()) {
    if (!el) continue
    const rect = el.getBoundingClientRect()
    const itemCenter = rect.top + rect.height / 2
    const distance = Math.abs(itemCenter - viewportCenter)
    if (distance < closestDistance) {
      closestDistance = distance
      closestIndex = index
    }
  }

  if (closestIndex !== activeSectorIndex.value) {
    activeSectorIndex.value = closestIndex
  }
}

function onScrollOrResize() {
  if (rafId != null) return
  rafId = window.requestAnimationFrame(() => {
    updateActiveSectorByViewportCenter()
    rafId = null
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize)
  updateActiveSectorByViewportCenter()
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
  <section class="bg-black py-14 text-white lg:py-16" aria-labelledby="major-sectors-heading">
    <div class="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-10">
      <div class="mb-8 flex flex-wrap items-start justify-between gap-4 lg:mb-10">
        <UiDropRevealTitle
          id="major-sectors-heading"
          :lines="['Solving Complex Challenges', 'Across Every Major Sector']"
          heading-class="max-w-[22ch] text-[1.7rem] font-bold leading-[1.24] tracking-tight sm:text-3xl sm:leading-[1.22] lg:text-[2.2rem] lg:leading-[1.2]"
        />

        <NuxtLink
          to="#contact"
          class="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 sm:px-6 sm:text-[13px]"
        >
          <span class="relative inline-block overflow-hidden align-middle">
            <span
              class="inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
            >
              Check All Industries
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
              Check All Industries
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

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
        <div
          class="overflow-hidden rounded-2xl border border-white/10 lg:sticky lg:top-[calc(var(--site-sticky-header-h)+20vh)] lg:col-span-4"
        >
          <img
            :src="activeSector.image"
            :alt="activeSector.imageAlt"
            class="h-56 w-full object-cover sm:h-64 lg:h-[18.5rem]"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="lg:col-span-3 lg:justify-self-center">
          <ul
            class="space-y-6 text-3xl font-semibold leading-none tracking-tight sm:space-y-7 sm:text-4xl lg:min-w-[13rem] lg:space-y-8 lg:text-[2.05rem]"
          >
            <li
              v-for="(sector, i) in sectors"
              :key="sector.title"
              :ref="(el) => setSectorRef(el, i)"
              class="transition-colors duration-200"
              :class="i === activeSectorIndex ? 'text-sky-400' : 'text-white/24'"
            >
              {{ sector.title }}
            </li>
          </ul>
        </div>

        <div class="lg:sticky lg:top-[calc(var(--site-sticky-header-h)+20vh)] lg:col-span-5">
          <p class="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            {{ activeSector.description }}
          </p>

          <NuxtLink
            to="#contact"
            class="group mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <span class="relative inline-block overflow-hidden align-middle">
              <span
                class="inline-flex items-center justify-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
              >
                Know More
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
                Know More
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
      </div>
    </div>
  </section>
</template>
