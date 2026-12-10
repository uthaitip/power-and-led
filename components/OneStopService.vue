<template>
  <section class="bg-white py-16 max-sm:py-10">
    <div class="max-w-340 mx-auto px-8 max-sm:px-5">

      <!-- Header -->
      <div v-reveal class="text-center mb-10">
        <h2 class="font-display font-bold text-4xl max-sm:text-3xl text-ink mb-4">One Stop Service</h2>
        <p class="text-ink/55 text-[15px]">ครบทุกบริการในที่เดียว ตั้งแต่ต้นจนจบ ไม่ต้องวิ่งหาเองแม้แต่ขั้นตอนเดียว</p>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6">
        <div v-reveal="0.0" class="border border-line rounded-2xl p-6 flex flex-col gap-5 text-center">
          <div class="w-14 h-14 max-sm:w-12 max-sm:h-12 bg-soft rounded-full flex items-center justify-center mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/60" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div>
            <p class="font-bold text-[15px] text-ink mb-2 leading-snug">สำรวจหน้างานฟรีและให้คำปรึกษา</p>
            <p class="text-sm text-ink/70 leading-relaxed">ทีมงานลงพื้นที่สำรวจหลังคาและระบบไฟฟ้าก่อนเสนอราคา พร้อมให้คำปรึกษาโดยไม่มีค่าใช้จ่าย</p>
          </div>
        </div>

        <div v-reveal="0.06" class="border border-line rounded-2xl p-6 flex flex-col gap-5 text-center">
          <div class="w-14 h-14 max-sm:w-12 max-sm:h-12 bg-soft rounded-full flex items-center justify-center mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/60" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
            </svg>
          </div>
          <div>
            <p class="font-bold text-[15px] text-ink mb-2 leading-snug">ออกแบบระบบ</p>
            <p class="text-sm text-ink/70 leading-relaxed">ออกแบบระบบให้เหมาะสมกับปริมาณการใช้ไฟและโครงสร้างหลังคา</p>
          </div>
        </div>

        <div v-reveal="0.12" class="border border-line rounded-2xl p-6 flex flex-col gap-5 text-center">
          <div class="w-14 h-14 max-sm:w-12 max-sm:h-12 bg-soft rounded-full flex items-center justify-center mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/60" aria-hidden="true">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <div>
            <p class="font-bold text-[15px] text-ink mb-2 leading-snug">ติดตั้งโดยช่างมืออาชีพ</p>
            <p class="text-sm text-ink/70 leading-relaxed">ทีมช่างผ่านการฝึกอบรมและมีใบอนุญาต ติดตั้งตามมาตรฐาน</p>
          </div>
        </div>

        <div v-reveal="0.18" class="border border-line rounded-2xl p-6 flex flex-col gap-5 text-center">
          <div class="w-14 h-14 max-sm:w-12 max-sm:h-12 bg-soft rounded-full flex items-center justify-center mx-auto">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-ink/60" aria-hidden="true">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
            </svg>
          </div>
          <div>
            <p class="font-bold text-[15px] text-ink mb-2 leading-snug">ดูแลหลังการขาย</p>
            <p class="text-sm text-ink/70 leading-relaxed">ทีม After Sales พร้อมดูแลและแก้ไขปัญหาตลอดอายุสัญญา</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
