<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    lines: string[]
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p'
    headingClass?: string
    /** Applied to each line when there are multiple lines; use empty string for no class */
    lineClass?: string | null
    /** When set with the same length as `lines`, overrides `lineClass` per line */
    lineClasses?: string[] | null
    id?: string
    rootMargin?: string
    threshold?: number
  }>(),
  {
    as: 'h2',
    headingClass: '',
    lineClass: 'block',
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.12,
  },
)

const rootRef = ref<HTMLElement | null>(null)
const revealed = ref(false)
let observer: IntersectionObserver | null = null

function tokenize(s: string) {
  return [...s].map((ch) => (ch === ' ' ? '\u00A0' : ch))
}

function charGlobalIndex(lineIdx: number, charIdx: number) {
  let n = 0
  for (let j = 0; j < lineIdx; j++) n += props.lines[j].length
  return n + charIdx
}

const STAGGER_MS = 42
const BASE_DELAY_MS = 80

function charStyle(lineIdx: number, charIdx: number) {
  const i = charGlobalIndex(lineIdx, charIdx)
  return {
    animationDelay: `${BASE_DELAY_MS + i * STAGGER_MS}ms`,
  }
}

function lineWrapperClass(lineIdx: number) {
  const list = props.lineClasses
  if (list && list.length === props.lines.length) {
    return list[lineIdx] ?? undefined
  }
  return props.lineClass || undefined
}

onMounted(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealed.value = true
    return
  }
  nextTick(() => {
    requestAnimationFrame(() => {
      const el = rootRef.value
      if (!el) return
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            revealed.value = true
            observer?.disconnect()
            observer = null
          }
        },
        { root: null, rootMargin: props.rootMargin, threshold: props.threshold },
      )
      observer.observe(el)
    })
  })
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <ClientOnly>
    <component
      :is="as"
      :id="id"
      ref="rootRef"
      class="drop-reveal-title"
      :class="[headingClass, { 'drop-reveal-title--visible': revealed }]"
    >
      <template v-if="lines.length === 1">
        <span
          v-for="(ch, ci) in tokenize(lines[0])"
          :key="`c-0-${ci}`"
          class="drop-reveal-char inline-block"
          :style="charStyle(0, ci)"
        >{{ ch }}</span>
      </template>
      <template v-else>
        <span
          v-for="(line, lineIdx) in lines"
          :key="`line-${lineIdx}`"
          :class="lineWrapperClass(lineIdx)"
        >
          <span
            v-for="(ch, ci) in tokenize(line)"
            :key="`c-${lineIdx}-${ci}`"
            class="drop-reveal-char inline-block"
            :style="charStyle(lineIdx, ci)"
          >{{ ch }}</span>
        </span>
      </template>
    </component>
    <template #fallback>
      <component :is="as" :id="id" :class="headingClass">
        <template v-if="lines.length === 1">{{ lines[0] }}</template>
        <template v-else>
          <span
            v-for="(line, lineIdx) in lines"
            :key="`fb-${lineIdx}`"
            :class="lineWrapperClass(lineIdx)"
          >{{ line }}</span>
        </template>
      </component>
    </template>
  </ClientOnly>
</template>

<style scoped>
@keyframes drop-reveal-title-in {
  from {
    opacity: 0;
    transform: translateY(-0.45em);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.drop-reveal-char {
  display: inline-block;
  opacity: 0;
  transform: translateY(-0.45em);
}

.drop-reveal-title--visible .drop-reveal-char {
  animation: drop-reveal-title-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@media (prefers-reduced-motion: reduce) {
  .drop-reveal-char {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
