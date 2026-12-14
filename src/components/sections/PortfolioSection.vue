<script setup>
import { ref, computed } from 'vue';
import { portfolioProjects } from '../../data/mockData';
import { Maximize2 } from 'lucide-vue-next';

defineEmits(['select-project']);

const tabs = [
  { id: 'all', label: 'Все проекты' },
  { id: 'apartments', label: 'Квартиры' },
  { id: 'houses', label: 'Дома' },
  { id: 'commercial', label: 'Коммерция' },
];

const activeTab = ref('all');

const filteredProjects = computed(() => {
  if (activeTab.value === 'all') return portfolioProjects;
  return portfolioProjects.filter((p) => p.category === activeTab.value);
});
</script>

<template>
  <section id="portfolio" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Заголовок и табы -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-[#2C4C4E]">Портфолио</span>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
            Реализованные проекты
          </h2>
        </div>

        <!-- Табы-фильтры -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer',
              activeTab === tab.id
                ? 'bg-[#2C4C4E] text-white'
                : 'bg-[#F9F8F6] text-neutral-700 hover:bg-neutral-200/70',
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- Сетка из 6 карточек -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          @click="$emit('select-project', project)"
          class="group bg-[#F9F8F6] rounded-2xl overflow-hidden border border-black/5 cursor-pointer flex flex-col justify-between transition-all hover:shadow-md"
        >
          <div>
            <div class="relative aspect-[4/3] overflow-hidden">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span class="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-xs font-semibold text-neutral-800">
                {{ project.categoryLabel }}
              </span>
              <div class="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 class="w-4 h-4" />
              </div>
            </div>

            <div class="p-5">
              <h3 class="font-bold text-lg text-neutral-900 group-hover:text-[#2C4C4E] transition-colors">
                {{ project.title }}
              </h3>
            </div>
          </div>

          <!-- Параметры проекта -->
          <div class="px-5 pb-5 pt-3 border-t border-black/5 grid grid-cols-3 gap-2 text-xs">
            <div>
              <span class="text-neutral-400 block">Площадь</span>
              <span class="font-semibold text-neutral-800">{{ project.area }} м²</span>
            </div>
            <div>
              <span class="text-neutral-400 block">Срок</span>
              <span class="font-semibold text-neutral-800">{{ project.duration }}</span>
            </div>
            <div>
              <span class="text-neutral-400 block">Бюджет</span>
              <span class="font-semibold text-neutral-800">{{ project.budget }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>