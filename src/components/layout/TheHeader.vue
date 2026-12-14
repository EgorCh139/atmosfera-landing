<script setup>
import { ref } from 'vue';
import { Menu, X, Phone } from 'lucide-vue-next';

defineEmits(['open-callback']);
const isMobileMenuOpen = ref(false);

const navLinks = [
  { href: '#portfolio', label: 'Проекты' },
  { href: '#steps', label: 'Этапы' },
  { href: '#quiz', label: 'Калькулятор' },
  { href: '#reviews', label: 'Отзывы' },
];
</script>

<template>
  <header class="sticky top-0 z-40 bg-[#F9F8F6]/90 backdrop-blur-md border-b border-black/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <!-- Логотип -->
      <a href="#" class="flex items-center gap-2.5 group">
        <div class="w-9 h-9 rounded-lg bg-[#2C4C4E] text-white flex items-center justify-center font-bold text-lg">
          А
        </div>
        <div>
          <span class="font-bold text-lg tracking-tight block leading-none">АТМОСФЕРА</span>
          <span class="text-[11px] text-neutral-500 tracking-widest uppercase">Студия интерьера</span>
        </div>
      </a>

      <!-- Десктоп навигация -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-neutral-700 hover:text-[#2C4C4E] transition-colors"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Контакты и CTA -->
      <div class="hidden md:flex items-center gap-5">
        <a href="tel:+74951234567" class="text-sm font-semibold hover:text-[#2C4C4E] transition-colors">
          +7 (495) 123-45-67
        </a>
        <button
          @click="$emit('open-callback')"
          class="px-5 py-2.5 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] text-white text-sm font-medium transition-colors cursor-pointer"
        >
          Заказать звонок
        </button>
      </div>

      <!-- Кнопка мобильного меню -->
      <button
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="md:hidden p-2 text-neutral-800"
        aria-label="Меню"
      >
        <X v-if="isMobileMenuOpen" class="w-6 h-6" />
        <Menu v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- Мобильное меню -->
    <div v-if="isMobileMenuOpen" class="md:hidden bg-white border-b border-black/10 px-4 pt-2 pb-6 space-y-4">
      <nav class="flex flex-col gap-3">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          @click="isMobileMenuOpen = false"
          class="py-2 text-base font-medium text-neutral-800 border-b border-neutral-100"
        >
          {{ link.label }}
        </a>
      </nav>
      <div class="pt-2 flex flex-col gap-3">
        <a href="tel:+74951234567" class="flex items-center gap-2 font-semibold text-neutral-900">
          <Phone class="w-4 h-4 text-[#2C4C4E]" />
          +7 (495) 123-45-67
        </a>
        <button
          @click="isMobileMenuOpen = false; $emit('open-callback')"
          class="w-full py-3 rounded-xl bg-[#2C4C4E] text-white font-medium text-sm"
        >
          Заказать звонок
        </button>
      </div>
    </div>
  </header>
</template>