<script setup>
import { X, ArrowRight } from 'lucide-vue-next';

defineProps({
  project: { type: Object, default: null },
});

const emit = defineEmits(['close', 'order-similar']);
</script>

<template>
  <div
    v-if="project"
    @click.self="$emit('close')"
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
  >
    <div class="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-fadeIn">
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-neutral-800 flex items-center justify-center hover:bg-white cursor-pointer"
      >
        <X class="w-5 h-5" />
      </button>

      <div class="aspect-[16/9] w-full overflow-hidden">
        <img :src="project.image" :alt="project.title" class="w-full h-full object-cover" />
      </div>

      <div class="p-6 sm:p-8 space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#2C4C4E]">
            {{ project.categoryLabel }}
          </span>
          <h3 class="text-2xl font-bold text-neutral-900 mt-1">{{ project.title }}</h3>
        </div>

        <div class="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-[#F9F8F6] text-sm">
          <div>
            <span class="text-neutral-500 text-xs block">Площадь</span>
            <span class="font-bold">{{ project.area }} м²</span>
          </div>
          <div>
            <span class="text-neutral-500 text-xs block">Срок реализации</span>
            <span class="font-bold">{{ project.duration }}</span>
          </div>
          <div>
            <span class="text-neutral-500 text-xs block">Бюджет под ключ</span>
            <span class="font-bold">{{ project.budget }}</span>
          </div>
        </div>

        <div class="space-y-3 text-sm">
          <div>
            <span class="font-bold text-neutral-900 block">Задача клиента:</span>
            <p class="text-neutral-600 mt-1 leading-relaxed">{{ project.task }}</p>
          </div>
          <div>
            <span class="font-bold text-neutral-900 block">Наше решение:</span>
            <p class="text-neutral-600 mt-1 leading-relaxed">{{ project.solution }}</p>
          </div>
        </div>

        <button
          @click="$emit('close'); $emit('order-similar')"
          class="w-full py-4 rounded-xl bg-[#2C4C4E] hover:bg-[#213A3C] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          Хочу похожий проект
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>