<script setup lang="ts">
import { businessUnits } from '~/constants/footer-data'
</script>

<template>
  <div class="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
    <h2 class="mb-6 text-[14px] font-bold leading-snug text-white">
      Business Units Under Appinventiv Group
    </h2>
    <div class="grid gap-4 md:grid-cols-3 md:gap-5">
      <FooterBusinessCard v-for="u in businessUnits" :key="u.id" :unit="u" />
    </div>
  </div>
</template>
