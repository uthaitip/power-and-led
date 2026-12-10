<script setup lang="ts">
import { companyInfo } from '~/data/site'

useSeoMeta({
  title: 'เกี่ยวกับเรา — Power LED Engineering',
  description: 'บริษัท พาวเวอร์ แอลอีดี เอ็นจิเนียริ่ง จำกัด ทีมวิศวกรไฟฟ้าเฉพาะทางประสบการณ์กว่า 10 ปี รับติดตั้งโซล่าเซลล์ครบวงจรทั่วประเทศ',
})

const stats = [
  { number: '10+', label: 'ปีประสบการณ์' },
  { number: '500+', label: 'โครงการที่ผ่านมา' },
  { number: '100%', label: 'ผ่านมาตรฐานการไฟฟ้า' },
  { number: '24/7', label: 'ทีม After Sales' },
]

const values = [
  {
    title: 'คุณภาพมาตรฐานสากล',
    desc: 'อุปกรณ์ทุกชิ้นผ่านการรับรองมาตรฐานการไฟฟ้า การติดตั้งทุกโครงการควบคุมโดยวิศวกรไฟฟ้าที่มีใบอนุญาต',
  },
  {
    title: 'ครบวงจรในที่เดียว',
    desc: 'ตั้งแต่สำรวจหน้างาน ออกแบบระบบ ขออนุญาตขนานไฟ ติดตั้ง จนถึงดูแลหลังการขาย ไม่ต้องวิ่งหาหลายเจ้า',
  },
  {
    title: 'โปร่งใสและซื่อตรง',
    desc: 'เสนอราคาชัดเจน ไม่มีค่าใช้จ่ายแอบแฝง ให้คำปรึกษาตามความเป็นจริง ไม่บิดเบือนข้อมูลเพื่อการขาย',
  },
  {
    title: 'รับงานทั่วประเทศ',
    desc: 'ทีมงานพร้อมลงพื้นที่ทั่วประเทศ ทั้งบ้านพักอาศัย สำนักงาน โรงงาน และพื้นที่ห่างไกล',
  },
]
</script>

