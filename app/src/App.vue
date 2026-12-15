<script setup lang="ts">
import { watch } from 'vue'
import { landingCopy } from './data/landing'
import { useLocale } from './composables/useLocale'
import ForestBackground from './components/ForestBackground.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StepsSection from './components/StepsSection.vue'
import LessonFeature from './components/LessonFeature.vue'
import OwlKidSection from './components/OwlKidSection.vue'
import ParentsSection from './components/ParentsSection.vue'
import FaqSection from './components/FaqSection.vue'
import DownloadSection from './components/DownloadSection.vue'
import SiteFooter from './components/SiteFooter.vue'

const { locale } = useLocale()

watch(
  locale,
  (value) => {
    const meta = landingCopy[value].meta
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  },
  { immediate: true },
)
</script>

<template>
  <ForestBackground />
  <SiteHeader variant="landing" />
  <main id="top" class="main">
    <HeroSection />
    <StepsSection />
    <LessonFeature />
    <OwlKidSection />
    <ParentsSection />
    <FaqSection />
    <DownloadSection />
  </main>
  <SiteFooter />
</template>

<style scoped>
.main {
  position: relative;
  z-index: 1;
  flex: 1;
  scroll-margin-top: 88px;
}
</style>
