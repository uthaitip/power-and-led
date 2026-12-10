<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { heroSlides } from '~/data/site'
import { useSlider } from '~/composables/useSlider'

const { index, next, prev, goTo } = useSlider(heroSlides.length)

// Extended slides: clone last at front, clone first at end → infinite loop
const extended = [...heroSlides.slice(-1), ...heroSlides, ...heroSlides.slice(0, 1)]

const trackIndex = computed(() => index.value + 1)
const noTransition = ref(false)

async function handleTransitionEnd() {
  if (trackIndex.value === 0) {
    noTransition.value = true
    index.value = heroSlides.length - 1
    await nextTick()
    noTransition.value = false
  } else if (trackIndex.value === extended.length - 1) {
    noTransition.value = true
    index.value = 0
    await nextTick()
    noTransition.value = false
  }
}

// Touch swipe
const touchStartX = ref(0)

function onTouchStart(e: TouchEvent) {
  touchStartX.value = e.touches[0].clientX
}

function onTouchEnd(e: TouchEvent) {
  const diff = touchStartX.value - e.changedTouches[0].clientX
  if (Math.abs(diff) > 50) {
    diff > 0 ? next() : prev()
  }
}
</script>

<template>
  <div class="relative" aria-label="ภาพสไลด์หน้าหลัก">

    <!-- Track -->
    <div
      class="overflow-hidden"
      @touchstart="onTouchStart"
      @touchend="onTouchEnd"
    >
      <div
        class="flex"
        :style="{
          transform: `translateX(calc(-${trackIndex} * 100vw))`,
          transition: noTransition ? 'none' : 'transform 1.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }"
        @transitionend="handleTransitionEnd"
      >
        <div
          v-for="(slide, i) in extended"
          :key="i"
          class="relative w-screen h-170 max-lg:h-140 max-sm:h-[90vw] shrink-0 overflow-hidden bg-ink"
        >
          <img
            :src="slide.image"
            :alt="slide.headline"
            class="absolute inset-0 w-full h-full object-cover"
            :class="i === trackIndex ? 'zoom-pulse' : ''"
          />
          <div class="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" aria-hidden="true" />
          <div class="absolute inset-0 flex flex-col justify-end pb-24 max-sm:pb-10 px-10 max-sm:px-6 z-10">
            <Transition
              enter-active-class="animate-hero-in"
              leave-active-class="transition-opacity duration-150"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
              mode="out-in"
            >
              <div v-if="i === trackIndex" :key="trackIndex">
                <h1 class="font-display font-bold text-6xl max-lg:text-4xl max-sm:text-2xl text-white whitespace-pre-line leading-tight mb-3 max-sm:mb-2">
                  {{ slide.headline }}
                </h1>
                <ul v-if="slide.subtitle?.length" class="mb-6 max-sm:mb-4 flex flex-col gap-1">
                  <li v-for="(line, li) in slide.subtitle" :key="li" class="text-white/75 text-base max-sm:text-sm">
                    {{ line }}
                  </li>
                </ul>
                <a
                  :href="slide.ctaHref"
                  class="inline-flex items-center gap-2 bg-white text-ink font-semibold text-sm px-8 py-4 rounded-full hover:bg-white/90 transition-colors min-h-11"
                >
                  {{ slide.cta }}
                </a>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>

    <!-- Dots -->
    <div class="flex items-center justify-center gap-2 mt-4">
      <button
        v-for="(_, i) in heroSlides"
        :key="i"
        type="button"
        :aria-label="`ไปสไลด์ที่ ${i + 1}`"
        class="w-2.5 h-2.5 rounded-full border transition-all duration-300"
        :class="i === index ? 'bg-ink border-ink scale-110' : 'bg-transparent border-ink/30 hover:border-ink/60'"
        @click="goTo(i)"
      />
    </div>


  </div>
</template>
