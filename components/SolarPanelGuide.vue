<script setup lang="ts">
import { ref } from 'vue'

const panels = [
  {
    id: 1,
    badge: 'แนะนำ • ประสิทธิภาพสูงสุด',
    badgeStyle: 'bg-sun text-white',
    name: 'Monocrystalline Silicon Solar Cells',
    nameTh: 'แผงโซล่าเซลล์ชนิด โมโนคริสตัลไลน์ (mono-Si)',
    image: '/products/Monocrystalline Silicon Solar Cells.jpg',
    bullets: [
      'ทำจากผลึกซิลิคอนเชิงเดี่ยว บริสุทธิ์สูง (Czochralski process)',
      'จุดสังเกต: เซลล์สีเข้ม สี่เหลี่ยมตัดมุมทั้ง 4 มุม',
      'ประสิทธิภาพสูงสุด ผลิตไฟได้ดีแม้พื้นที่จำกัด คุ้มค่าระยะยาว',
    ],
    dark: true,
    modal: {
      title: 'Monocrystalline Silicon Solar Cells',
      body: 'แผงโซล่าเซลล์ชนิดโมโนคริสตัลไลน์ผลิตจากผลึกซิลิคอนบริสุทธิ์สูงผ่านกระบวนการ Czochralski ทำให้มีประสิทธิภาพการแปลงพลังงานสูงสุดในบรรดาแผงโซล่าเซลล์ทั้ง 3 ประเภท เหมาะสำหรับพื้นที่ติดตั้งจำกัด และคุ้มค่าสูงในระยะยาว แม้ต้นทุนเริ่มต้นสูงกว่า ก็ตามด้วยอายุการใช้งานที่ยาวนานและประสิทธิภาพที่สม่ำเสมอ',
    },
  },
  {
    id: 2,
    badge: 'คุ้มค่า • ราคาประหยัด',
    badgeStyle: 'bg-soft text-ink/60',
    name: 'Polycrystalline Silicon Solar Cells',
    nameTh: 'แผงโซล่าเซลล์ชนิด โพลีคริสตัลไลน์ (poly-Si)',
    image: '/products/Polycrystalline Silicon Solar Cells.png',
    bullets: [
      'ทำจากผลึกซิลิคอนหลอมเทลงแม่พิมพ์สี่เหลี่ยม',
      'จุดสังเกต: เซลล์สีน้ำเงินฟ้า สี่เหลี่ยมจัตุรัสเต็มแผ่น ไม่ตัดมุม',
      'เทคโนโลยีคุ้มราคา ต้นทุนต่ำ เหมาะสำหรับงบประมาณจำกัด',
    ],
    dark: false,
    modal: {
      title: 'Polycrystalline Silicon Solar Cells',
      body: 'แผงโซล่าเซลล์ชนิดโพลีคริสตัลไลน์ผลิตจากซิลิคอนหลายผลึกที่หลอมรวมกัน ทำให้กระบวนการผลิตง่ายและต้นทุนต่ำกว่า ประสิทธิภาพอยู่ในระดับปานกลาง 15-17% เหมาะสำหรับผู้ที่มีพื้นที่ติดตั้งเพียงพอและต้องการลดต้นทุนเริ่มต้น',
    },
  },
  {
    id: 3,
    badge: 'เฉพาะทาง • น้ำหนักเบา',
    badgeStyle: 'bg-ink/10 text-ink/60',
    name: 'Thin Film Solar Cells',
    nameTh: 'แผงโซล่าเซลล์ชนิด ฟิล์มบาง / อะมอร์ฟัส (TFSC)',
    image: '/products/Thin Film Solar Cells.png',
    bullets: [
      'สารแปลงพลังงานฉาบเป็นชั้นฟิล์มบาง (a-Si, CdTe, CIGS)',
      'จุดสังเกต: แผ่นเรียบเนียน สีเข้มสม่ำเสมอ ไม่มีรอยต่อเซลล์',
      'น้ำหนักเบา ยืดหยุ่นได้ดี ประสิทธิภาพเฉลี่ย 7-13%',
    ],
    dark: false,
    modal: {
      title: 'Thin Film Solar Cells',
      body: 'แผงโซล่าเซลล์ฟิล์มบางผลิตโดยการฉาบสารแปลงพลังงานเป็นชั้นบางๆ บนพื้นผิว ทำให้มีน้ำหนักเบาและยืดหยุ่นได้ดี เหมาะสำหรับพื้นผิวโค้งหรือโครงสร้างที่รับน้ำหนักได้จำกัด แม้ประสิทธิภาพจะต่ำกว่าแบบอื่น แต่ทนทานต่ออุณหภูมิสูงและแสงกระจายได้ดี',
    },
  },
]

