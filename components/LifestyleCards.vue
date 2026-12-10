<template>
  <section class="py-16 max-sm:py-10">
    <div class="max-w-[1360px] mx-auto px-8 max-sm:px-5">
      <div class="grid grid-cols-2 max-sm:grid-cols-1 gap-6">

        <!-- Card: Home -->
        <div v-reveal class="relative rounded-[28px] overflow-hidden h-160 max-sm:h-96">
          <img
            src="/home-solar-roof.jpg"
            alt="โซล่ารูฟสำหรับบ้านพักอาศัย"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          <div class="absolute inset-0 flex flex-col justify-end p-10 max-sm:p-6">
            <h3 class="font-display font-semibold text-2xl max-sm:text-xl text-white mb-3">โซล่ารูฟสำหรับบ้าน</h3>
            <p class="text-sm text-white/70 leading-relaxed max-w-xs mb-6">
              ออกแบบและติดตั้งระบบโซล่าเซลล์บนหลังคาบ้าน ลดค่าไฟและสร้างพลังงานใช้เอง
            </p>
            <a
              href="#systems"
              class="inline-flex items-center gap-2 border border-white/40 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white hover:text-ink transition-colors w-fit"
            >
              ปรึกษาการติดตั้ง
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Card: Business -->
        <div v-reveal="0.08" class="relative rounded-[28px] overflow-hidden h-160 max-sm:h-96 bg-ink">
          <img
            src="/factory.jpg"
            alt="ระบบโซล่าเซลล์สำหรับธุรกิจและโรงงาน"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          <div class="absolute inset-0 flex flex-col justify-end p-10 max-sm:p-6">
            <h3 class="font-display font-semibold text-2xl max-sm:text-xl text-white mb-3">ระบบสำหรับธุรกิจและโรงงาน</h3>
            <p class="text-sm text-white/70 leading-relaxed max-w-xs mb-6">
              ระบบโซล่าเซลล์ขนาดใหญ่สำหรับสำนักงาน โรงงาน และอาคารพาณิชย์ ประหยัดพลังงานในระดับองค์กร
            </p>
            <a
              href="#systems"
              class="inline-flex items-center gap-2 border border-white/40 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white hover:text-ink transition-colors w-fit"
            >
              ปรึกษาการติดตั้ง
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
