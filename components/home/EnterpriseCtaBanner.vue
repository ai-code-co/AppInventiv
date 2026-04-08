<script setup lang="ts">
const ctaImage =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/home-cta-right-img.webp'

const bodyCopy =
  "Connect with Appinventiv's consulting and engineering teams to build systems that can last, scale responsibly, and stand up to real-world complexity."
</script>

<template>
  <section
    class="relative z-20 bg-black pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-14 xl:pb-20"
    aria-labelledby="enterprise-cta-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-10">
      <div
        class="overflow-hidden rounded-[22px] bg-enterprise-cta shadow-xl shadow-black/30 sm:rounded-[26px] lg:rounded-[28px]"
      >
        <div
          class="grid grid-cols-1 items-stretch lg:grid-cols-2 lg:grid-rows-1 lg:gap-0"
        >
         
          <div
            class="flex flex-col justify-center p-8 sm:p-10 lg:p-12 lg:pr-8 xl:p-14 xl:pr-10"
          >
            <div class="max-w-[20rem] sm:max-w-md lg:max-w-[26rem] xl:max-w-md">
              <h2
                id="enterprise-cta-heading"
                class="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl lg:text-[1.35rem] lg:leading-snug xl:text-[1.45rem]"
              >
                Enterprise technology succeeds when architecture, intelligence, and execution align.
              </h2>
              <p class="mt-3 text-[13px] leading-relaxed text-white/95 sm:mt-4 sm:text-sm lg:mt-4">
                {{ bodyCopy }}
              </p>
              <NuxtLink
                to="#contact"
                class="group mt-5 inline-flex w-fit max-w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold leading-none text-[#050b1a] transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/25 sm:mt-6 sm:px-6 sm:py-3 sm:text-[13px] lg:mt-7"
              >
                <span class="relative inline-block max-w-full overflow-hidden align-middle">
                  <span
                    class="block text-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
                  >
                    Discuss Your Technology Strategy
                  </span>
                  <span
                    class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
                    aria-hidden="true"
                  >
                    Discuss Your Technology Strategy
                  </span>
                </span>
              </NuxtLink>
            </div>
          </div>

          
          <div class="relative min-h-[240px] w-full sm:min-h-[280px] lg:h-full">
            <img
              :src="ctaImage"
              alt="Illustration: architecture, intelligence, and execution — glass spheres with icons above an open hand"
              class="absolute inset-0 h-full w-full object-cover object-right"
              width="640"
              height="480"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
