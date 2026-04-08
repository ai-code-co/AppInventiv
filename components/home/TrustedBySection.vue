<script setup lang="ts">
import type { TrustedClient } from '~/constants/trusted-clients'
import { trustedClients } from '~/constants/trusted-clients'

const failedSlugs = ref<Record<string, true>>({})

function iconUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}/ffffff`
}

function onImgError(client: TrustedClient) {
  if (client.slug) {
    failedSlugs.value = { ...failedSlugs.value, [client.slug]: true }
  }
}

function showImage(client: TrustedClient) {
  return Boolean(client.slug && !failedSlugs.value[client.slug])
}
</script>

<template>
  <section
    class="trusted-by bg-black text-white"
    aria-labelledby="trusted-by-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28">
      <UiDropRevealTitle
        id="trusted-by-heading"
        :lines="['Trusted by the Disruptors', 'and Fortune 500s']"
        heading-class="mx-auto mb-14 max-w-[22ch] text-center text-2xl font-bold leading-tight tracking-tight sm:mb-16 sm:text-3xl md:mb-20 md:text-4xl lg:text-[2.5rem] lg:leading-snug"
      />

      <div
        class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12 md:grid-cols-4 md:gap-x-10 md:gap-y-14 lg:grid-cols-5 lg:gap-x-12 lg:gap-y-16"
      >
        <div
          v-for="client in trustedClients"
          :key="client.id"
          class="flex min-h-[4rem] items-center justify-center px-2 py-3 sm:min-h-[4.5rem] md:min-h-[5rem]"
        >
          <img
            v-if="showImage(client) && client.slug"
            :src="iconUrl(client.slug)"
            :alt="client.alt"
            class="h-10 w-auto max-h-12 max-w-[min(100%,11rem)] object-contain object-center opacity-95 sm:h-12 sm:max-h-14 sm:max-w-[min(100%,12.5rem)] md:h-14 md:max-h-16 md:max-w-[min(100%,14rem)]"
            width="160"
            height="56"
            loading="lazy"
            decoding="async"
            @error="onImgError(client)"
          />
          <div
            v-else
            class="max-w-[14rem] text-center text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-white/90 sm:text-xs md:text-sm md:leading-tight"
          >
            <template v-if="client.lines?.length">
              <span v-for="(line, i) in client.lines" :key="i" class="block">
                {{ line }}
              </span>
            </template>
            <span v-else class="block">{{ client.alt }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
