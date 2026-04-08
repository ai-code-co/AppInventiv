<script setup lang="ts">
import { faqItems } from '~/constants/faq-items'

const openIndex = ref<number | null>(0)

function toggleFaq(i: number) {
  openIndex.value = openIndex.value === i ? null : i
}

const form = reactive({
  name: '',
  designation: '',
  phone: '',
  email: '',
  budget: '',
  project: '',
  captcha: '',
})

const budgetOptions = [
  { value: '', label: 'Budget Range' },
  { value: 'under-25k', label: 'Under $25,000' },
  { value: '25k-100k', label: '$25,000 – $100,000' },
  { value: '100k-500k', label: '$100,000 – $500,000' },
  { value: '500k+', label: '$500,000+' },
]

function onSubmit(e: Event) {
  e.preventDefault()
  const ok = form.captcha.trim() === '6'
  if (!ok) {
    return
  }
}
</script>

<template>
  <section class="bg-black py-14 text-white sm:py-16 lg:py-20" aria-labelledby="faq-heading">
    <div class="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
      <UiDropRevealTitle
        id="faq-heading"
        :lines="['Frequently Asked Questions']"
        heading-class="mb-10 text-center text-2xl font-bold tracking-tight text-white sm:mb-12 sm:text-3xl lg:text-[32px]"
      />

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
       
        <div
          class="rounded-2xl bg-gradient-to-b from-[#0a1628] via-[#0f3460] to-[#1d6cf5] p-6 sm:p-8 lg:p-9"
        >
          <h3 class="text-lg font-semibold leading-snug text-white sm:text-xl">
            Didn't Find What You Were Looking For?
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-white/90 sm:text-[15px]">
            We've got more answers waiting for you! If your question didn't make the list, don't
            hesitate to reach out.
          </p>

          <form class="mt-8 space-y-6" @submit="onSubmit">
            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-xs font-medium text-sky-300/95">Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  autocomplete="name"
                  placeholder="Full Name"
                  class="w-full border-0 border-b border-sky-400/55 bg-transparent pb-2 text-[15px] text-white placeholder:text-sky-300/55 focus:border-sky-300 focus:outline-none focus:ring-0"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-medium text-sky-300/95">Designation</label>
                <input
                  v-model="form.designation"
                  type="text"
                  autocomplete="organization-title"
                  placeholder="Enter Your Designation"
                  class="w-full border-0 border-b border-sky-400/55 bg-transparent pb-2 text-[15px] text-white placeholder:text-sky-300/55 focus:border-sky-300 focus:outline-none focus:ring-0"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-medium text-sky-300/95">
                  Contact Number
                </label>
                <input
                  v-model="form.phone"
                  type="tel"
                  autocomplete="tel"
                  placeholder="Enter Your Number*"
                  class="w-full border-0 border-b border-sky-400/55 bg-transparent pb-2 text-[15px] text-white placeholder:text-sky-300/55 focus:border-sky-300 focus:outline-none focus:ring-0"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-medium text-sky-300/95">Work Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="Enter Your Email Address*"
                  class="w-full border-0 border-b border-sky-400/55 bg-transparent pb-2 text-[15px] text-white placeholder:text-sky-300/55 focus:border-sky-300 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-medium text-sky-300/95">Budget Range</label>
              <div class="relative">
                <select
                  v-model="form.budget"
                  class="w-full cursor-pointer appearance-none border-0 border-b border-sky-400/55 bg-transparent pb-2 pr-8 text-[15px] text-white focus:border-sky-300 focus:outline-none focus:ring-0 [&>option]:bg-[#0a1628] [&>option]:text-white"
                >
                  <option v-for="opt in budgetOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>
                <span
                  class="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-sky-300/80"
                  aria-hidden="true"
                >
                  <svg class="h-4 w-4" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 4l4 4 4-4"
                      stroke="currentColor"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-medium text-sky-300/95">
                Describe Your Project
              </label>
              <textarea
                v-model="form.project"
                rows="3"
                placeholder="Tell us about your goals, timeline, and tech stack…"
                class="w-full resize-y border-0 border-b border-sky-400/55 bg-transparent pb-2 text-[15px] text-white placeholder:text-sky-300/55 focus:border-sky-300 focus:outline-none focus:ring-0"
              />
            </div>

            <div
              class="flex items-center gap-2.5 rounded-lg bg-[#fefce8] px-3.5 py-2.5 text-[13px] leading-snug text-neutral-900"
            >
              <svg
                class="h-5 w-5 shrink-0 text-[#ca8a04]"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L4 6v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V6l-8-4z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span class="font-medium">Fast 2-minute response, fully NDA-protected.</span>
            </div>

            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm text-white">5 + 1 =</span>
                <input
                  v-model="form.captcha"
                  type="text"
                  inputmode="numeric"
                  maxlength="3"
                  aria-label="Captcha answer"
                  class="h-10 w-14 rounded border border-white/90 bg-transparent text-center text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  placeholder=""
                />
              </div>
              <button
                type="submit"
                class="group inline-flex items-center justify-center rounded-full bg-white px-10 py-3 text-sm font-bold leading-none text-black transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/25 sm:shrink-0"
              >
                <span class="relative inline-block overflow-hidden align-middle">
                  <span
                    class="block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-[110%] group-focus-visible:translate-y-[110%] motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0"
                  >
                    Submit
                  </span>
                  <span
                    class="absolute left-0 top-0 block w-full text-center -translate-y-[110%] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:group-hover:-translate-y-[110%] motion-reduce:group-focus-visible:-translate-y-[110%]"
                    aria-hidden="true"
                  >
                    Submit
                  </span>
                </span>
              </button>
            </div>
          </form>
        </div>

       
        <div class="rounded-2xl bg-[#f4f4f5] p-1 sm:p-2">
          <div class="divide-y divide-neutral-200/90">
            <div
              v-for="(item, i) in faqItems"
              :key="i"
              class="px-4 py-4 sm:px-5 sm:py-5"
            >
              <button
                type="button"
                class="flex w-full items-start gap-3 text-left sm:gap-4"
                :aria-expanded="openIndex === i"
                @click="toggleFaq(i)"
              >
                <span class="mt-0.5 shrink-0 font-mono text-[12px] text-neutral-500 sm:text-[13px]">
                  [ {{ i + 1 }} ]
                </span>
                <span class="min-w-0 flex-1 text-[15px] font-bold leading-snug text-black sm:text-base">
                  {{ item.question }}
                </span>
                <span
                  class="mt-1 shrink-0 text-neutral-600 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:duration-0"
                  :class="openIndex === i ? '' : 'rotate-180'"
                  aria-hidden="true"
                >
                  <svg class="h-4 w-4" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 8l4-4 4 4"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </button>
              <div
                :aria-hidden="openIndex !== i"
                class="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                :class="openIndex === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
              >
                <div class="min-h-0 overflow-hidden">
                  <div class="mt-3 border-t border-neutral-200/80 pt-3 pl-0 sm:pl-[3.35rem]">
                    <p class="text-[14px] leading-relaxed text-neutral-700">
                      {{ item.answer }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
