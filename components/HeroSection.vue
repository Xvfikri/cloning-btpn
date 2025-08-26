<script setup lang="ts">
const slides = ref([
  { src: '/banner-1.jpg', alt: 'Banner 1 BTPN Syariah' },
  { src: '/banner-2.jpg', alt: 'Banner 2 BTPN Syariah' },
  { src: '/banner-3.jpg', alt: 'Banner 3 BTPN Syariah' },
  { src: '/banner-4.jpg', alt: 'Banner 4 BTPN Syariah' },
])
</script>

<template>
  <section class="btpn-carousel">
    <UCarousel
      :items="slides"
      dots
      :ui="{ item: 'basis-full' }"
      autoplay
      :interval="5000"
    >
      <template #default="{ item }">
        <div class="relative w-full" style="padding-top: 30%;">
          <img
            :src="item.src"
            :alt="item.alt"
            class="absolute top-0 left-0 w-full h-full object-cover"
            draggable="false"
          >
        </div>
      </template>
    </UCarousel>
  </section>
</template>

<style scoped>
.btpn-carousel {
  position: relative;
}

/* Custom styling untuk dots BTPN */
.btpn-carousel :deep([role="tablist"]) {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
}

.btpn-carousel :deep([role="tab"]) {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: rgba(156, 163, 175, 0.6); /* gray-400/60 */
  border: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.btpn-carousel :deep([role="tab"]:hover) {
  background-color: rgba(107, 114, 128, 0.8); /* gray-500/80 */
  transform: scale(1.1);
}

.btpn-carousel :deep([role="tab"][aria-selected="true"]) {
  width: 35px; /* Lebih besar seperti di website asli */
  height: 15px;
  border-radius: 20px; /* Border radius pill */
  background-color: #f97316; /* orange-500 */
  transform: none; /* Remove scale karena sudah ada perubahan width */
  box-shadow: 0 2px 4px -1px rgba(249, 115, 22, 0.3);
}

.btpn-carousel :deep([role="tab"]:focus) {
  outline: none;
  box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.3); /* orange-300 ring */
}
</style>