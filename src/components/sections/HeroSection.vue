<script setup>
import { ShieldCheck, Clock, Eye, ArrowRight } from 'lucide-vue-next';

const triggers = [
  {
    icon: ShieldCheck,
    title: 'Гарантия 3 года',
    desc: 'Официальная гарантия на все инженерные и отделочные работы',
  },
  {
    icon: Clock,
    title: 'Соблюдение сроков по договору',
    desc: 'Фиксируем график этапов и платим неустойку за каждый день просрочки',
  },
  {
    icon: Eye,
    title: 'Авторский надзор',
    desc: 'Дизайнер еженедельно контролирует соответствие стройки 3D-проекту',
  },
];
</script>

<template>
  <section class="pt-10 pb-16 md:pt-16 md:pb-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Левая колонка: Текст -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-medium text-neutral-700">
            <span class="w-2 h-2 rounded-full bg-[#2C4C4E]"></span>
            Работаем в Москве и Московской области
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight text-[#1C1C1C]">
            Дизайн-проект и ремонт квартир под ключ с фиксированной сметой в договоре
          </h1>

          <p class="text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed">
            Рассчитайте точную стоимость и сроки за 45 секунд и получите 3 варианта планировки бесплатно
          </p>

          <div class="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#quiz"
              class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] text-white font-semibold transition-all shadow-sm"
            >
              Рассчитать стоимость
              <ArrowRight class="w-4 h-4" />
            </a>
            <a
              href="#portfolio"
              class="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#1C1C1C] font-semibold border border-black/10 transition-colors"
            >
              Смотреть портфолио
            </a>
          </div>
        </div>

        <!-- Правая колонка: Изображение -->
        <div class="lg:col-span-5">
          <div class="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] lg:aspect-[4/4.3]">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
              alt="Современный интерьер гостиной"
              class="w-full h-full object-cover"
            />
            <div class="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-black/5">
              <p class="text-xs text-neutral-500">Реализованный проект</p>
              <p class="font-semibold text-sm text-neutral-900">ЖК «Символ», 78 м² — сдан за 4,5 месяца</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 3 карточки-триггера внизу экрана -->
      <div class="grid md:grid-cols-3 gap-6 mt-12 md:mt-16">
        <div
          v-for="item in triggers"
          :key="item.title"
          class="bg-white p-6 rounded-2xl border border-black/5 shadow-xs flex items-start gap-4"
        >
          <div class="w-11 h-11 rounded-xl bg-[#2C4C4E]/10 text-[#2C4C4E] flex items-center justify-center shrink-0">
            <component :is="item.icon" class="w-5 h-5" />
          </div>
          <div>
            <h3 class="font-bold text-base text-neutral-900">{{ item.title }}</h3>
            <p class="text-sm text-neutral-600 mt-1 leading-relaxed">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>