import { ref, onMounted, onUnmounted } from 'vue'

export function useSlider(total: number, interval = 8000) {
  const index = ref(0)
  const paused = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  function next() {
    index.value = (index.value + 1) % total
  }

  function prev() {
    index.value = (index.value - 1 + total) % total
  }

  function goTo(i: number) {
    index.value = i
  }

  function toggle() {
    paused.value = !paused.value
    if (paused.value) {
      clearTimer()
    } else {
      startTimer()
    }
  }

  function startTimer() {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      paused.value = true
      return
    }
    timer = setInterval(next, interval)
  }

  function clearTimer() {
    if (timer !== null) {
      clearInterval(timer)
      timer = null
    }
  }

  onMounted(() => {
    startTimer()
  })

  onUnmounted(() => {
    clearTimer()
  })

  return { index, paused, next, prev, goTo, toggle }
}
