<script setup lang="ts">
import { ref, computed } from 'vue'
import { companyInfo, buildingTypes, systemTypes } from '~/data/site'

useSeoMeta({
  title: 'ค้นหาโซลูชันที่เหมาะกับคุณ — Power LED Engineering',
  description: 'ตอบคำถามง่ายๆ เพื่อให้ทีมวิศวกรของเราแนะนำระบบโซล่าเซลล์ที่เหมาะสมกับบ้านหรือธุรกิจของคุณ',
})

const step = ref(1)
const selectedBuilding = ref('')
const selectedSystem = ref('')
const selectedBudget = ref('')

const budgetRanges = [
  'ต่ำกว่า 100,000 บาท',
  '100,000 – 300,000 บาท',
  '300,000 – 1,000,000 บาท',
  'มากกว่า 1,000,000 บาท',
  'ยังไม่ได้กำหนด',
]

const steps = [
  { label: 'ประเภทอาคาร', desc: 'บ้าน สำนักงาน โรงงาน ฯลฯ' },
  { label: 'ระบบโซล่าเซลล์', desc: 'On-Grid, Off-Grid, Hybrid' },
  { label: 'งบประมาณ', desc: 'วางแผนค่าใช้จ่าย' },
]

const canNext = computed(() => {
  if (step.value === 1) return !!selectedBuilding.value
  if (step.value === 2) return !!selectedSystem.value
  if (step.value === 3) return !!selectedBudget.value
  return false
})

function nextStep() {
  if (canNext.value) step.value++
}

function prevStep() {
  if (step.value > 1) step.value--
}
</script>

