<script setup lang="ts">
import { ref, computed } from 'vue'
import { navLinks } from '~/data/site'
import { products } from '~/data/products'

const categories = computed(() => {
  const cats = [...new Set(products.map(p => p.category))]
  return cats.map(cat => ({
    name: cat,
    items: products.filter(p => p.category === cat),
  }))
})

const activeCategory = ref('')
const activeItems = computed(() =>
  activeCategory.value
    ? products.filter(p => p.category === activeCategory.value)
    : products
)


const drawerOpen = ref(false)
const dropdownOpen = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | null = null

function openDropdown() {
  if (closeTimer) clearTimeout(closeTimer)
  dropdownOpen.value = true
}

function scheduleClose() {
  closeTimer = setTimeout(() => {
    dropdownOpen.value = false
  }, 120)
}

function cancelClose() {
  if (closeTimer) clearTimeout(closeTimer)
}

const subMenuLabel = ref<string | null>(null)
const subMenuOffset = ref(0)
let subMenuTimer: ReturnType<typeof setTimeout> | null = null

const activeSubLinks = computed(() => {
  const link = navLinks.find(l => l.label === subMenuLabel.value) as any
  return link?.subLinks ?? []
})

function openSub(label: string, event: MouseEvent) {
  if (subMenuTimer) clearTimeout(subMenuTimer)
  subMenuLabel.value = label
  subMenuOffset.value = (event.currentTarget as HTMLElement).getBoundingClientRect().left
}

function scheduleSub() {
  subMenuTimer = setTimeout(() => { subMenuLabel.value = null }, 120)
}

function cancelSub() {
  if (subMenuTimer) clearTimeout(subMenuTimer)
}

function closeDrawer() {
  drawerOpen.value = false
}

// Bottom Sheet
const bottomSheetOpen = ref(false)
const bottomSheetCategory = ref('')

const bottomSheetItems = computed(() =>
  bottomSheetCategory.value
    ? products.filter(p => p.category === bottomSheetCategory.value)
    : products
)

function openBottomSheet() {
  drawerOpen.value = false
  bottomSheetCategory.value = ''
  bottomSheetOpen.value = true
}

