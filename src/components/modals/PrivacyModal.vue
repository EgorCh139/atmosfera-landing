<script setup>
import { X } from 'lucide-vue-next';

defineProps({ isOpen: Boolean });
defineEmits(['close']);
</script>

<template>
  <div
    v-if="isOpen"
    @click.self="$emit('close')"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[80vh] overflow-y-auto">
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
      >
        <X class="w-5 h-5" />
      </button>

      <h3 class="text-xl font-bold text-neutral-900 mb-4">Политика конфиденциальности</h3>
      <div class="space-y-3 text-xs sm:text-sm text-neutral-600 leading-relaxed">
        <p>1. Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта студии дизайна интерьера «Атмосфера».</p>
        <p>2. Оставляя свои контактные данные (имя, номер телефона) в формах обратной связи или квиз-калькуляторе, пользователь даёт согласие на их обработку исключительно в целях расчёта стоимости услуг и обратной связи.</p>
        <p>3. Студия «Атмосфера» обязуется не передавать полученные персональные данные третьим лицам.</p>
      </div>
    </div>
  </div>
</template>