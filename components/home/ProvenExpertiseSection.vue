<script setup lang="ts">
import type { ExpertiseAward } from '~/constants/proven-expertise'
import { provenExpertiseAwards } from '~/constants/proven-expertise'

const BADGE_LEFT =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/home-award-badge-left.svg'
const BADGE_RIGHT =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/home-award-badge-right.svg'

const rowClass =
  'group grid grid-cols-1 gap-y-2 border-b border-neutral-800 py-5 sm:text-base md:grid-cols-2 md:items-center md:gap-x-8 md:gap-y-0 md:py-6 motion-safe:transition-colors motion-safe:duration-200 hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40'

const hoveredIndex = ref<number | null>(null)
const hoverCardTop = ref('50%')
const rowsWrapRef = ref<HTMLElement | null>(null)

function sourceLine(row: ExpertiseAward) {
  return `${row.publisher} – ${row.year}`
}

function linkAttrs(href: string) {
  try {
    const host = new URL(href).hostname
    if (!host.endsWith('appinventiv.com')) {
      return { target: '_blank' as const, rel: 'noopener noreferrer' }
    }
  } catch {
    
  }
  return {}
}

function rowBind(row: ExpertiseAward) {
  if (!row.href) return {}
  return { to: row.href, ...linkAttrs(row.href) }
}

const activeHoverRow = computed(() => {
  if (hoveredIndex.value == null) return null
  return provenExpertiseAwards[hoveredIndex.value] ?? null
})

function setHoveredRow(i: number, ev: Event) {
  hoveredIndex.value = i

  const wrap = rowsWrapRef.value
  const target = ev.currentTarget as HTMLElement | null
  if (!wrap || !target) {
    hoverCardTop.value = '50%'
    return
  }

  const wrapRect = wrap.getBoundingClientRect()
  const targetRect = target.getBoundingClientRect()
  const centerY = targetRect.top - wrapRect.top + targetRect.height / 2
  hoverCardTop.value = `${Math.round(centerY)}px`
}
</script>

<template>
  <section
    class="proven-expertise bg-black text-neutral-300"
    aria-labelledby="proven-expertise-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
      <div class="mb-12 flex flex-col items-center text-center md:mb-16">
        <div class="flex items-center justify-center gap-3 sm:gap-5 md:gap-8">
          <img
            :src="BADGE_LEFT"
            alt=""
            class="h-[4.5rem] w-auto shrink-0 sm:h-[5.25rem]"
            width="80"
            height="120"
            loading="lazy"
            decoding="async"
          />
          <UiDropRevealTitle
            id="proven-expertise-heading"
            :lines="['Proven Expertise.', 'Globally Accredited.']"
            heading-class="max-w-[20ch] text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl lg:text-[2rem]"
          />
          <img
            :src="BADGE_RIGHT"
            alt=""
            class="h-[4.5rem] w-auto shrink-0 sm:h-[5.25rem]"
            width="80"
            height="120"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div ref="rowsWrapRef" class="relative border-t border-neutral-800">
        <component
          :is="row.href ? 'NuxtLink' : 'div'"
          v-for="(row, i) in provenExpertiseAwards"
          :key="i"
          v-bind="rowBind(row)"
          :class="rowClass"
          @mouseenter="setHoveredRow(i, $event)"
          @mouseleave="hoveredIndex = null"
          @focusin="setHoveredRow(i, $event)"
          @focusout="hoveredIndex = null"
        >
          <div
            class="flex min-w-0 items-center gap-0 motion-safe:transition-[gap] motion-safe:duration-200 ease-out group-hover:gap-2.5 group-focus-visible:gap-2.5"
          >
            <span
              class="inline-flex h-5 w-0 shrink-0 items-center justify-start overflow-hidden opacity-0 motion-safe:transition-all motion-safe:duration-200 ease-out group-hover:w-5 group-hover:opacity-100 group-focus-visible:w-5 group-focus-visible:opacity-100"
              aria-hidden="true"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                class="h-4 w-4 shrink-0 text-[#c9a227]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M5 3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2h2a1 1 0 0 1 1 1v1a3 3 0 0 1-3 3h-.47l-.9 4.48A2 2 0 0 1 9.68 17H8.32a2 2 0 0 1-1.95-1.52L5.47 10H5a3 3 0 0 1-3-3V6a1 1 0 0 1 1-1h2V3Zm2 2h6V3H7v2ZM4 7v1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7H4Zm3.68 3 .78 3.9a.5.5 0 0 0 .49.4h2.1a.5.5 0 0 0 .49-.4L12.32 10H7.68Z"
                />
              </svg>
            </span>
            <span
              class="text-base font-medium text-white group-hover:font-semibold group-focus-visible:font-semibold"
            >
              {{ sourceLine(row) }}
            </span>
          </div>
          <div
            class="min-w-0 text-left text-sm font-normal leading-snug text-neutral-400 motion-safe:transition-colors motion-safe:duration-200 md:text-[0.9375rem] group-hover:text-white group-focus-visible:text-white"
          >
            {{ row.award }}
          </div>
        </component>

        <div
          class="pointer-events-none absolute right-2 hidden -translate-y-1/2 px-2 md:block lg:right-4 xl:right-6"
          :style="{ top: hoverCardTop }"
        >
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            leave-active-class="transition-all duration-200 ease-in"
            enter-from-class="translate-y-2 -rotate-[6deg] opacity-0"
            leave-to-class="translate-y-2 -rotate-[6deg] opacity-0"
          >
            <div
              v-if="activeHoverRow"
              class="w-[10rem] -rotate-[6deg] rounded-lg border border-[#e8dec3] bg-[#f8f2df] p-3 text-[#222] shadow-[0_18px_45px_-22px_rgba(0,0,0,0.8)] lg:w-[11rem] lg:p-3.5"
            >
              <div class="mb-2 flex items-center justify-between gap-2">
                <span class="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#8a7340]">
                  Recognition
                </span>
                <span class="text-[0.64rem] font-bold text-[#8a7340]">
                  {{ activeHoverRow.year }}
                </span>
              </div>
              <p class="line-clamp-2 text-sm font-bold leading-snug text-[#1f1f1f]">
                {{ activeHoverRow.publisher }}
              </p>
              <p class="mt-2 line-clamp-2 text-[0.72rem] font-medium leading-snug text-[#393939]">
                {{ activeHoverRow.award }}
              </p>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>