<template>
  <main class="min-h-screen bg-soft">
    <div class="max-w-5xl mx-auto px-8 max-sm:px-5 py-16 max-sm:py-10">

      <!-- Page header -->
      <div class="mb-12 max-sm:mb-8">
        <p class="text-xs font-semibold tracking-widest text-sun uppercase mb-3">POWER LED ENGINEERING</p>
        <h1 class="font-display font-bold text-4xl max-sm:text-2xl text-ink leading-tight">
          ค้นหาโซลูชันที่เหมาะกับคุณ
        </h1>
        <p class="text-ink/55 text-[15px] mt-3 max-sm:text-sm">
          ตอบคำถามง่ายๆ 3 ข้อ เพื่อให้วิศวกรแนะนำระบบที่เหมาะสมที่สุด
        </p>
      </div>

      <!-- Mobile: horizontal step indicator -->
      <div class="lg:hidden flex items-center mb-8">
        <template v-for="(s, i) in steps" :key="i">
          <div class="flex items-center gap-2">
            <!-- Circle -->
            <div
              class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-colors duration-300"
              :class="i + 1 < step ? 'bg-ink text-white' : i + 1 === step ? 'bg-sun text-white' : 'bg-line text-ink/30'"
            >
              <svg v-if="i + 1 < step" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span v-else>{{ i + 1 }}</span>
            </div>
            <!-- Label (active only) -->
            <span v-if="i + 1 === step" class="text-xs font-semibold text-ink">{{ s.label }}</span>
          </div>
          <!-- Connector line -->
          <div
            v-if="i < steps.length - 1"
            class="flex-1 h-px mx-2 transition-colors duration-300"
            :class="i + 1 < step ? 'bg-ink' : 'bg-line'"
          />
        </template>
      </div>

      <!-- Main layout: Stepper (desktop) + Form -->
      <div class="flex gap-16 max-lg:gap-0 items-start">

        <!-- Vertical Stepper — desktop only -->
        <aside class="hidden lg:flex flex-col w-52 shrink-0 select-none">
          <div v-for="(s, i) in steps" :key="i" class="flex gap-4">
            <!-- Indicator + vertical line -->
            <div class="flex flex-col items-center">
              <div
                class="w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-300"
                :class="i + 1 < step
                  ? 'bg-ink border-ink'
                  : i + 1 === step
                    ? 'bg-sun border-sun'
                    : 'bg-white border-line'"
              >
                <svg v-if="i + 1 < step" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span
                  v-else
                  class="text-xs font-bold transition-colors duration-300"
                  :class="i + 1 === step ? 'text-white' : 'text-ink/25'"
                >{{ i + 1 }}</span>
              </div>
              <!-- Vertical connector -->
              <div
                v-if="i < steps.length - 1"
                class="w-px flex-1 my-1.5 min-h-10 transition-colors duration-300"
                :class="i + 1 < step ? 'bg-ink' : 'bg-line'"
              />
            </div>
            <!-- Step label -->
            <div class="pb-10 pt-1.5">
              <p
                class="text-[11px] font-semibold tracking-widest uppercase mb-0.5 transition-colors duration-300"
                :class="i + 1 === step ? 'text-sun' : 'text-ink/30'"
              >
                STEP {{ i + 1 }}
              </p>
              <p
                class="text-sm font-semibold transition-colors duration-300"
                :class="i + 1 <= step ? 'text-ink' : 'text-ink/35'"
              >
                {{ s.label }}
              </p>
              <p class="text-xs text-ink/40 mt-0.5">{{ s.desc }}</p>
            </div>
          </div>
        </aside>

        <!-- Form area -->
        <div class="flex-1 min-w-0">
          <div class="bg-white rounded-3xl p-10 max-sm:p-6 shadow-sm">

            <Transition
              enter-active-class="animate-hero-in"
              leave-active-class="transition-opacity duration-150"
              leave-to-class="opacity-0"
              mode="out-in"
            >
              <!-- Step 1: Building type -->
              <div v-if="step === 1" key="step1">
                <h2 class="font-display font-bold text-2xl max-sm:text-xl text-ink mb-6">
                  อาคารของคุณคือ?
                </h2>
                <div class="grid grid-cols-2 max-sm:grid-cols-1 gap-3">
                  <button
                    v-for="type in buildingTypes"
                    :key="type"
                    type="button"
                    class="p-4 rounded-2xl border-2 text-left text-sm transition-colors min-h-11"
                    :class="selectedBuilding === type
                      ? 'border-sun bg-sun/5 text-ink font-semibold'
                      : 'border-line text-ink/60 hover:border-ink/20 font-normal'"
                    @click="selectedBuilding = type"
                  >
                    {{ type }}
                  </button>
                </div>
              </div>

              <!-- Step 2: System type -->
              <div v-else-if="step === 2" key="step2">
                <h2 class="font-display font-bold text-2xl max-sm:text-xl text-ink mb-6">
                  ระบบที่สนใจ?
                </h2>
                <div class="flex flex-col gap-3">
                  <button
                    v-for="sys in systemTypes"
                    :key="sys"
                    type="button"
                    class="p-4 rounded-2xl border-2 text-left transition-colors"
                    :class="selectedSystem === sys
                      ? 'border-sun bg-sun/5'
                      : 'border-line hover:border-ink/20'"
                    @click="selectedSystem = sys"
                  >
                    <span class="block text-base font-bold text-ink mb-0.5">{{ sys }}</span>
                    <span class="text-xs text-ink/50 font-normal">
                      <template v-if="sys === 'On-Grid'">เชื่อมต่อการไฟฟ้า ลดค่าไฟตอนกลางวัน</template>
                      <template v-else-if="sys === 'Off-Grid'">ระบบอิสระพร้อมแบตเตอรี่ ไม่ต้องพึ่งการไฟฟ้า</template>
                      <template v-else>เชื่อมการไฟฟ้า + แบตสำรอง ไม่มีไฟดับ</template>
                    </span>
                  </button>
                </div>
              </div>

              <!-- Step 3: Budget -->
              <div v-else-if="step === 3" key="step3">
                <h2 class="font-display font-bold text-2xl max-sm:text-xl text-ink mb-6">
                  งบประมาณโดยประมาณ?
                </h2>
                <div class="flex flex-col gap-3">
                  <button
                    v-for="range in budgetRanges"
                    :key="range"
                    type="button"
                    class="p-4 rounded-2xl border-2 text-left text-sm transition-colors"
                    :class="selectedBudget === range
                      ? 'border-sun bg-sun/5 text-ink font-semibold'
                      : 'border-line text-ink/60 hover:border-ink/20 font-normal'"
                    @click="selectedBudget = range"
                  >
                    {{ range }}
                  </button>
                </div>
              </div>

              <!-- Result: Coming Soon -->
              <div v-else key="result" class="text-center py-10">
                <p class="text-[11px] font-semibold tracking-widest text-sun uppercase mb-5">COMING SOON</p>
                <h2 class="font-display font-bold text-3xl max-sm:text-2xl text-ink mb-3 leading-tight">
                  ระบบวิเคราะห์โซลูชัน<br>กำลังจะมาเร็วๆ นี้
                </h2>
                <p class="text-ink/50 text-sm leading-relaxed max-w-sm mx-auto mb-10">
                  ขอบคุณที่สนใจ! ทีมงานกำลังพัฒนาระบบแนะนำโซลูชันอัตโนมัติ
                  ในระหว่างนี้ติดต่อทีมวิศวกรของเราได้โดยตรง
                </p>
                <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    :href="`tel:${companyInfo.phonePlain}`"
                    class="inline-flex items-center gap-2 bg-ink text-white font-bold text-sm px-8 py-4 rounded-full hover:bg-ink/80 transition-colors min-h-11 w-full sm:w-auto justify-center"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z"/>
                    </svg>
                    {{ companyInfo.phone }}
                  </a>
                  <a
                    href="https://line.me/ti/p/@powerled"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 border border-ink text-ink font-semibold text-sm px-8 py-4 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11 w-full sm:w-auto justify-center"
                  >
                    LINE: @powerled
                  </a>
                </div>
              </div>
            </Transition>

            <!-- Navigation buttons -->
            <div v-if="step <= 3" class="flex gap-3 mt-8 pt-8 border-t border-line">
              <button
                v-if="step > 1"
                type="button"
                class="px-6 py-3 rounded-full border border-line text-sm font-semibold text-ink hover:border-ink transition-colors min-h-11"
                @click="prevStep"
              >
                ย้อนกลับ
              </button>
              <button
                type="button"
                class="flex-1 py-3 rounded-full text-sm font-bold transition-colors min-h-11"
                :class="canNext
                  ? 'bg-ink text-white hover:bg-ink/80'
                  : 'bg-line text-ink/30 cursor-not-allowed'"
                :disabled="!canNext"
                @click="nextStep"
              >
                {{ step === 3 ? 'ดูผลลัพธ์' : 'ถัดไป' }}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  </main>
</template>
