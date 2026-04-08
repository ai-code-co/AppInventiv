<script setup lang="ts">
import { innovationCases } from '~/constants/innovation-carousel'

const n = innovationCases.length
const activeIndex = ref(0)


const tooltipVisible = ref(false)
const tooltipX = ref(0)
const tooltipY = ref(0)


let dragStartX = 0
let dragActive = false
let dragSuppressedClick = false
const DRAG_THRESHOLD_PX = 48

function goPrev() {
  activeIndex.value = (activeIndex.value - 1 + n) % n
}

function goNext() {
  activeIndex.value = (activeIndex.value + 1) % n
}

function goTo(i: number) {
  activeIndex.value = i
}

function onStageMouseEnter() {
  tooltipVisible.value = true
}

function onStageMouseMove(e: MouseEvent) {
  tooltipX.value = e.clientX
  tooltipY.value = e.clientY
}

function onStageMouseLeave() {
  tooltipVisible.value = false
}

function onStagePointerDown(e: PointerEvent) {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  dragStartX = e.clientX
  dragActive = true
  window.addEventListener('pointermove', onWindowPointerMove)
  window.addEventListener('pointerup', endStageDrag)
  window.addEventListener('pointercancel', endStageDrag)
}

function onWindowPointerMove(e: PointerEvent) {
  if (!dragActive) return
  tooltipX.value = e.clientX
  tooltipY.value = e.clientY
}

function endStageDrag(e: PointerEvent) {
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', endStageDrag)
  window.removeEventListener('pointercancel', endStageDrag)
  if (!dragActive) return
  dragActive = false
  const dx = e.clientX - dragStartX
  if (Math.abs(dx) >= DRAG_THRESHOLD_PX) {
    dragSuppressedClick = true
    if (dx < 0) {
      goNext()
    } else {
      goPrev()
    }
    setTimeout(() => {
      dragSuppressedClick = false
    }, 0)
  }
}


function ringOffset(i: number) {
  return (i - activeIndex.value + n) % n
}

type FanSlot = 'center' | 'left' | 'right' | 'hidden-left' | 'hidden-right'

function fanSlot(i: number): FanSlot {
  const d = ringOffset(i)
  if (d === 0) return 'center'
  if (d === 1) return 'right'
  if (d === n - 1) return 'left'
  const half = Math.floor(n / 2)
  if (d >= 2 && d <= half) return 'hidden-right'
  return 'hidden-left'
}

function onCardClick(i: number) {
  if (dragSuppressedClick) return
  const slot = fanSlot(i)
  if (slot === 'left') goPrev()
  else if (slot === 'right') goNext()
}
</script>

