<script setup lang="ts">
import { statsShowcaseCards } from '~/constants/stats-showcase-cards'
</script>

<template>
  <section
    class="stats-showcase-marquee-section min-h-[28rem] shrink-0 bg-black py-12 sm:min-h-[30rem] sm:py-14 lg:min-h-[32rem] lg:py-16"
    aria-label="Company highlights"
  >
    <div class="stats-showcase-marquee-root motion-reduce:overflow-x-auto motion-reduce:pb-2">
      <div class="stats-showcase-marquee-track motion-reduce:cursor-default">
        <template v-for="pass in 2" :key="`pass-${pass}`">
          <article
            v-for="card in statsShowcaseCards"
            :key="`${pass}-${card.id}`"
            class="flex w-[280px] max-w-[85vw] flex-col overflow-hidden rounded-[1.25rem] border border-white/12 bg-zinc-900/90 shadow-lg shadow-black/30 sm:w-[300px] sm:max-w-none sm:rounded-[1.35rem] lg:w-[320px]"
          >
            <div class="flex flex-col gap-3 px-7 pb-5 pt-8 sm:px-8 sm:pb-6 sm:pt-9">
              <p class="leading-tight">
                <span class="text-3xl font-bold tracking-tight text-white sm:text-[2rem]">
                  {{ card.stat }}
                </span>
                <span
                  class="ml-2 inline-block max-w-[9rem] align-middle text-[10px] font-bold uppercase leading-snug tracking-[0.14em] text-white/90 sm:ml-2.5 sm:max-w-none sm:text-[11px]"
                >
                  {{ card.label }}
                </span>
              </p>
              <p class="text-[13px] leading-relaxed text-neutral-400 sm:text-sm">
                {{ card.description }}
              </p>
            </div>
            <div
              class="relative mt-auto aspect-[5/4] min-h-[12.5rem] w-full shrink-0 overflow-hidden sm:min-h-[14rem]"
            >
              <img
                :src="card.imageSrc"
                :alt="`${card.stat} ${card.label}`"
                class="h-full w-full object-cover object-center"
                width="640"
                height="512"
                loading="eager"
                decoding="async"
              />
            </div>
          </article>
        </template>
      </div>
    </div>
  </section>
</template>
