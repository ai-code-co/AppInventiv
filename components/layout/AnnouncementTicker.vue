<script setup lang="ts">
const repeatCount = 14

const message =
  "Uncover proof of Appinventiv's impact across 3000+ digital deliveries for 35+ industries."


const isHidden = ref(false)
let lastScrollY = 0
let rafId: number | null = null

function onScroll() {
  if (rafId != null) return
  rafId = requestAnimationFrame(() => {
    const y = window.scrollY
    const nearTop = y < 24
    const delta = y - lastScrollY

    if (nearTop) {
      isHidden.value = false
    } else if (delta > 4) {
      isHidden.value = true
    } else if (delta < -4) {
      isHidden.value = false
    }

    lastScrollY = y
    rafId = null
  })
}

onMounted(() => {
  lastScrollY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafId != null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
})
</script>

<template>
  <div
    class="grid overflow-hidden motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
    :class="isHidden ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'"
  >
    <div class="min-h-0 overflow-hidden">
      <div
        class="announcement-marquee-root bg-[#e6f4b0] py-2.5 text-[13px] font-normal leading-snug text-black sm:text-sm"
        role="region"
        aria-label="Announcement"
        :aria-hidden="isHidden"
      >
        <div class="announcement-marquee-track">
          <div class="flex shrink-0 items-center">
            <template v-for="i in repeatCount" :key="`a-${i}`">
              <span class="inline-flex items-center gap-3 whitespace-nowrap px-3 sm:gap-4 sm:px-4">
                <span>
                  {{ message }}
                  <NuxtLink
                    to="#"
                    class="ml-1 font-medium underline decoration-black underline-offset-2 hover:opacity-80"
                  >
                    EXPLORE NOW!
                  </NuxtLink>
                </span>
                <svg
                  class="h-2 w-2 shrink-0 text-black"
                  viewBox="0 0 8 8"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4 0l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
                </svg>
              </span>
            </template>
          </div>
          <div class="flex shrink-0 items-center" aria-hidden="true">
            <template v-for="i in repeatCount" :key="`b-${i}`">
              <span class="inline-flex items-center gap-3 whitespace-nowrap px-3 sm:gap-4 sm:px-4">
                <span>
                  {{ message }}
                  <span class="ml-1 font-medium underline decoration-black underline-offset-2">
                    EXPLORE NOW!
                  </span>
                </span>
                <svg class="h-2 w-2 shrink-0 text-black" viewBox="0 0 8 8" fill="currentColor">
                  <path d="M4 0l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
                </svg>
              </span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
