<script setup lang="ts">
import type { TechnicalExpertiseIconName } from '~/constants/technical-expertise'

defineProps<{
  name: TechnicalExpertiseIconName
}>()

const cls = 'h-9 w-9 shrink-0 text-slate-300'
</script>

<template>
  <svg
    v-if="name === 'artificial-intelligence'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M10 12h4M18 12h4M12 20h8M16 8v4M16 20v4" />
    <circle cx="16" cy="16" r="10" class="opacity-80" />
    <path class="text-[#2b7fff]" d="M22 10l2-2M8 24l2-2" stroke-width="1.6" />
  </svg>

  <svg
    v-else-if="name === 'generative-ai'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M8 18c2-6 6-10 8-10s6 4 8 10" />
    <path d="M12 22h8M16 12v6" />
    <path class="text-[#2b7fff]" d="M24 8l2 2-2 2" stroke-width="1.6" />
  </svg>

  <svg
    v-else-if="name === 'agentic-ai'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <circle cx="10" cy="12" r="2.5" />
    <circle cx="22" cy="12" r="2.5" />
    <circle cx="16" cy="22" r="2.5" class="text-[#2b7fff]" />
    <path d="M12 13.5h8M17 14.5l3 6M15 14.5l-3 6" />
  </svg>

  <svg
    v-else-if="name === 'machine-learning'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M11 22c-2-4-1-8 2-10s7-1 9 2" />
    <path d="M9 14c2-3 5-4 8-3" />
    <path class="text-[#2b7fff]" d="M20 8l2 1-1 2" stroke-width="1.6" />
  </svg>

  <svg
    v-else-if="name === 'computer-vision'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <rect x="8" y="10" width="16" height="12" rx="2" class="opacity-90" />
    <circle cx="16" cy="16" r="3" class="text-[#2b7fff]" />
    <path d="M6 12l-2-2M26 12l2-2M6 20l-2 2M26 20l2 2" />
  </svg>

  <svg
    v-else-if="name === 'cloud'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M10 20a5 5 0 019.9-1A4 4 0 0122 22H10a3 3 0 010-6z" />
    <rect x="13" y="14" width="6" height="5" rx="1" class="text-[#2b7fff]" />
  </svg>

  <svg
    v-else-if="name === 'data-science'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <circle cx="12" cy="20" r="2" />
    <circle cx="20" cy="16" r="2" class="text-[#2b7fff]" />
    <circle cx="16" cy="10" r="2" />
    <path d="M13.5 18.5l2.5-5M17.5 12.5l1.5 2" />
    <path d="M7 24h18" opacity="0.5" />
  </svg>

  <svg
    v-else-if="name === 'cybersecurity'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M16 6l8 4v7c0 5-3.5 9-8 11-4.5-2-8-6-8-11v-7l8-4z" />
    <path class="text-[#2b7fff]" d="M16 13v6M13 16h6" stroke-width="1.6" />
  </svg>

  <svg
    v-else-if="name === 'iot'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <rect x="10" y="12" width="12" height="10" rx="1.5" />
    <path d="M13 22v3M19 22v3" />
    <path class="text-[#2b7fff]" d="M8 16h2M22 16h2M16 8v2" />
    <circle cx="16" cy="16" r="1.2" class="fill-[#2b7fff]" stroke="none" />
  </svg>

  <svg
    v-else-if="name === 'ar-vr'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <path d="M8 14c0-2 1.5-3 4-3h8c2.5 0 4 1 4 3v5c0 2-1.5 3-4 3h-2l-2 2-2-2h-2c-2.5 0-4-1-4-3v-5z" />
    <circle cx="12" cy="16.5" r="1.5" class="text-[#2b7fff]" />
    <circle cx="20" cy="16.5" r="1.5" class="text-[#2b7fff]" />
  </svg>

  <svg
    v-else-if="name === 'blockchain'"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="cls"
    aria-hidden="true"
  >
    <circle cx="10" cy="16" r="3" />
    <circle cx="22" cy="16" r="3" class="text-[#2b7fff]" />
    <path d="M13 16h6M19 13l3-2M19 19l3 2" />
  </svg>
</template>
