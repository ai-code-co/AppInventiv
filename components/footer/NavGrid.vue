<script setup lang="ts">
import { footerColumns } from '~/constants/footer-data'
</script>

<template>
  <div
    class="mx-auto grid max-w-[var(--container-max)] grid-cols-2 gap-x-10 gap-y-12 px-4 sm:px-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8 lg:px-8"
  >
    <FooterLinkColumn v-for="col in footerColumns" :key="col.title" :column="col" />
  </div>
</template>
