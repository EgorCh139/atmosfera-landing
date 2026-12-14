<script setup>
import { ref } from 'vue';
import { X, Loader2 } from 'lucide-vue-next';
import { sendToTelegram } from '../../services/telegram';

defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(['close', 'submitted']);

const name = ref('');
const phone = ref('');
const isSubmitting = ref(false);
const error = ref('');

const submitForm = async () => {
  error.value = '';
  if (!name.value.trim() || phone.value.replace(/\D/g, '').length < 10) {
    error.value = 'Введите имя и корректный телефон';
    return;
  }

  isSubmitting.value = true;
  try {
    await sendToTelegram({
      source: 'Форма «Заказать звонок»',
      name: name.value.trim(),
      phone: phone.value.trim(),
    });
    name.value = '';
    phone.value = '';
    emit('close');
    emit('submitted');
  } catch {
    error.value = 'Ошибка отправки. Попробуйте снова.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div
    v-if="isOpen"
    @click.self="$emit('close')"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-black cursor-pointer"
      >
        <X class="w-5 h-5" />
      </button>

      <h3 class="text-xl font-bold text-neutral-900">Заказать обратный звонок</h3>
      <p class="text-sm text-neutral-600 mt-2">
        Оставьте контакты — ведущий дизайнер перезвонит в течение 15 минут и ответит на вопросы.
      </p>

      <form @submit.prevent="submitForm" class="mt-6 space-y-4">
        <input
          v-model="name"
          type="text"
          placeholder="Ваше имя"
          required
          class="w-full px-4 py-3.5 rounded-xl bg-[#F9F8F6] border border-black/10 text-sm focus:outline-none focus:border-[#2C4C4E]"
        />
        <input
          v-model="phone"
          type="tel"
          placeholder="+7 (999) 000-00-00"
          required
          class="w-full px-4 py-3.5 rounded-xl bg-[#F9F8F6] border border-black/10 text-sm focus:outline-none focus:border-[#2C4C4E]"
        />

        <p v-if="error" class="text-xs text-red-600">{{ error }}</p>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full py-3.5 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
          <span>{{ isSubmitting ? 'Отправка...' : 'Жду звонка' }}</span>
        </button>
      </form>
    </div>
  </div>
</template>