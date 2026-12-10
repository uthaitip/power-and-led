<script setup lang="ts">
import { companyInfo } from '~/data/site'

const systemLinks = ['On-Grid', 'Off-Grid', 'Hybrid', 'โซล่ารูฟ', 'ไฟถนนโซล่าเซลล์']
const serviceLinks = [
  { label: 'คำนวณขนาดระบบ', href: '#builder' },
  { label: 'ปรึกษาการเลือกซื้อ', href: '#contact' },
  { label: 'ผลงานติดตั้ง', href: '#gallery' },
]
</script>

<template>
  <footer id="contact" class="bg-ink text-white">
    <div class="max-w-340 mx-auto px-8 max-sm:px-5 pt-20 pb-10">
      <div class="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-12 max-sm:gap-8 mb-16 max-sm:mb-10">
        <!-- Col 1: Brand -->
        <div class="flex flex-col gap-5">
          <div>
            <div class="font-display font-bold text-2xl text-white tracking-tight mb-1">
              POWER LED<span class="text-sun">.</span>
            </div>
            <div class="text-xs text-white/35 mt-1">{{ companyInfo.nameEn }}</div>
          </div>
          <p class="text-sm text-white/55 leading-relaxed">
            {{ companyInfo.slogan }}
          </p>
        </div>

        <!-- Col 2: Systems -->
        <div>
          <h3 class="font-semibold text-sm text-white mb-5">ระบบและโซลูชั่น</h3>
          <ul class="flex flex-col gap-3">
            <li v-for="item in systemLinks" :key="item">
              <a href="#systems" class="text-sm text-white/50 hover:text-white transition-colors">
                {{ item }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 3: Services -->
        <div>
          <h3 class="font-semibold text-sm text-white mb-5">บริการ</h3>
          <ul class="flex flex-col gap-3">
            <li v-for="item in serviceLinks" :key="item.label">
              <a :href="item.href" class="text-sm text-white/50 hover:text-white transition-colors">
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 4: Address -->
        <div>
          <h3 class="font-semibold text-sm text-white mb-5">สำนักงานใหญ่</h3>
          <div class="flex flex-col gap-3">
            <p class="text-sm text-white/50 leading-relaxed">{{ companyInfo.address }}</p>
            <a
              :href="`tel:${companyInfo.phonePlain}`"
              class="text-sm text-white/50 hover:text-white transition-colors"
            >
              {{ companyInfo.phone }}
            </a>
            <a
              :href="`mailto:${companyInfo.email}`"
              class="text-sm text-white/50 hover:text-white transition-colors"
            >
              {{ companyInfo.email }}
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-white/10 pt-8 flex items-center justify-between flex-wrap gap-4">
        <p class="text-sm text-white/30">
          &copy; 2026 {{ companyInfo.nameEn }} All rights reserved.
        </p>
        <a
          :href="companyInfo.facebook"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Facebook ของ ${companyInfo.facebookLabel}`"
          class="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
          Facebook
        </a>
      </div>
    </div>
  </footer>
</template>