const activeModal = ref<null | typeof panels[0]>(null)
</script>

<template>
  <section class="bg-white py-16 max-sm:py-10">
    <div class="max-w-340 mx-auto px-8 max-sm:px-5">

      <!-- Header -->
      <div v-reveal class="grid grid-cols-2 max-md:grid-cols-1 gap-12 max-sm:gap-6 mb-10">
        <div>
<h2 class="font-display font-bold text-4xl max-sm:text-3xl text-ink leading-tight">
            เลือกแผงโซล่าเซลล์แบบไหนดี?<br>ให้คุ้มค่าและเหมาะกับคุณที่สุด
          </h2>
        </div>
        <div class="flex items-center">
          <p class="text-ink/60 text-[15px] leading-relaxed">
            แผงโซล่าเซลล์แต่ละประเภทมีคุณสมบัติและจุดเด่นที่แตกต่างกัน
            การเลือกให้เหมาะกับพื้นที่ติดตั้ง วัตถุประสงค์การใช้งาน
            และงบประมาณ จะช่วยให้คุณได้รับผลตอบแทนการลงทุนที่ดีที่สุด
          </p>
        </div>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-3 max-lg:grid-cols-1 gap-6 mb-10">
        <div
          v-for="(panel, i) in panels"
          :key="panel.id"
          v-reveal="i * 0.06"
          class="rounded-3xl overflow-hidden flex flex-col bg-white border border-line"
        >
          <!-- Image -->
          <div class="bg-white flex items-center justify-center p-4">
            <img
              :src="panel.image"
              :alt="panel.name"
              class="w-full object-contain max-h-52"
            />
          </div>

          <!-- Content -->
          <div class="p-6 flex flex-col flex-1">
<p class="font-bold text-sm mb-1 text-ink">{{ panel.name }}</p>
            <p class="text-xs mb-5 text-ink/50">{{ panel.nameTh }}</p>
            <div class="flex-1" />
            <span class="text-xs text-left text-ink/30 cursor-default select-none">
              ดูรายละเอียดเพิ่มเติม →
            </span>
          </div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div v-reveal class="flex items-center justify-between gap-8 max-md:flex-col max-md:text-center">
        <div>
          <p class="font-display font-bold text-xl text-ink mb-2 leading-snug">
            ยังไม่แน่ใจว่าหลังคาบ้านหรือธุรกิจของคุณเหมาะกับแผงแบบไหน?
          </p>
          <p class="text-ink/55 text-sm">
            ทีมวิศวกร POWER LED พร้อมช่วยประเมินและเลือกสเปกที่คุ้มค่าที่สุดให้คุณฟรี
          </p>
        </div>
        <a
          href="#contact"
          class="shrink-0 inline-flex items-center gap-3 border border-ink text-ink font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11 whitespace-nowrap"
        >
          ปรึกษาวิศวกรฟรี
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>

    </div>
  </section>

  <!-- Modal -->
  <Transition
    enter-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="activeModal"
      class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4"
      @click.self="activeModal = null"
    >
      <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
        <img
          :src="activeModal.image"
          :alt="activeModal.name"
          class="w-full max-h-56 object-contain bg-white p-4"
        />
        <div class="p-8">
          <p class="font-bold text-lg text-ink mb-1">{{ activeModal.modal.title }}</p>
          <p class="text-xs text-ink/40 mb-5">{{ activeModal.nameTh }}</p>
          <p class="text-sm text-ink/70 leading-relaxed mb-8">{{ activeModal.modal.body }}</p>
          <button
            type="button"
            class="w-full py-3 rounded-full bg-ink text-white font-bold text-sm hover:bg-ink/80 transition-colors min-h-11"
            @click="activeModal = null"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
