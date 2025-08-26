<script setup lang="ts">
// 1. Akses state global 'isLoading'
// Jika state ini 'true', loading screen akan muncul.
const isLoading = useState('isLoading', () => false)
</script>

<template>
  <div 
    v-if="isLoading"
    class="fixed inset-0 bg-white/75 backdrop-blur-sm flex items-center justify-center z-[100]"
  >
    <div class="flex flex-col items-center gap-4">
      <USpinner :ui="{ size: 'size-12' }" />
      <p class="text-lg text-gray-700">
        Memuat...
      </p>
    </div>
  </div>
</template>