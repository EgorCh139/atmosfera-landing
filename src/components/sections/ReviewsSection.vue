<script setup>
import { clientReviews } from '../../data/mockData';
import { Quote } from 'lucide-vue-next';
</script>

<template>
  <section id="reviews" class="py-16 md:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mb-12">
        <span class="text-xs font-bold uppercase tracking-widest text-[#2C4C4E]">Отзывы клиентов</span>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
          Истории реализованных интерьеров
        </h2>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="review in clientReviews"
          :key="review.id"
          class="bg-white p-6 sm:p-7 rounded-2xl border border-black/5 shadow-xs flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <div class="flex items-center gap-3.5">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 class="font-bold text-sm text-neutral-900">{{ review.name }}</h3>
                <p class="text-xs text-neutral-500">{{ review.project }}</p>
              </div>
            </div>

            <div class="space-y-3 text-sm">
              <div class="p-3.5 rounded-xl bg-[#F9F8F6]">
                <span class="font-semibold text-neutral-900 block mb-1">Задача:</span>
                <p class="text-neutral-600 leading-relaxed">{{ review.task }}</p>
              </div>
              <div>
                <span class="font-semibold text-[#2C4C4E] block mb-1">Результат:</span>
                <p class="text-neutral-700 leading-relaxed">{{ review.result }}</p>
              </div>
            </div>
          </div>

          <div class="pt-2 border-t border-neutral-100 flex justify-end text-neutral-300">
            <Quote class="w-5 h-5" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>