<template>
  <section
    class="innovation-carousel shrink-0 bg-black py-14 text-white sm:py-16 lg:py-20"
    aria-labelledby="innovation-carousel-heading"
  >
    <div class="mx-auto max-w-[var(--container-max)] overflow-visible px-4 sm:px-6 lg:px-8">
      <UiDropRevealTitle
        id="innovation-carousel-heading"
        :lines="['Innovation, Engineered by Appinventiv']"
        heading-class="text-center text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
      />

     
      <div class="mx-auto mt-8 flex max-w-5xl items-center gap-2 sm:mt-10 sm:gap-3 lg:mt-12">
        <button
          type="button"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:transition-colors"
          aria-label="Previous case study"
          @click="goPrev"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 6l-6 6 6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <div
          class="scrollbar-thin flex min-w-0 flex-1 gap-2 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-center sm:overflow-visible [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Client stories"
        >
          <button
            v-for="(c, i) in innovationCases"
            :key="c.id"
            type="button"
            role="tab"
            :aria-selected="activeIndex === i"
            class="shrink-0 rounded-full border px-3.5 py-2 text-left text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-sm motion-safe:transition-colors"
            :class="
              activeIndex === i
                ? 'border-white bg-white font-semibold text-black'
                : 'border-white/35 bg-zinc-950 text-white hover:border-white/50 hover:bg-zinc-900'
            "
            @click="goTo(i)"
          >
            {{ c.tabLabel }}
          </button>
        </div>

        <button
          type="button"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:transition-colors"
          aria-label="Next case study"
          @click="goNext"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      
      <div
        class="innovation-stage innovation-stage--interactive relative mx-auto mt-10 h-[min(64vh,480px)] min-h-[320px] w-full max-w-[100%] cursor-grab overflow-visible px-1 selection:bg-transparent active:cursor-grabbing sm:mt-12 sm:min-h-[340px] sm:px-2 lg:mt-14 lg:h-[460px] lg:min-h-[460px] lg:max-w-[min(100%,92rem)]"
        @mouseenter="onStageMouseEnter"
        @mousemove="onStageMouseMove"
        @mouseleave="onStageMouseLeave"
        @pointerdown="onStagePointerDown"
      >
        <div class="innovation-3d-root">
          <div
            v-for="(c, i) in innovationCases"
            :key="c.id"
            class="innovation-card-wrap"
            :class="`innovation-card-wrap--${fanSlot(i)}`"
            :aria-hidden="fanSlot(i).startsWith('hidden')"
            @click="onCardClick(i)"
          >
            <!-- Inner neutralizes wrapper scale() so text/images rasterize sharp (3D + scale blur fix). -->
            <div class="innovation-card-inner h-full w-full">
              <article
                class="innovation-card flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-zinc-900/10 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85)] ring-1 ring-white/30 sm:rounded-[1.75rem]"
                :style="{ backgroundColor: c.cardBg, color: '#18181b' }"
              >
              <div class="flex items-start justify-between gap-2 px-4 pb-1.5 pt-3 sm:px-4 sm:pt-4">
                <div
                  class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-900 text-[10px] font-bold text-white shadow-inner ring-1 ring-black/20 sm:h-8 sm:w-8 sm:text-[11px]"
                  aria-hidden="true"
                >
                  {{ c.companyName.charAt(0) }}
                </div>
                <h3 class="text-right text-sm font-bold leading-tight text-[#0a0a0a] sm:text-[15px]">
                  {{ c.companyName }}
                </h3>
              </div>
              <p
                class="line-clamp-4 px-4 text-[11px] font-medium leading-snug text-[#3f3f46] sm:px-4 sm:text-[12px] sm:leading-relaxed"
              >
                {{ c.summary }}
              </p>
              <div class="grid grid-cols-2 gap-1.5 px-4 py-2.5 sm:gap-2 sm:px-4 sm:py-3">
                <p
                  v-for="(line, idx) in c.stats"
                  :key="idx"
                  class="text-[9px] font-bold leading-tight text-[#0a0a0a] sm:text-[10px] sm:leading-snug"
                >
                  {{ line }}
                </p>
              </div>
              <div class="mt-auto px-3 pb-3 pt-0 sm:px-4 sm:pb-3">
                <div class="overflow-hidden rounded-xl bg-black p-1.5 shadow-inner sm:rounded-[1.25rem] sm:p-2">
                  <img
                    :src="c.imageSrc"
                    :alt="c.companyName"
                    class="h-20 w-full rounded-lg object-cover brightness-[1.02] contrast-[1.03] sm:h-24"
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </article>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-show="tooltipVisible"
        class="innovation-case-tooltip pointer-events-none fixed z-[200] whitespace-nowrap rounded-full bg-[#1a1a1a] px-5 py-2.5 text-sm font-medium text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.65)]"
        :style="{
          left: `${tooltipX}px`,
          top: `${tooltipY}px`,
          transform: 'translate(14px, 14px)',
        }"
        role="tooltip"
      >
        View case study
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.innovation-stage {
  --innov-card-w: min(76vw, 280px);
}

.innovation-3d-root {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
 
  perspective: 2800px;
  perspective-origin: 50% 115%;
}

.innovation-card-wrap {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--innov-card-w);
  margin-left: calc(var(--innov-card-w) / -2);
  margin-top: 0;
  transform-style: preserve-3d;
  backface-visibility: hidden;
  overflow: visible;
  transition:
    transform 0.65s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.55s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Counter-scale: outer wrap uses scale below 1 for depth; inner scales back so content stays crisp. */
.innovation-card-inner {
  transform-origin: center center;
  transform-style: preserve-3d;
  -webkit-font-smoothing: antialiased;
}

.innovation-card-wrap--center .innovation-card-inner {
  transform: scale(1);
}

