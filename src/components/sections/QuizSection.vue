<script setup>
import { ref, computed } from 'vue';
import { quizConfig } from '../../data/mockData';
import { sendToTelegram } from '../../services/telegram';
import {
  Square,
  Sun,
  Crown,
  Building2,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-vue-next';

const emit = defineEmits(['submitted']);

const iconMap = { Square, Sun, Crown, Building2 };

// Текущий шаг (1..4 — вопросы, 5 — финал с ценой и формой)
const currentStep = ref(1);
const totalSteps = 4;

// Состояние ответов пользователя
const answers = ref({
  objectType: quizConfig.objectTypes[0], // Новостройка по умолчанию
  area: 65,
  style: quizConfig.styles[0], // Минимализм
  serviceType: quizConfig.serviceTypes[1], // Ремонт под ключ
});

// Данные формы на финальном экране
const clientName = ref('');
const clientPhone = ref('');
const isSubmitting = ref(false);
const errorMessage = ref('');

// Динамический расчёт вилки стоимости (±10% от базовой формулы)
const priceRange = computed(() => {
  const base =
    answers.value.area *
    answers.value.serviceType.baseRate *
    answers.value.objectType.coeff;

  const minPrice = Math.round((base * 0.9) / 1000) * 1000;
  const maxPrice = Math.round((base * 1.1) / 1000) * 1000;

  return `${minPrice.toLocaleString('ru-RU')} — ${maxPrice.toLocaleString('ru-RU')} ₽`;
});

const progressPercent = computed(() => {
  if (currentStep.value > totalSteps) return 100;
  return Math.round((currentStep.value / totalSteps) * 100);
});

const nextStep = () => {
  if (currentStep.value <= totalSteps) {
    currentStep.value++;
  }
};

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const handleSubmit = async () => {
  errorMessage.value = '';

  if (!clientName.value.trim() || clientPhone.value.replace(/\D/g, '').length < 10) {
    errorMessage.value = 'Пожалуйста, введите имя и корректный номер телефона';
    return;
  }

  isSubmitting.value = true;
  try {
    await sendToTelegram({
      source: 'Квиз-калькулятор на сайте',
      name: clientName.value.trim(),
      phone: clientPhone.value.trim(),
      quizDetails: {
        objectType: answers.value.objectType.label,
        area: answers.value.area,
        style: answers.value.style.label,
        serviceType: answers.value.serviceType.label,
        estimatedPrice: priceRange.value,
      },
    });

    // Сброс и показ модального окна благодарности
    clientName.value = '';
    clientPhone.value = '';
    currentStep.value = 1;
    emit('submitted');
  } catch (err) {
    errorMessage.value = 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section id="quiz" class="py-16 md:py-24">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <span class="text-xs font-bold uppercase tracking-widest text-[#2C4C4E]">Онлайн-расчёт</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
          Рассчитайте стоимость вашего проекта за 45 секунд
        </h2>
        <p class="text-neutral-600 mt-3 text-sm sm:text-base">
          Ответьте на 4 вопроса — система рассчитает ориентировочную смету, а мы подготовим 3 варианта планировки
        </p>
      </div>

      <!-- Карточка квиза -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-black/5">
        <!-- Прогресс-бар -->
        <div class="mb-8">
          <div class="flex justify-between text-xs font-medium text-neutral-500 mb-2">
            <span v-if="currentStep <= totalSteps">Шаг {{ currentStep }} из {{ totalSteps }}</span>
            <span v-else class="text-[#2C4C4E] font-semibold">Расчёт готов</span>
            <span>{{ progressPercent }}%</span>
          </div>
          <div class="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-[#2C4C4E] transition-all duration-300 rounded-full"
              :style="{ width: `${progressPercent}%` }"
            ></div>
          </div>
        </div>

        <!-- ШАГ 1: Тип объекта -->
        <div v-if="currentStep === 1" class="space-y-6">
          <h3 class="text-xl font-bold">1. Какой у вас объект?</h3>
          <div class="grid sm:grid-cols-3 gap-4">
            <button
              v-for="item in quizConfig.objectTypes"
              :key="item.id"
              type="button"
              @click="answers.objectType = item"
              :class="[
                'p-5 rounded-2xl border-2 text-left transition-all cursor-pointer',
                answers.objectType.id === item.id
                  ? 'border-[#2C4C4E] bg-[#2C4C4E]/5'
                  : 'border-neutral-100 hover:border-neutral-300',
              ]"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-base text-neutral-900">{{ item.label }}</span>
                <CheckCircle2
                  v-if="answers.objectType.id === item.id"
                  class="w-5 h-5 text-[#2C4C4E]"
                />
              </div>
              <p class="text-xs text-neutral-500">Коэффициент сложности: ×{{ item.coeff }}</p>
            </button>
          </div>
        </div>

        <!-- ШАГ 2: Площадь помещения -->
        <div v-if="currentStep === 2" class="space-y-6">
          <h3 class="text-xl font-bold">2. Укажите общую площадь помещения</h3>
          <div class="p-6 sm:p-8 rounded-2xl bg-[#F9F8F6] space-y-6">
            <div class="flex items-baseline justify-between">
              <span class="text-sm text-neutral-600">Выбранная площадь:</span>
              <span class="text-3xl sm:text-4xl font-bold text-[#2C4C4E]">
                {{ answers.area }} м²
              </span>
            </div>

            <input
              v-model.number="answers.area"
              type="range"
              min="30"
              max="200"
              step="1"
              class="w-full accent-[#2C4C4E] h-2 bg-neutral-200 rounded-lg cursor-pointer"
            />

            <div class="flex justify-between text-xs text-neutral-400 font-medium">
              <span>30 м²</span>
              <span>100 м²</span>
              <span>200 м²</span>
            </div>
          </div>
        </div>

        <!-- ШАГ 3: Стиль интерьера -->
        <div v-if="currentStep === 3" class="space-y-6">
          <h3 class="text-xl font-bold">3. Какой стиль интерьера вам ближе?</h3>
          <div class="grid sm:grid-cols-2 gap-4">
            <button
              v-for="style in quizConfig.styles"
              :key="style.id"
              type="button"
              @click="answers.style = style"
              :class="[
                'p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 cursor-pointer',
                answers.style.id === style.id
                  ? 'border-[#2C4C4E] bg-[#2C4C4E]/5'
                  : 'border-neutral-100 hover:border-neutral-300',
              ]"
            >
              <div class="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#2C4C4E] shrink-0">
                <component :is="iconMap[style.icon]" class="w-5 h-5" />
              </div>
              <div>
                <span class="font-bold text-base text-neutral-900 block">{{ style.label }}</span>
                <span class="text-xs text-neutral-500 mt-1 block leading-relaxed">{{ style.desc }}</span>
              </div>
            </button>
          </div>
        </div>

        <!-- ШАГ 4: Формат работ -->
        <div v-if="currentStep === 4" class="space-y-6">
          <h3 class="text-xl font-bold">4. Какие работы планируете?</h3>
          <div class="grid sm:grid-cols-2 gap-4">
            <button
              v-for="service in quizConfig.serviceTypes"
              :key="service.id"
              type="button"
              @click="answers.serviceType = service"
              :class="[
                'p-6 rounded-2xl border-2 text-left transition-all cursor-pointer',
                answers.serviceType.id === service.id
                  ? 'border-[#2C4C4E] bg-[#2C4C4E]/5'
                  : 'border-neutral-100 hover:border-neutral-300',
              ]"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-base text-neutral-900">{{ service.label }}</span>
                <CheckCircle2
                  v-if="answers.serviceType.id === service.id"
                  class="w-5 h-5 text-[#2C4C4E] shrink-0"
                />
              </div>
              <p class="text-sm text-neutral-600 leading-relaxed">{{ service.desc }}</p>
            </button>
          </div>
        </div>

        <!-- ФИНАЛ: Результат расчёта и форма отправки в Telegram -->
        <div v-if="currentStep === 5" class="space-y-6">
          <div class="p-6 rounded-2xl bg-[#2C4C4E] text-white space-y-2">
            <div class="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/80">
              <Sparkles class="w-4 h-4" />
              Предварительный расчёт
            </div>
            <p class="text-2xl sm:text-3xl font-bold">{{ priceRange }}</p>
            <p class="text-xs sm:text-sm text-white/80">
              {{ answers.objectType.label }}, {{ answers.area }} м², стиль «{{ answers.style.label }}» ({{ answers.serviceType.label.toLowerCase() }})
            </p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <p class="text-sm text-neutral-700 font-medium">
              Оставьте контакты, чтобы получить подробную смету и 3 варианта планировки в WhatsApp или Telegram:
            </p>

            <div class="grid sm:grid-cols-2 gap-4">
              <input
                v-model="clientName"
                type="text"
                placeholder="Ваше имя"
                required
                class="w-full px-4 py-3.5 rounded-xl bg-[#F9F8F6] border border-black/10 text-sm focus:outline-none focus:border-[#2C4C4E]"
              />
              <input
                v-model="clientPhone"
                type="tel"
                placeholder="+7 (999) 000-00-00"
                required
                class="w-full px-4 py-3.5 rounded-xl bg-[#F9F8F6] border border-black/10 text-sm focus:outline-none focus:border-[#2C4C4E]"
              />
            </div>

            <p v-if="errorMessage" class="text-xs text-red-600 font-medium">
              {{ errorMessage }}
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                @click="currentStep = 1"
                class="text-xs text-neutral-500 hover:text-neutral-800 underline cursor-pointer"
              >
                Пересчитать заново
              </button>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
                <span>{{ isSubmitting ? 'Отправляем...' : 'Получить смету и планировки' }}</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Кнопки навигации (для шагов 1–4) -->
        <div
          v-if="currentStep <= totalSteps"
          class="flex items-center justify-between mt-8 pt-6 border-t border-neutral-100"
        >
          <button
            type="button"
            @click="prevStep"
            :disabled="currentStep === 1"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-neutral-600 hover:bg-neutral-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowLeft class="w-4 h-4" />
            Назад
          </button>

          <button
            type="button"
            @click="nextStep"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>{{ currentStep === totalSteps ? 'Узнать стоимость' : 'Далее' }}</span>
            <ArrowRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>