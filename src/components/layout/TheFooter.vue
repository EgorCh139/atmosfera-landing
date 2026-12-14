<script setup>
defineEmits(['open-callback', 'open-privacy']);
</script>

<template>
  <footer class="bg-[#1C1C1C] text-white py-12 md:py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
        <div>
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-8 h-8 rounded-lg bg-[#2C4C4E] text-white flex items-center justify-center font-bold">
              А
            </div>
            <span class="font-bold text-lg tracking-tight">АТМОСФЕРА</span>
          </div>
          <p class="text-sm text-neutral-400 max-w-xs leading-relaxed">
            Студия дизайна интерьера и ремонта под ключ. Создаём пространства, в которых хочется жить.
          </p>
        </div>

        <div class="space-y-2 text-sm">
          <p class="font-semibold text-white mb-3">Навигация</p>
          <a href="#portfolio" class="block text-neutral-400 hover:text-white transition-colors">Проекты</a>
          <a href="#steps" class="block text-neutral-400 hover:text-white transition-colors">Этапы работы</a>
          <a href="#quiz" class="block text-neutral-400 hover:text-white transition-colors">Калькулятор стоимости</a>
          <a href="#reviews" class="block text-neutral-400 hover:text-white transition-colors">Отзывы</a>
        </div>

        <div class="space-y-3 text-sm">
          <p class="font-semibold text-white">Контакты</p>
          <a href="tel:+74951234567" class="block text-lg font-bold hover:text-neutral-300">
            +7 (495) 123-45-67
          </a>
          <p class="text-neutral-400">Москва, Пресненская наб., 12, офис 4302</p>
          <button
            @click="$emit('open-callback')"
            class="mt-2 px-5 py-2.5 rounded-xl bg-[#2C4C4E] hover:bg-[#375f61] text-white font-medium transition-colors cursor-pointer"
          >
            Заказать звонок
          </button>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>© {{ new Date().getFullYear() }} Студия дизайна интерьера «Атмосфера». Все права защищены.</p>
        <button @click="$emit('open-privacy')" class="hover:text-neutral-300 underline cursor-pointer">
          Политика конфиденциальности
        </button>
      </div>
    </div>
  </footer>
</template>