.innovation-card-wrap--left .innovation-card-inner,
.innovation-card-wrap--right .innovation-card-inner {
  transform: scale(1.136363636); /* 1 / 0.88 */
}

.innovation-card-wrap--hidden-left .innovation-card-inner,
.innovation-card-wrap--hidden-right .innovation-card-inner {
  transform: scale(1.388888889); /* 1 / 0.72 */
}


.innovation-card-wrap--left {
  transform: translateY(calc(-50% + 3.25rem)) translateX(-132%) translateZ(-200px) rotateY(22deg)
    rotateZ(-26deg) scale(0.88);
  z-index: 10;
  opacity: 1;
  cursor: pointer;
}

.innovation-card-wrap--center {
  transform: translateY(calc(-50% - 2.25rem)) translateX(0) translateZ(110px) rotateY(0deg) rotateZ(0deg)
    scale(1);
  z-index: 20;
  cursor: default;
  opacity: 1;
}

.innovation-card-wrap--center .innovation-card {
  box-shadow:
    0 32px 80px -20px rgba(0, 0, 0, 0.9),
    0 0 0 1px rgba(255, 255, 255, 0.35);
}

.innovation-card-wrap--right {
  transform: translateY(calc(-50% + 3.25rem)) translateX(132%) translateZ(-200px) rotateY(-22deg)
    rotateZ(26deg) scale(0.88);
  z-index: 10;
  opacity: 1;
  cursor: pointer;
}


.innovation-card-wrap--hidden-right {
  transform: translateY(calc(-50% + 3.25rem)) translateX(210%) translateZ(-320px) rotateY(-34deg) rotateZ(32deg)
    scale(0.72);
  z-index: 4;
  opacity: 0;
  pointer-events: none;
  cursor: default;
}

.innovation-card-wrap--hidden-left {
  transform: translateY(calc(-50% + 3.25rem)) translateX(-210%) translateZ(-320px) rotateY(34deg) rotateZ(-32deg)
    scale(0.72);
  z-index: 4;
  opacity: 0;
  pointer-events: none;
  cursor: default;
}

.innovation-card {
  min-height: 300px;
  transform: translateZ(0);
  backface-visibility: hidden;
}

.innovation-card img {
  transform: translateZ(0);
}

@media (max-width: 1023px) {
  .innovation-stage {
    --innov-card-w: min(74vw, 260px);
  }

  .innovation-3d-root {
    perspective: 2400px;
    perspective-origin: 50% 118%;
  }

  .innovation-card-wrap--left {
    transform: translateY(calc(-50% + 2.75rem)) translateX(-118%) translateZ(-160px) rotateY(18deg)
      rotateZ(-22deg) scale(0.85);
    opacity: 1;
  }

  .innovation-card-wrap--center {
    transform: translateY(calc(-50% - 1.5rem)) translateX(0) translateZ(72px) rotateY(0deg) rotateZ(0deg)
      scale(0.98);
  }

  .innovation-card-wrap--right {
    transform: translateY(calc(-50% + 2.75rem)) translateX(118%) translateZ(-160px) rotateY(-18deg) rotateZ(22deg)
      scale(0.85);
    opacity: 1;
  }

  .innovation-card-wrap--hidden-right {
    transform: translateY(calc(-50% + 2.75rem)) translateX(185%) translateZ(-260px) rotateY(-28deg) rotateZ(28deg)
      scale(0.68);
  }

  .innovation-card-wrap--hidden-left {
    transform: translateY(calc(-50% + 2.75rem)) translateX(-185%) translateZ(-260px) rotateY(28deg) rotateZ(-28deg)
      scale(0.68);
  }

  .innovation-card-wrap--center .innovation-card-inner {
    transform: scale(1.020408163); /* 1 / 0.98 */
  }

  .innovation-card-wrap--left .innovation-card-inner,
  .innovation-card-wrap--right .innovation-card-inner {
    transform: scale(1.176470588); /* 1 / 0.85 */
  }

  .innovation-card-wrap--hidden-left .innovation-card-inner,
  .innovation-card-wrap--hidden-right .innovation-card-inner {
    transform: scale(1.470588235); /* 1 / 0.68 */
  }

  .innovation-card {
    min-height: 280px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .innovation-card-wrap {
    transition: none;
  }
}
</style>
