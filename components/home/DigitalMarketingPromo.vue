<script setup lang="ts">
const heroImage =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/appinventiv-digital-main.webp'
const appHeaderLogoSrc =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/appi-digital-logo.svg'
</script>

<template>
  <section
    class="border-b border-neutral-200/80 bg-white text-neutral-900"
    aria-labelledby="digital-promo-heading"
  >
    <div class="mx-auto grid max-w-[var(--container-max)] grid-cols-1 lg:grid-cols-12 lg:items-stretch">
      
      <div
        class="relative order-1 min-h-[280px] w-full overflow-hidden bg-[#ffff00] sm:min-h-[340px] lg:order-2 lg:col-span-7 lg:min-h-[420px] xl:min-h-[480px]"
      >
        <img
          :src="heroImage"
          alt="Appinventiv Digital — marketing your product"
          class="h-full w-full object-cover object-center"
          width="800"
          height="900"
          loading="lazy"
          decoding="async"
        />
      </div>

     
      <div
        class="order-2 flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:order-1 lg:col-span-5 lg:px-12 lg:py-16 xl:px-16 xl:py-20"
      >
        <div class="mb-8 flex items-start gap-2.5">
          <img
            :src="appHeaderLogoSrc"
            alt="Appinventiv"
            class="mt-1 h-11 w-auto shrink-0"
            width="200"
            height="40"
            loading="lazy"
            decoding="async"
          />
         
        </div>

        <h2
          id="digital-promo-heading"
          class="text-[1.75rem] font-bold leading-[1.15] tracking-tight text-[#1A73E8] sm:text-3xl lg:text-[2rem] xl:text-[2.25rem]"
        >
          Built It?<br />
          Now Let’s Market It!
        </h2>

        <p class="mt-5 max-w-lg text-[15px] leading-relaxed text-neutral-700 sm:text-base">
          From the team that understands your tech stack to the marketing experts who know your
          audience. Complete your digital success story with Appinventiv Digital.
        </p>

        <NuxtLink
          to="#contact"
          class="group mt-8 inline-flex w-fit items-center justify-center rounded-full bg-[#1A73E8] px-8 py-3.5 text-sm font-semibold leading-none text-white transition-colors hover:bg-[#1557b8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 sm:text-[15px]"
        >
          <span class="relative inline-block max-w-full overflow-hidden align-middle">
            <span
              class="block text-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
            >
              Complete Your Success Story
            </span>
            <span
              class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
              aria-hidden="true"
            >
              Complete Your Success Story
            </span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