<template>
  <main class="bg-white">

    <!-- Hero -->
    <section class="bg-ink py-28 max-sm:py-20">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-5">ABOUT US</p>
        <h1 v-reveal="0.1" class="font-display font-bold text-6xl max-lg:text-5xl max-sm:text-3xl text-white leading-tight mb-6 max-w-3xl">
          สร้างอนาคตพลังงานสะอาด<br>ที่คุณวางใจได้
        </h1>
        <p v-reveal="0.2" class="text-white/55 text-[15px] leading-relaxed max-w-xl">
          บริการติดตั้งโซล่าเซลล์ทุกประเภท ได้แก่ บ้าน โรงงาน ออฟฟิศ โรงพยาบาล มหาวิทยาลัย
          และสวนไฟถนน ควบคุมงานโดยทีมวิศวกรมืออาชีพ
        </p>
      </div>
    </section>

    <!-- Stats -->
    <section class="border-b border-line">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <div class="grid grid-cols-4 max-sm:grid-cols-2">
          <div
            v-for="(stat, i) in stats"
            :key="stat.label"
            v-reveal="i * 0.1"
            class="py-12 max-sm:py-8 text-center border-r border-line last:border-0 max-sm:odd:border-r max-sm:even:border-0"
          >
            <p class="font-display font-bold text-5xl max-sm:text-4xl text-ink mb-2">{{ stat.number }}</p>
            <p class="text-sm text-ink/50">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Office -->
    <section class="py-28 max-sm:py-16 bg-soft">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <div class="grid grid-cols-2 max-lg:grid-cols-1 gap-20 max-lg:gap-10 max-sm:gap-8 items-start">

          <!-- Info -->
          <div>
            <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-5">OUR OFFICE</p>
            <h2 v-reveal="0.1" class="font-display font-bold text-4xl max-sm:text-3xl text-ink leading-tight mb-10">
              สำนักงานของเรา
            </h2>

            <div class="flex flex-col gap-7">
              <div v-reveal="0.2" class="flex gap-4">
                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/50" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-ink/40 uppercase tracking-widest mb-1">ที่อยู่</p>
                  <p class="text-sm text-ink/70 leading-relaxed">{{ companyInfo.address }}</p>
                </div>
              </div>

              <div v-reveal="0.25" class="flex gap-4">
                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/50" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.84a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-ink/40 uppercase tracking-widest mb-1">โทรศัพท์</p>
                  <a :href="`tel:${companyInfo.phonePlain}`" class="text-sm text-ink/70 hover:text-ink transition-colors">{{ companyInfo.phone }}</a>
                </div>
              </div>

              <div v-reveal="0.3" class="flex gap-4">
                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/50" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-ink/40 uppercase tracking-widest mb-1">อีเมล</p>
                  <a :href="`mailto:${companyInfo.email}`" class="text-sm text-ink/70 hover:text-ink transition-colors">{{ companyInfo.email }}</a>
                </div>
              </div>

              <div v-reveal="0.35" class="flex gap-4">
                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/50" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-ink/40 uppercase tracking-widest mb-1">เวลาทำการ</p>
                  <p class="text-sm text-ink/70">จันทร์ – เสาร์ 08:00 – 17:00 น.</p>
                </div>
              </div>

              <div v-reveal="0.4" class="flex gap-4">
                <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="text-ink/50" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 5.92 2 10.72c0 3.1 1.74 5.83 4.37 7.48-.19.7-.7 2.55-.8 2.95-.12.5.18.49.38.36.16-.11 2.1-1.42 2.95-2 .99.14 2 .21 3.1.21 5.52 0 10-3.92 10-8.72S17.52 2 12 2z" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-ink/40 uppercase tracking-widest mb-1">LINE</p>
                  <a :href="`https://line.me/ti/p/${companyInfo.line}`" target="_blank" class="text-sm text-ink/70 hover:text-ink transition-colors">{{ companyInfo.line }}</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div v-reveal.right class="flex flex-col gap-3">
            <div class="rounded-3xl max-sm:rounded-2xl overflow-hidden h-96 max-sm:h-72 border border-line max-sm:-mx-5 max-sm:border-x-0">
              <iframe
                :src="companyInfo.mapEmbed"
                class="w-full h-full border-0"
                width="100%"
                height="100%"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="แผนที่สำนักงาน Power LED Engineering"
              />
            </div>
            <a
              :href="companyInfo.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-ink/50 hover:text-ink transition-colors text-center"
            >
              เปิดใน Google Maps →
            </a>
          </div>

        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="py-28 max-sm:py-16">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <div class="grid grid-cols-2 max-lg:grid-cols-1 gap-20 max-lg:gap-10 max-sm:gap-8 items-center">
          <div>
            <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-5">OUR MISSION</p>
            <h2 v-reveal="0.1" class="font-display font-bold text-4xl max-sm:text-3xl text-ink leading-tight mb-6">
              เราเชื่อว่าพลังงานสะอาด<br>ควรเข้าถึงได้ทุกคน
            </h2>
            <p v-reveal="0.2" class="text-ink/60 text-[15px] leading-relaxed mb-4">
              รับติดตั้งและให้คำปรึกษาเกี่ยวกับระบบโซลาร์เซลล์ มีการคำนวณขนาดการติดตั้งโซล่าเซลล์
              รวมถึงบริการติดตั้งโซลาร์เซลล์บนหลังคาหรือโซลาร์รูฟ
              ลูกค้าสามารถกำหนดสเปคและราคาได้ด้วยตัวเองตามความเหมาะสม
            </p>
            <p v-reveal="0.3" class="text-ink/60 text-[15px] leading-relaxed mb-4">
              ทางเราใช้อุปกรณ์ได้มาตรฐานคุณภาพสูงตามมาตรฐานของการไฟฟ้า
              ยินดีให้คำปรึกษาวิธีเลือกซื้อ Solar Cell และวิธีติดตั้งโซลาร์เซลล์
              ใช้วัสดุด้วยราคาเป็นกันเอง
            </p>
            <p v-reveal="0.4" class="text-ink/60 text-[15px] leading-relaxed">
              เราพร้อมให้คำปรึกษาด้านประหยัดพลังงานกับทุกธุรกิจและองค์กร
              ไม่ว่าจะเป็นภาครัฐหรือเอกชน เพื่อช่วยให้คุณประหยัดต้นทุนค่าใช้จ่าย
              และคืนทุนได้อย่างรวดเร็ว บริการติดตั้งแผงโซล่าเซลล์ทั่วประเทศ
            </p>
          </div>
          <div v-reveal.right class="rounded-3xl overflow-hidden h-96 max-sm:h-64">
            <img
              src="/company.png"
              alt="ทีมงาน Power LED Engineering"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-24 max-sm:py-16 bg-soft">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <div class="text-center mb-16 max-sm:mb-8">
          <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-4">OUR VALUES</p>
          <h2 v-reveal="0.1" class="font-display font-bold text-4xl max-sm:text-3xl text-ink">สิ่งที่เราให้ความสำคัญ</h2>
        </div>
        <div class="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6">
          <div
            v-for="(val, i) in values"
            :key="val.title"
            v-reveal="i * 0.1"
            class="bg-white rounded-3xl p-8 max-sm:p-5"
          >
            <h3 class="font-display font-bold text-xl text-ink mb-3">{{ val.title }}</h3>
            <p class="text-ink/60 text-sm leading-relaxed">{{ val.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-24 max-sm:py-16">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5 text-center">
        <h2 v-reveal class="font-display font-bold text-4xl max-sm:text-3xl text-ink mb-4">
          พร้อมเริ่มต้นแล้วใช่ไหม?
        </h2>
        <p v-reveal="0.1" class="text-ink/55 text-[15px] mb-10">
          ทีมวิศวกรของเราพร้อมให้คำปรึกษาฟรี ไม่มีค่าใช้จ่าย
        </p>
        <div v-reveal="0.2" class="flex items-center justify-center gap-4 flex-wrap">
          <a
            :href="`tel:${companyInfo.phonePlain}`"
            class="inline-flex items-center gap-2 bg-ink text-white font-bold text-sm px-10 py-4 rounded-full hover:bg-ink/80 transition-colors min-h-11"
          >
            โทร {{ companyInfo.phone }}
          </a>
          <a
            :href="companyInfo.facebook"
            target="_blank"
            class="inline-flex items-center gap-2 border border-ink text-ink font-semibold text-sm px-10 py-4 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11"
          >
            Facebook
          </a>
        </div>
      </div>
    </section>

  </main>
</template>
