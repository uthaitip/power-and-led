<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <div
    class="bg-soft flex flex-col items-center justify-center gap-2 overflow-hidden"
    role="img"
    :aria-label="label"
  >
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      class="text-neutral-300"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
    <span class="text-xs text-neutral-400 text-center px-4 leading-relaxed">{{ label }}</span>
  </div>
</template>
