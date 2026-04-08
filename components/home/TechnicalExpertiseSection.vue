<script setup lang="ts">
import type { TechnicalExpertiseItem } from '~/constants/technical-expertise'
import { technicalExpertiseItems } from '~/constants/technical-expertise'

function linkAttrs(href: string) {
  try {
    const host = new URL(href).hostname
    if (!host.endsWith('appinventiv.com')) {
      return { target: '_blank' as const, rel: 'noopener noreferrer' }
    }
  } catch {
    /* relative URL */
  }
  return {}
}

function cardBind(item: TechnicalExpertiseItem) {
  if (!item.href) return {}
  return { to: item.href, ...linkAttrs(item.href) }
}

const cardClass = (item: TechnicalExpertiseItem) =>
  [
    'group flex h-full flex-col rounded-2xl border border-transparent bg-transparent p-6 motion-safe:transition-[border-color,background-color] motion-safe:duration-300 motion-safe:ease-out motion-reduce:transition-none md:p-7 lg:p-8',
    'hover:border-neutral-500/50 hover:bg-white/[0.03] focus-visible:border-neutral-500/50 focus-visible:bg-white/[0.03]',
    item.href
      ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7fff]/50'
      : '',
  ].join(' ')
</script>

<template>
  <section
    class="technical-expertise bg-black text-neutral-300"
    aria-labelledby="technical-expertise-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 pb-10 pt-16 sm:px-6 md:pb-14 md:pt-20 lg:px-8 lg:pb-16 lg:pt-24">
      <UiDropRevealTitle
        id="technical-expertise-heading"
        :lines="['Deep Technical Expertise, Supporting Modern', 'Systems']"
        heading-class="mx-auto mb-12 max-w-4xl text-center text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:mb-16 md:text-4xl lg:text-[2.5rem] lg:leading-snug"
      />

      <div
        class="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:items-start"
      >
        <component
          :is="item.href ? 'NuxtLink' : 'article'"
          v-for="(item, i) in technicalExpertiseItems"
          :key="i"
          v-bind="cardBind(item)"
          :class="cardClass(item)"
        >
          <HomeTechnicalExpertiseIcon :name="item.icon" class="mb-5" />
          <h3
            class="relative mb-3 w-fit pb-2 text-lg font-bold leading-snug text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 md:text-xl"
          >
            {{ item.title }}
            <span
              aria-hidden="true"
              class="pointer-events-none absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-reduce:duration-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </h3>
          <p
            class="text-sm leading-relaxed text-neutral-400 motion-safe:transition-[color,transform] motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1 group-hover:text-neutral-200 group-focus-visible:translate-x-1 group-focus-visible:text-neutral-200 md:text-[0.9375rem] md:leading-relaxed"
          >
            {{ item.description }}
          </p>
        </component>
      </div>
    </div>
  </section>
</template>
