<template>
  <section id="about" class="py-16 max-sm:py-10">
    <div class="max-w-340 mx-auto px-8 max-sm:px-5">
      <div class="grid grid-cols-[5fr_6fr] max-lg:grid-cols-1 gap-20 max-lg:gap-10 max-sm:gap-8 items-center">

        <!-- Left -->
        <div v-reveal.left class="flex flex-col gap-10">
          <h2 class="font-display font-bold text-[64px] max-lg:text-5xl max-sm:text-4xl text-ink leading-tight">
            ยกระดับการใช้งาน
            สู่อนาคตที่ยั่งยืน
          </h2>
          <a
            href="#builder"
            class="inline-flex items-center gap-3 border border-ink text-ink font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11 w-fit"
          >
            ออกแบบระบบของคุณ
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <!-- Right -->
        <div v-reveal.right="0.1" class="flex flex-col gap-5">
          <p class="text-ink/60 leading-relaxed text-[15px]">
            เราเป็นทีมวิศวกรไฟฟ้าและช่างเฉพาะทาง ให้บริการออกแบบและติดตั้งระบบโซล่าเซลล์อย่างครบวงจร
            ตั้งแต่การสำรวจหน้างาน คำนวณขนาดระบบ วางสเปกอุปกรณ์
            ไปจนถึงการติดตั้งและส่งมอบงาน พร้อมการรับประกันคุณภาพตามมาตรฐานสากล
          </p>
          <p class="text-ink/60 leading-relaxed text-[15px]">
            ทีมงานของเราประกอบด้วยวิศวกรไฟฟ้าควบคุมงานประสบการณ์กว่า 10 ปี
            อุปกรณ์ทุกชิ้นผ่านมาตรฐานการไฟฟ้า วางสเปกตามความต้องการและงบประมาณของลูกค้า
            พร้อมให้คำปรึกษาการเลือกซื้อและติดตั้ง รับงานทั่วประเทศ
          </p>
        </div>

      </div>
    </div>
  </section>
</template>
