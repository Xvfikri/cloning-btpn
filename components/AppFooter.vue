<script setup lang="ts">
</script>

<template>
  <footer class="bg-[#faf9f5]">
    <UContainer class="py-10">
      <div class="flex flex-col md:flex-row justify-between gap-12">
        <div>
          <img src="/logo.png" alt="BTPN Syariah Logo" class="h-12 mb-4">
          <p class="font-semibold text-gray-800">{{ $t('footer.headOffice') }}</p>
          <p class="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
            {{ $t('footer.address') }}
          </p>
        </div>

        <div>
          <p class="font-semibold text-gray-800 mb-4 text-center md:text-left">{{ $t('footer.contactUs') }}</p>
          <div class="grid grid-cols-2 gap-6">
            <!-- Email -->
            <div class="flex flex-col items-center">
              <div class="cursor-pointer w-10 h-10 flex items-center justify-center rounded-full border border-orange-500 text-orange-600">
                <UIcon name="i-heroicons-envelope" />
              </div>
              <span class="text-sm text-gray-700 mt-2">{{ $t('footer.contactUs') }}</span>
            </div>
            <!-- Telepon -->
            <div class="flex flex-col items-center">
              <div class="cursor-pointer w-10 h-10 flex items-center justify-center rounded-full border border-orange-500 text-orange-600">
                <UIcon name="i-heroicons-phone" />
              </div>
              <span class="text-sm text-gray-700 mt-2">{{ $t('footer.contactCenter') }}</span>
            </div>
          </div>
        </div>
      </div>
    </UContainer>

    <div class="bg-[#7a6248] py-3 mt-6">
      <UContainer class="text-xs text-gray-100 text-center md:text-left">
        <p>
          {{ $t('footer.disclaimer') }}
        </p>
      </UContainer>
    </div>
    
    <UContainer>
        <div class="py-4">
            <img src="/logoIb.png" class="h-13">
        </div>
    </UContainer>
  </footer>
</template>