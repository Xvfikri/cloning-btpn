<script setup lang="ts">

const showBackToTop = ref(false)

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 200
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div>
    <AppNavbar />
    
    <LoadingScreen />
    <main>
      <HeroSection />
      <InfoSection />
      <ContentSection />
      
      <UContainer class="py-10">
        <NuxtPage />
      </UContainer>
    </main>

    <Transition name="fade">
      <div v-if="showBackToTop" class="back-button flex justify-center">
         <UButton
          v-if="showBackToTop"
          :label="$t('content.backToTop')"
          icon="i-heroicons-arrow-up"
          color="gray"
          variant="outline"
          class="transition-colors rounded-xl text-white hover:bg-gray-200 hover:border-gray-400"
          @click="scrollToTop"
        />
      </div>
    </Transition>
    <AppFooter />

  </div>
</template>

<style>
/* Anda bisa memindahkan style ini ke file CSS utama jika mau */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>