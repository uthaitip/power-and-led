<script setup lang="ts">
useSeoMeta({
  title: 'ข่าวสาร — Power LED Engineering',
  description: 'ข่าวสาร บทความ และความรู้เกี่ยวกับพลังงานสะอาด โซล่าเซลล์ และเทคโนโลยีพลังงานแสงอาทิตย์',
})

const categories = ['ทั้งหมด', 'ข่าวบริษัท', 'ความรู้โซล่าเซลล์', 'โปรโมชั่น']
const activeCategory = ref('ทั้งหมด')

const articles = [
  {
    id: 1,
    category: 'ความรู้โซล่าเซลล์',
    title: 'On-Grid vs Off-Grid vs Hybrid เลือกระบบไหนดี?',
    desc: 'เปรียบเทียบระบบโซล่าเซลล์ทั้ง 3 แบบ ข้อดีข้อเสีย และเหมาะกับการใช้งานแบบไหน',
    date: '10 ธ.ค. 2567',
  },
]

const filtered = computed(() =>
  activeCategory.value === 'ทั้งหมด'
    ? articles
    : articles.filter(a => a.category === activeCategory.value)
)
</script>

<template>
  <main class="bg-white">

    <!-- Hero -->
    <section class="bg-ink py-28 max-sm:py-14">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">
        <p v-reveal class="text-xs font-semibold tracking-widest text-sun uppercase mb-5">NEWS & ARTICLES</p>
        <h1 v-reveal="0.1" class="font-display font-bold text-6xl max-lg:text-5xl max-sm:text-3xl text-white leading-tight mb-6 max-w-3xl">
          ข่าวสารและบทความ
        </h1>
        <p v-reveal="0.2" class="text-white/55 text-[15px] leading-relaxed max-w-xl">
          ความรู้เกี่ยวกับพลังงานสะอาด เทคโนโลยีโซล่าเซลล์
          และข่าวสารล่าสุดจาก Power LED Engineering
        </p>
      </div>
    </section>

    <!-- Articles -->
    <section class="py-20 max-sm:py-14">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5">

        <!-- Filter tabs -->
        <div v-reveal class="flex flex-wrap gap-2 mb-12">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-5 py-2 rounded-full text-[15px] font-normal transition-colors"
            :class="activeCategory === cat
              ? 'bg-ink text-white'
              : 'bg-soft text-ink/60 hover:text-ink'"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Articles grid -->
        <div class="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6">
          <a
            v-for="(article, i) in filtered"
            :key="article.id"
            href="#"
            v-reveal="i * 0.07"
            class="group border border-line rounded-3xl overflow-hidden hover:shadow-md transition-shadow"
          >
            <!-- Image -->
            <div class="h-48 max-sm:h-40 overflow-hidden">
              <img src="/picture-info.jpg" alt="ภาพบทความ" class="w-full h-full object-cover" />
            </div>
            <!-- Content -->
            <div class="p-6 max-sm:p-4">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-[11px] font-semibold tracking-widest text-ink/40 uppercase">{{ article.category }}</span>
                <span class="text-ink/20">·</span>
                <span class="text-[11px] text-ink/40">{{ article.date }}</span>
              </div>
              <h3 class="font-display font-bold text-base text-ink leading-snug mb-2 group-hover:text-ink/70 transition-colors">
                {{ article.title }}
              </h3>
              <p class="text-sm text-ink/50 leading-relaxed">{{ article.desc }}</p>
            </div>
          </a>
        </div>

      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 max-sm:py-14 bg-soft">
      <div class="max-w-340 mx-auto px-8 max-sm:px-5 text-center">
        <h2 v-reveal class="font-display font-bold text-4xl max-sm:text-3xl text-ink mb-4">
          มีคำถามเพิ่มเติม?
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
            href="/cases"
            class="inline-flex items-center gap-2 border border-ink text-ink font-semibold text-sm px-10 py-4 rounded-full hover:bg-ink hover:text-white transition-colors min-h-11"
          >
            ดูผลงาน
          </a>
        </div>
      </div>
    </section>

  </main>
</template>
