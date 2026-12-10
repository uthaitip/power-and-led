<script setup lang="ts">
useSeoMeta({
  title: 'ผลงาน — Power LED Engineering',
  description: 'ผลงานการติดตั้งโซล่าเซลล์ครบวงจรทั่วประเทศ บ้านพักอาศัย สำนักงาน โรงงาน โดยทีมวิศวกรมืออาชีพ',
})

const filters = ['ทั้งหมด', 'บ้านพักอาศัย', 'สำนักงาน', 'โรงงาน', 'พื้นที่ห่างไกล']
const activeFilter = ref('ทั้งหมด')

const cases = [
  { id: 1, name: 'บ้านพักอาศัย จ.เชียงใหม่', category: 'บ้านพักอาศัย', size: '10 kW', system: 'On-Grid', year: '2567', image: '/performance/6-.png' },
  { id: 2, name: 'โรงงานอุตสาหกรรม จ.ระยอง', category: 'โรงงาน', size: '100 kW', system: 'On-Grid', year: '2567', image: '/performance/8-.png' },
]

const filtered = computed(() =>
  activeFilter.value === 'ทั้งหมด'
    ? cases
    : cases.filter(c => c.category === activeFilter.value)
)
</script>

<template>
  <main class="bg-white">

    <!-- Hero -->
    <section class="bg-ink py-28 max-sm:py-14">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-5">OUR WORK</p>
        <h1 v-reveal="0.1" class="font-display font-bold text-6xl max-lg:text-5xl max-sm:text-3xl text-white leading-tight mb-6 max-w-3xl">
          ผลงานที่เราภาคภูมิใจ
        </h1>
        <p v-reveal="0.2" class="text-white/55 text-[15px] leading-relaxed max-w-xl">
          โครงการติดตั้งโซล่าเซลล์กว่า 500 โครงการทั่วประเทศ
          ทั้งบ้านพักอาศัย สำนักงาน โรงงาน และพื้นที่ห่างไกล
        </p>
      </div>
    </section>

    <!-- Filter + Grid -->
    <section class="py-20 max-sm:py-14">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">

        <!-- Filter tabs -->
        <div v-reveal class="flex flex-wrap gap-2 mb-12">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="px-5 py-2 rounded-full text-[15px] font-normal transition-colors"
            :class="activeFilter === f
              ? 'bg-ink text-white'
              : 'bg-soft text-ink/60 hover:text-ink'"
            @click="activeFilter = f"
          >
            {{ f }}
          </button>
        </div>

        <!-- Cases grid -->
        <div class="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6">
          <div
            v-for="(item, i) in filtered"
            :key="item.id"
            v-reveal="i * 0.07"
            class="group border border-line rounded-3xl overflow-hidden hover:shadow-md transition-shadow"
          >
            <!-- Image -->
            <div class="h-56 max-sm:h-44 overflow-hidden">
              <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
            </div>
            <!-- Info -->
            <div class="p-6 max-sm:p-4">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-[11px] font-semibold tracking-widest text-ink/40 uppercase">{{ item.system }}</span>
                <span class="text-ink/20">·</span>
                <span class="text-[11px] text-ink/40">{{ item.year }}</span>
              </div>
              <h3 class="font-display font-bold text-base text-ink leading-snug mb-2">{{ item.name }}</h3>
              <p class="text-sm text-ink/50">ขนาดระบบ {{ item.size }}</p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 max-sm:py-14 bg-soft">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5 text-center">
        <h2 v-reveal class="font-display font-bold text-4xl max-sm:text-3xl text-ink mb-4">
          สนใจติดตั้งโซล่าเซลล์?
        </h2>
        <p v-reveal="0.1" class="text-ink/55 text-[15px] mb-10">
          ทีมวิศวกรของเราพร้อมให้คำปรึกษาฟรี ไม่มีค่าใช้จ่าย
        </p>
        <div v-reveal="0.2" class="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="tel:0954767158"
            class="inline-flex items-center gap-2 bg-ink text-white font-bold text-sm px-10 py-4 rounded-full hover:bg-ink/80 transition-colors min-h-11"
          >
            โทร 095-476-7158
          </a>
          <a
            href="/about"
            class="inline-flex items-center gap-2 border border-ink text-ink font-semibold text-sm px-10 py-4 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11"
          >
            เกี่ยวกับเรา
          </a>
        </div>
      </div>
    </section>

  </main>
</template>
