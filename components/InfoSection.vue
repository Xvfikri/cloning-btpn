<script setup lang="ts">

const items =[
  { slot: 'tab-content', label: '1', image: '/info-1.jpg'},
  { slot: 'tab-content', label: '2', image: '/info-2.jpg'},
  { slot: 'tab-content', label: '3', image: '/info-3.jpg'},
  { slot: 'tab-content', label: '4', image: '/info-4.jpg'},
  { slot: 'tab-content', label: '5', image: '/info-5.jpg'}
]

const selectedTab = ref(0)
let intervalId: NodeJS.Timeout | null = null

onMounted(() => {
  intervalId = setInterval(() => {
    selectedTab.value = (selectedTab.value + 1) % items.length
  }, 4000)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<template>
  <section class="py-16 bg-white">
    <UContainer>
      <div class="text-center max-w-4xl mx-auto">
        <p class=" text-gray-600 leading-relaxed mb-6">
          {{ $t('content.commitment') }}
        </p>
        <h2 class="text-3xl font-semibold mb-12 mt-12 text-orange-500">
          {{ $t('content.tagline') }}
        </h2>
      </div>
      
      <!-- Image Container with proper aspect ratio -->
      <div class="relative mt-8 w-full max-w-4xl mx-auto">
        <div class="relative aspect-[9/4] overflow-hidden ">
          <template v-for="(item, index) in items" :key="item.label">
            <Transition name="fade">
              <div v-if="selectedTab === index" class="absolute inset-0">
                <img 
                  :src="item.image" 
                  :alt="'Gambar Keuangan Inklusif ' + item.label" 
                  class="object-cover"
                >
              </div>
            </Transition>
            
            <!-- <UTabs :items="items" class="w-full" /> -->
          </template>
        </div>
         <div class="flex bg-white border border-gray-200 rounded-lg">
          <button
            v-for="(item, index) in items"
            :key="item.label"
            @click="selectedTab = index"
            :class="[
              'px-6 py-5 text-sm font-medium transition-all duration-200 border-r border-gray-200 last:border-r-0 w-full h-full',
              selectedTab === index 
                ? 'bg-orange-500 text-white' 
                : 'text-gray-600 hover:bg-gray-50'
            ]"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
/* Smooth fade transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

/* Ensure smooth transitions */
.fade-enter-active {
  transition-delay: 0.1s;
}
</style>