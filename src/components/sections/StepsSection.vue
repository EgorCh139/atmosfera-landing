<script setup>
import { workSteps } from '../../data/mockData';
</script>

<template>
  <section id="steps" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mb-12">
        <span class="text-xs font-bold uppercase tracking-widest text-[#2C4C4E]">Прозрачный процесс</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
          4 понятных шага от замера до сдачи ключей
        </h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="step in workSteps"
          :key="step.num"
          class="p-6 rounded-2xl bg-[#F9F8F6] border border-black/5 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between mb-6">
              <span class="text-3xl font-bold text-[#2C4C4E]">{{ step.num }}</span>
              <span class="text-xs font-medium px-3 py-1 rounded-full bg-white text-neutral-600 border border-black/5">
                {{ step.duration }}
              </span>
            </div>
            <h3 class="font-bold text-lg text-neutral-900 mb-2">{{ step.title }}</h3>
            <p class="text-sm text-neutral-600 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>