function closeBottomSheet() {
  bottomSheetOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white">
    <div class="max-w-340 mx-auto px-8 max-sm:px-5 h-16 flex items-center">

      <!-- Logo -->
      <a href="/" class="shrink-0 font-display font-bold text-xl text-ink tracking-tight leading-none">
        POWER LED<span class="text-sun">.</span>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden lg:flex items-center justify-center gap-6 flex-1 h-full" aria-label="เมนูหลัก">
        <template v-for="link in navLinks" :key="link.href">

          <!-- Sub-menu dropdown trigger -->
          <div
            v-if="link.subLinks"
            class="h-full flex items-center"
            @mouseenter="openSub(link.label, $event)"
            @mouseleave="scheduleSub"
          >
            <button
              type="button"
              :aria-expanded="subMenuLabel === link.label"
              aria-haspopup="true"
              class="flex items-center gap-1 text-[15px] transition-colors whitespace-nowrap h-full"
              :class="subMenuLabel === link.label ? 'text-ink' : 'text-ink/60 hover:text-ink'"
            >
              {{ link.label }}
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.5" aria-hidden="true"
                class="transition-transform duration-200"
                :class="subMenuLabel === link.label ? 'rotate-180' : ''"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          <!-- Mega dropdown (ผลิตภัณฑ์) -->
          <div
            v-else-if="link.hasDropdown"
            class="h-full flex items-center"
            @mouseenter="openDropdown"
            @mouseleave="scheduleClose"
          >
            <button
              type="button"
              :aria-expanded="dropdownOpen"
              aria-haspopup="true"
              class="flex items-center gap-1 text-[15px] transition-colors whitespace-nowrap h-full"
              :class="dropdownOpen ? 'text-ink' : 'text-ink/60 hover:text-ink'"
            >
              {{ link.label }}
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.5" aria-hidden="true"
                class="transition-transform duration-200"
                :class="dropdownOpen ? 'rotate-180' : ''"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          <!-- Normal link -->
          <a
            v-else
            :href="link.href"
            class="text-[15px] text-ink/60 hover:text-ink transition-colors whitespace-nowrap"
          >
            {{ link.label }}
          </a>
        </template>
      </nav>

      <!-- Phone (desktop) -->
      <a
        href="tel:0954767158"
        class="hidden lg:flex items-center gap-1.5 shrink-0 text-sm font-semibold text-ink hover:text-sun transition-colors whitespace-nowrap"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z"/>
        </svg>
        095-476-7158
      </a>

      <!-- Hamburger (mobile) -->
      <button
        type="button"
        :aria-label="drawerOpen ? 'ปิดเมนู' : 'เปิดเมนู'"
        :aria-expanded="drawerOpen"
        aria-controls="mobile-nav"
        class="lg:hidden ml-auto w-10 h-10 flex items-center justify-center"
        @click="drawerOpen = !drawerOpen"
      >
        <svg v-if="!drawerOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>

    <!-- Mega Dropdown: ระบบโซล่าเซลล์ -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="dropdownOpen"
        class="absolute top-full left-0 right-0 bg-white shadow-lg"
        @mouseenter="cancelClose"
        @mouseleave="scheduleClose"
      >
        <div class="max-w-340 mx-auto flex">

          <!-- Left: Category sidebar -->
          <div class="w-56 shrink-0 border-r border-line py-6 pr-6">
            <p class="text-sm font-normal tracking-widest text-ink uppercase mb-3 px-3" :style="{ animation: 'fade-left 0.35s ease-out both', animationDelay: '0s' }">หมวดหมู่</p>
            <button
              type="button"
              class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-normal transition-colors text-left"
              :class="activeCategory === '' ? 'bg-soft text-ink' : 'text-ink hover:bg-soft/60'"
              :style="{ animation: 'fade-left 0.35s ease-out both', animationDelay: '0.05s' }"
              @click="activeCategory = ''"
            >
              ทั้งหมด
              <span class="ml-auto text-xs text-ink/35">({{ products.length }})</span>
            </button>
            <button
              v-for="(cat, i) in categories"
              :key="cat.name"
              type="button"
              class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-normal transition-colors text-left"
              :class="activeCategory === cat.name ? 'bg-soft text-ink' : 'text-ink/55 hover:text-ink hover:bg-soft/60'"
              :style="{ animation: 'fade-left 0.35s ease-out both', animationDelay: `${0.1 + i * 0.07}s` }"
              @click="activeCategory = cat.name"
            >
              {{ cat.name }}
              <span class="ml-auto text-xs text-ink/35">({{ cat.items.length }})</span>
            </button>
          </div>

          <!-- Right: Products grid -->
          <div class="flex-1 py-6 pl-8">
            <div class="flex items-center justify-between mb-5">
              <p class="text-sm font-normal tracking-widest text-ink uppercase">
                {{ activeCategory || 'ทั้งหมด' }}
              </p>
              <a href="#" class="text-xs text-ink/40 hover:text-ink transition-colors">
                ดูทั้งหมด →
              </a>
            </div>
            <div class="grid grid-cols-3 max-xl:grid-cols-2 gap-4">
              <a
                v-for="(product, i) in activeItems"
                :key="product.id"
                :href="product.href"
                class="group flex flex-col gap-3 p-3 rounded-2xl hover:bg-soft transition-colors"
                :style="{ animation: 'fade-up 0.4s ease-out both', animationDelay: `${i * 0.07}s` }"
                @click="dropdownOpen = false"
              >
                <div class="bg-white rounded-xl overflow-hidden flex items-center justify-center h-32 border border-line/50">
                  <img :src="product.image" :alt="product.name" class="w-full h-full object-contain p-2" />
                </div>
                <p class="text-xs font-normal text-ink/40 uppercase tracking-wide">{{ product.category }}</p>
                <p class="text-[15px] font-normal text-ink group-hover:text-sun transition-colors leading-snug">
                  {{ product.name }}
                </p>
              </a>
            </div>
          </div>

        </div>
      </div>
    </Transition>

    <!-- Sub-menu Dropdown Panel (generic for all nav items with subLinks) -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="subMenuLabel"
        class="absolute top-full left-0 right-0 bg-white shadow-lg"
        @mouseenter="cancelSub"
        @mouseleave="scheduleSub"
      >
        <div class="flex flex-col py-3" :style="{ paddingLeft: `${subMenuOffset}px` }">
          <template v-for="(sub, si) in activeSubLinks" :key="sub.label">
            <span
              v-if="(sub as any).disabled"
              class="py-2.5 text-sm text-ink/30 whitespace-nowrap cursor-default select-none"
              :style="{ animation: 'fade-up 0.25s ease-out both', animationDelay: `${si * 0.05}s` }"
            >{{ sub.label }}</span>
            <a
              v-else
              :href="sub.href"
              class="py-2.5 text-sm text-ink/65 hover:text-ink transition-colors whitespace-nowrap"
              :style="{ animation: 'fade-up 0.25s ease-out both', animationDelay: `${si * 0.05}s` }"
              @click="subMenuLabel = null"
            >{{ sub.label }}</a>
          </template>
        </div>
      </div>
    </Transition>

    <!-- Mobile Drawer -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav
        v-if="drawerOpen"
        id="mobile-nav"
        class="lg:hidden border-t border-line bg-white"
        aria-label="เมนูมือถือ"
      >
        <div class="px-5 py-2">
          <template v-for="link in navLinks" :key="link.href">
            <!-- Sub-links group -->
            <div v-if="link.subLinks" class="border-b border-line py-3">
              <p class="text-[11px] font-semibold tracking-widest text-ink/35 uppercase mb-2">{{ link.label }}</p>
              <template v-for="sub in link.subLinks" :key="sub.label">
                <span
                  v-if="(sub as any).disabled"
                  class="flex items-center py-2 text-sm text-ink/30 cursor-default select-none"
                >{{ sub.label }}</span>
                <a
                  v-else
                  :href="sub.href"
                  class="flex items-center py-2 text-sm text-ink/70 hover:text-ink transition-colors"
                  @click="closeDrawer"
                >{{ sub.label }}</a>
              </template>
            </div>
            <!-- Bottom sheet trigger (ผลิตภัณฑ์) -->
            <button
              v-else-if="link.hasDropdown"
              type="button"
              class="w-full flex items-center justify-between py-3.5 text-sm text-ink border-b border-line hover:text-sun transition-colors"
              @click="openBottomSheet"
            >
              {{ link.label }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <!-- Normal link -->
            <a
              v-else
              :href="link.href"
              class="flex items-center py-3.5 text-sm text-ink border-b border-line last:border-0 hover:text-sun transition-colors"
              @click="closeDrawer"
            >
              {{ link.label }}
            </a>
          </template>
        </div>
      </nav>
    </Transition>
  </header>

  <!-- Bottom Sheet (Teleport to body for proper z-index) -->
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="bottomSheetOpen"
        class="fixed inset-0 z-60 bg-black/50"
        @click="closeBottomSheet"
      />
    </Transition>

    <!-- Panel -->
    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-250 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="bottomSheetOpen"
        class="fixed bottom-0 left-0 right-0 z-61 bg-white rounded-t-3xl max-h-[82vh] flex flex-col"
      >
        <!-- Handle bar -->
        <div class="flex justify-center pt-3 pb-1 shrink-0">
          <div class="w-10 h-1 rounded-full bg-ink/15" />
        </div>

        <!-- Header -->
        <div class="flex items-center justify-between px-5 py-3 shrink-0">
          <p class="font-display font-semibold text-base text-ink">ผลิตภัณฑ์</p>
          <button
            type="button"
            aria-label="ปิด"
            class="w-8 h-8 flex items-center justify-center rounded-full bg-soft text-ink/50 hover:text-ink transition-colors"
            @click="closeBottomSheet"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <!-- Category tabs -->
        <div class="flex gap-2 px-5 pb-3 overflow-x-auto shrink-0 no-scrollbar">
          <button
            type="button"
            class="shrink-0 px-4 py-1.5 rounded-full text-sm transition-colors"
            :class="bottomSheetCategory === '' ? 'bg-ink text-white' : 'bg-soft text-ink/60'"
            @click="bottomSheetCategory = ''"
          >
            ทั้งหมด
          </button>
          <button
            v-for="cat in categories"
            :key="cat.name"
            type="button"
            class="shrink-0 px-4 py-1.5 rounded-full text-sm transition-colors"
            :class="bottomSheetCategory === cat.name ? 'bg-ink text-white' : 'bg-soft text-ink/60'"
            @click="bottomSheetCategory = cat.name"
          >
            {{ cat.name }}
          </button>
        </div>

        <!-- Products grid (scrollable) -->
        <div class="overflow-y-auto flex-1 px-5 pb-8">
          <div class="grid grid-cols-2 gap-3">
            <a
              v-for="product in bottomSheetItems"
              :key="product.id"
              :href="product.href"
              class="group flex flex-col gap-2 p-3 rounded-2xl bg-soft hover:bg-line/40 transition-colors"
              @click="closeBottomSheet"
            >
              <div class="bg-white rounded-xl overflow-hidden flex items-center justify-center h-28 border border-line/50">
                <img :src="product.image" :alt="product.name" class="w-full h-full object-contain p-2" />
              </div>
              <p class="text-[10px] font-semibold text-ink/40 uppercase">{{ product.category }}</p>
              <p class="text-sm font-semibold text-ink group-hover:text-sun transition-colors leading-snug">
                {{ product.name }}
              </p>
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
