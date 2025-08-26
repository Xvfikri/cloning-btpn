<script setup lang="ts">

// --- ID Video YouTube ---
// Ganti dengan ID video yang Anda inginkan
const youtubeVideoId = 'CC6QxIsJSNI?si=4aH5T5bPxM8visSq' 
const embedUrl = computed(() => `https://www.youtube.com/embed/${youtubeVideoId}`)

// BUNGKUS DENGAN ref() AGAR REAKTIF
const products = ref([
  { product: 'Tepat Deposito', tenor: '1-24 bulan', nisbah: '6,02%', nisbahBank: '93,98%' },
  { product: 'Tepat Tabungan Platinum', tenor: '', nisbah: '1,85%', nisbahBank: '98,15%' }
])

// --- Logika untuk Tombol "Kembali ke Atas" ---
</script>

<template>
  <section class="py-16 bg-white">
    <UContainer>
      <div class="relative max-w-4xl mx-auto overflow-hidden shadow-lg pt-[45%]">
        <iframe
          class="absolute top-0 left-0 w-full h-full"
          :src="embedUrl"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <div class="overflow-x-auto max-w-4xl mx-auto mt-17">
        <div class="flex items-center bg-orange-500 text-white px-4 py-2 gap-3">
            <span class="font-semibold">{{ $t('content.nisbah') }}.</span>
            <a href="#" class="underline text-sm hover:text-gray-100">{{ $t('content.seeAll') }}</a>
        </div>
        <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-orange-500 text-white">
            <th class="px-4 py-2 border border-white">{{ $t('content.product') }}</th>
            <th class="px-4 py-2 border border-white">{{ $t('content.period') }}</th>
            <th class="px-4 py-2 border border-white">{{ $t('content.customerRate') }}</th>
            <th class="px-4 py-2 border border-white">{{ $t('content.bankRate') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, i) in products"
            :key="i"
            class="bg-gray-200"
          >
            <td class="px-4 py-2 border border-white text-orange-600">{{ item.product }}</td>
            <td class="px-4 py-2 border border-white text-orange-600">{{ item.tenor }}</td>
            <td class="px-4 py-2 border border-white text-orange-600">{{ item.nisbah }}</td>
            <td class="px-4 py-2 border border-white text-orange-600">{{ item.nisbahBank }}</td>
          </tr>
        </tbody>
      </table>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
/* Transisi untuk tombol back-to-top (tidak berubah) */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>