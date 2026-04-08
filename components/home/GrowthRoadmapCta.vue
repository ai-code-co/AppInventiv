<script setup lang="ts">
const bgUrl =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/home-roadmap-cta.webp'
</script>

<template>
  <section
    class="growth-roadmap-cta shrink-0 bg-black text-white"
    aria-labelledby="growth-roadmap-cta-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
    
      <div
        class="relative min-h-[22rem] overflow-hidden rounded-[1.5rem] shadow-xl shadow-black/40 sm:min-h-[24rem] sm:rounded-[1.75rem] lg:min-h-[26rem] lg:rounded-[1.85rem]"
      >
       
        <div
          class="absolute inset-0 bg-cover bg-[center_right] sm:bg-center"
          :style="{ backgroundImage: `url('${bgUrl}')` }"
          aria-hidden="true"
        />

       
        <div
          class="pointer-events-none absolute inset-y-0 left-0 w-full max-w-[42rem] bg-gradient-to-r from-[#030a1f]/94 via-[#030a1f]/72 to-transparent lg:max-w-[52%] lg:from-[#030a1f]/90 lg:via-[#030a1f]/55"
          aria-hidden="true"
        />

        <div
          class="relative z-10 grid min-h-[22rem] grid-cols-1 items-center gap-8 sm:min-h-[24rem] lg:min-h-[26rem] lg:grid-cols-2 lg:gap-0"
        >
          <div
            class="flex flex-col justify-center px-6 py-10 sm:px-8 sm:py-12 md:px-10 md:py-14 lg:px-12 lg:py-16 xl:px-16 xl:py-[4.5rem]"
          >
            <div class="max-w-xl">
              <h2
                id="growth-roadmap-cta-heading"
                class="text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl sm:leading-snug md:text-[1.65rem] md:leading-snug lg:text-[1.85rem] lg:leading-tight xl:text-[2rem]"
              >
                You’ve seen how we helped
                <strong class="font-bold">Americana</strong>, <strong class="font-bold">Sonny’s</strong>,
                and <strong class="font-bold">Adidas</strong> reclaim their market edge.
              </h2>
              <p
                class="mt-4 text-sm font-normal leading-relaxed text-white/90 sm:mt-5 sm:text-base sm:leading-relaxed lg:text-[1.05rem]"
              >
                From 90% faster reporting to
                <strong class="font-bold text-white">4x operational improvements</strong>, our
                engineering goes beyond code to deliver measurable ROI.
              </p>
              <NuxtLink
                to="#contact"
                class="group mt-8 inline-flex max-w-full items-center justify-center rounded-full bg-white px-5 py-3 text-center text-xs font-bold leading-tight text-[#050b1a] shadow-md shadow-black/15 transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-9 sm:px-7 sm:py-3.5 sm:text-[13px] md:text-sm"
              >
                <span class="relative inline-block min-w-0 overflow-hidden align-middle">
                  <span
                    class="block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
                  >
                    Consult our Experts for Growth Roadmap
                  </span>
                  <span
                    class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
                    aria-hidden="true"
                  >
                    Consult our Experts for Growth Roadmap
                  </span>
                </span>
              </NuxtLink>
            </div>
          </div>

         
          <div class="hidden min-h-[12rem] lg:block" aria-hidden="true" />
        </div>
      </div>
    </div>
  </section>
</template>
