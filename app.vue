<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'th' },
})
</script>

<template>
  <div>
    <TheHeader />
    <NuxtPage />
    <TheFooter />

    <!-- Floating LINE button -->
    <a
      href="https://line.me/ti/p/@powerled"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="ติดต่อผ่าน LINE"
      class="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      style="background-color: #06C755;"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M12 2C6.48 2 2 5.92 2 10.72c0 3.1 1.74 5.83 4.37 7.48-.19.7-.7 2.55-.8 2.95-.12.5.18.49.38.36.16-.11 2.1-1.42 2.95-2 .99.14 2 .21 3.1.21 5.52 0 10-3.92 10-8.72S17.52 2 12 2zm-3.3 6.5h1.1v3.3h2.1v1h-3.2V8.5zm4 4.3V8.5h1.1v4.3h-1.1zm2.2-4.3h3.2v1h-2.1v.8h2v1h-2v.8h2.1v1H15V8.5zm-6.1 0H7.5v4.3h1.1v-1.5h1.3c.8 0 1.4-.6 1.4-1.4s-.6-1.4-1.4-1.4zm0 1.9H8.6v-.9h1.2c.3 0 .5.2.5.5s-.3.4-.5.4z"/>
      </svg>
    </a>
  </div>
</template>
