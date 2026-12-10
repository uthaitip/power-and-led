export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(el, binding) {
      const delay = binding.value ?? 0
      el.style.animationDelay = `${delay}s`
      if (binding.modifiers.left) {
        el.classList.add('reveal', 'reveal-from-left')
      } else if (binding.modifiers.right) {
        el.classList.add('reveal', 'reveal-from-right')
      } else {
        el.classList.add('reveal')
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.disconnect() // animate once only — no replay on scroll back
          }
        },
        { threshold: 0.05 }
      )
      observer.observe(el)
      ;(el as any).__revealObserver = observer
    },
    unmounted(el) {
      ;(el as any).__revealObserver?.disconnect()
    },
  })
})
