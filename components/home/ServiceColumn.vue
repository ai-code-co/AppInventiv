<script setup lang="ts">
defineProps<{
  title: string
  description: string
  buttonText: string
  icon: 'consulting' | 'engineering' | 'ai' | 'cloud'
}>()
</script>

<template>
  <div
    class="flex min-h-[20rem] flex-col border-b border-neutral-300/90 bg-[#f7f7f7] py-9 pl-6 pr-6 last:border-b-0 lg:min-h-[32rem] lg:border-b-0 lg:border-l lg:py-12 lg:pl-7 lg:pr-6 first:lg:border-l-0 first:lg:pl-5"
  >
    <div class="mb-7 text-black [&_svg]:h-[2rem] [&_svg]:w-[2.5rem] [&_svg]:max-h-none">
     
      <svg
        v-if="icon === 'consulting'"
        viewBox="0 0 80 72"
        class="h-8 w-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M52 12A28 28 0 1028 60"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M28 12a28 28 0 0124 48"
          stroke="#0b7cff"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M48 8l8 6-10 2"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M32 64l-8-6 10-2"
          stroke="#0b7cff"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      
      <svg
        v-else-if="icon === 'engineering'"
        viewBox="0 0 88 72"
        class="h-8 w-10"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="10"
          width="68"
          height="48"
          rx="4"
          stroke="currentColor"
          stroke-width="2"
        />
        <path d="M6 52h68" stroke="currentColor" stroke-width="2" />
        <path d="M34 62h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        <text
          x="22"
          y="40"
          fill="#0b7cff"
          font-size="14"
          font-family="monospace"
          font-weight="600"
        >
          &lt;/&gt;
        </text>
      </svg>
      
      <svg
        v-else-if="icon === 'ai'"
        viewBox="0 0 88 72"
        class="h-8 w-10"
        fill="none"
        aria-hidden="true"
      >
        <rect x="10" y="14" width="22" height="22" rx="2" stroke="currentColor" stroke-width="1.8" />
        <rect x="38" y="14" width="22" height="22" rx="2" stroke="currentColor" stroke-width="1.8" />
        <rect x="10" y="40" width="22" height="22" rx="2" stroke="currentColor" stroke-width="1.8" />
        <path
          d="M49 51l4-12 4 12-10-7h12z"
          fill="#0b7cff"
          stroke="#0b7cff"
          stroke-width="1"
          stroke-linejoin="round"
        />
      </svg>
      
      <svg
        v-else
        viewBox="0 0 88 72"
        class="h-8 w-10"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="40" cy="22" rx="26" ry="10" stroke="currentColor" stroke-width="2" />
        <path d="M14 22v14c0 5.5 11.6 10 26 10s26-4.5 26-10V22" stroke="currentColor" stroke-width="2" />
        <path d="M14 36v14c0 5.5 11.6 10 26 10s26-4.5 26-10V36" stroke="currentColor" stroke-width="2" />
        <rect
          x="52"
          y="38"
          width="26"
          height="22"
          rx="3"
          stroke="#0b7cff"
          stroke-width="2"
          fill="none"
        />
        <path
          d="M60 42v-3a6 6 0 0112 0v3"
          stroke="#0b7cff"
          stroke-width="2"
          stroke-linecap="round"
        />
        <circle cx="65" cy="52" r="2" fill="#0b7cff" />
      </svg>
    </div>
    <h2 class="mb-4 text-[2rem] font-bold leading-[1.25] tracking-tight text-black lg:text-[2.05rem]">
      {{ title }}
    </h2>
    <p class="mb-9 flex-1 max-w-[34ch] text-left text-[1.08rem] leading-[1.55] text-neutral-700">
      {{ description }}
    </p>
    <NuxtLink
      to="#"
      class="group inline-flex w-fit items-center justify-center rounded-full border border-neutral-700 px-6 py-2.5 text-[0.92rem] font-semibold text-neutral-900 transition-colors hover:border-black hover:bg-neutral-900 hover:text-white"
    >
      <span class="relative inline-block overflow-hidden align-middle">
        <span
          class="block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
        >
          {{ buttonText }}
        </span>
        <span
          class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
          aria-hidden="true"
        >
          {{ buttonText }}
        </span>
      </span>
    </NuxtLink>
  </div>
</template>
