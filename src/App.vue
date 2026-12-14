<script setup>
import { ref } from 'vue';
import TheHeader from './components/layout/TheHeader.vue';
import TheFooter from './components/layout/TheFooter.vue';
import HeroSection from './components/sections/HeroSection.vue';
import QuizSection from './components/sections/QuizSection.vue';
import PortfolioSection from './components/sections/PortfolioSection.vue';
import StepsSection from './components/sections/StepsSection.vue';
import ReviewsSection from './components/sections/ReviewsSection.vue';
import ProjectModal from './components/modals/ProjectModal.vue';
import CallbackModal from './components/modals/CallbackModal.vue';
import ThankYouModal from './components/modals/ThankYouModal.vue';
import PrivacyModal from './components/modals/PrivacyModal.vue';

const selectedProject = ref(null);
const isCallbackOpen = ref(false);
const isThankYouOpen = ref(false);
const isPrivacyOpen = ref(false);
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <TheHeader @open-callback="isCallbackOpen = true" />

    <main class="flex-1">
      <HeroSection />
      <QuizSection @submitted="isThankYouOpen = true" />
      <PortfolioSection @select-project="selectedProject = $event" />
      <StepsSection />
      <ReviewsSection />
    </main>

    <TheFooter
      @open-callback="isCallbackOpen = true"
      @open-privacy="isPrivacyOpen = true"
    />

    <!-- Модальные окна -->
    <ProjectModal
      :project="selectedProject"
      @close="selectedProject = null"
      @order-similar="isCallbackOpen = true"
    />
    <CallbackModal
      :is-open="isCallbackOpen"
      @close="isCallbackOpen = false"
      @submitted="isThankYouOpen = true"
    />
    <ThankYouModal
      :is-open="isThankYouOpen"
      @close="isThankYouOpen = false"
    />
    <PrivacyModal
      :is-open="isPrivacyOpen"
      @close="isPrivacyOpen = false"
    />
  </div>
</template>
