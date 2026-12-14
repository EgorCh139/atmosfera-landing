<script setup>
import { CheckCircle2, X } from 'lucide-vue-next';

defineProps({ isOpen: Boolean });
defineEmits(['close']);
</script>

<template>
  <div
    v-if="isOpen"
    @click.self="$emit('close')"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-8 text-center relative shadow-2xl space-y-4">
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
      >
        <X class="w-5 h-5" />
      </button>

      <div class="w-16 h-16 rounded-full bg-[#2C4C4E]/10 text-[#2C4C4E] flex items-center justify-center mx-auto">
        <CheckCircle2 class="w-9 h-9" />
      </div>

      <h3 class="text-2xl font-bold text-neutral-900">Заявка принята!</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Спасибо за обращение в студию «Атмосфера». Мы уже получили данные и свяжемся с вами в ближайшее время.
      </p>

      <button
        @click="$emit('close')"
        class="w-full py-3.5 rounded-xl bg-[#2C4C4E] text-white font-semibold text-sm hover:bg-[#213A3C] transition-colors cursor-pointer"
      >
        Вернуться на сайт
      </button>
    </div>
  </div>
</template>