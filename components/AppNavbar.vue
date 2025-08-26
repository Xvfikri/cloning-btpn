<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const mobileMenuOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')
const { locale, setLocale, t } = useI18n()

// State untuk navbar scroll behavior
const isNavbarVisible = ref(true)
const lastScrollY = ref(0)

// State untuk mengontrol dropdown di mobile
const mobileDropdowns = ref({
  tentangkami: false,
  produkLayanan: false,
  hubunganInvestor: false,
  informasi: false,
  hubungiKami: false
})

const isLoading = useState('isLoading')

// Helper function untuk membuat jeda (delay)
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Fungsi untuk menangani pergantian bahasa dengan durasi minimum
async function changeLanguage(newLocale: string) {
  // Jangan lakukan apa-apa jika bahasa yang dipilih sudah aktif
  if (locale.value === newLocale) {
    return
  }

  isLoading.value = true // Tampilkan loading screen

  try {
    // Jalankan kedua proses ini secara bersamaan dan tunggu keduanya selesai
    await Promise.all([
      setLocale(newLocale), // 1. Proses memuat bahasa baru
      sleep(500)            // 2. Proses menunggu minimal 500ms
    ])
  } finally {
    isLoading.value = false // Selalu sembunyikan loading screen setelah selesai
  }
}

const tentangkami = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('menu.tentang.profil'), to: '/profil' }],
  [{ label: t('menu.tentang.visi'), to: '/visi-misi' }],
  [{ label: t('menu.tentang.manajemen'), to: '/manajemen' }],
  [{ label: t('menu.tentang.daya'), to: '/daya' }],
  [{ label: t('menu.tentang.ventura'), to: '/ventura' }]
])

const produkLayanan = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('menu.produk.pendanaan'), to: '/#' }],
  [{ label: t('menu.produk.pembiayaan'), to: '/#' }],
  [{ label: t('menu.produk.promo'), to: '/#' }],
  [{ label: t('menu.produk.sbsn'), to: '/#' }]
])

const hubunganInvestor = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('menu.investor.pemegang'), to: '/#' }],
  [{ label: t('menu.investor.info'), to: '/#' }],
  [{ label: t('menu.investor.keberlanjutan'), to: '/#' }],
  [{ label: t('menu.investor.tahunan'), to: '/#' }],
  [{ label: t('menu.investor.keuangan'), to: '/#' }],
  [{ label: t('menu.investor.tataKelola'), to: '/#' }],
  [{ label: t('menu.investor.laporanTataKelola'), to: '/#' }],
  [{ label: t('menu.investor.keterbukaan'), to: '/#' }],
  [{ label: t('menu.investor.rups'), to: '/#' }],
  [{ label: t('menu.investor.lembaga'), to: '/#' }]
])

const informasi = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('menu.informasi.informasi'), to: '/#' }],
  [{ label: t('menu.informasi.siaran'), to: '/#' }],
  [{ label: t('menu.informasi.karya'), to: '/#' }]
])

const hubungiKami = computed<DropdownMenuItem[][]>(() => [
  [{ label: t('menu.hubungi.kantor'), to: '/#' }],
  [{ label: t('menu.hubungi.atm'), to: '/#' }],
  [{ label: t('menu.hubungi.layanan'), to: '/#' }]
])

// Function untuk toggle mobile dropdown
const toggleMobileDropdown = (dropdown: keyof typeof mobileDropdowns.value) => {
  mobileDropdowns.value[dropdown] = !mobileDropdowns.value[dropdown]
}

// Function untuk close mobile menu
const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  // Reset semua dropdown state
  Object.keys(mobileDropdowns.value).forEach(key => {
    mobileDropdowns.value[key as keyof typeof mobileDropdowns.value] = false
  })
}

// Function untuk toggle search
const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    nextTick(() => {
      const searchInput = document.getElementById('search-input')
      if (searchInput) {
        searchInput.focus()
      }
    })
  } else {
    searchQuery.value = ''
  }
}

// Function untuk handle search
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // Implement search logic here
    console.log('Searching for:', searchQuery.value)
    // You can navigate to search results page or emit event
    // Example: navigateTo(`/search?q=${searchQuery.value}`)
    
    // Close search after submit
    toggleSearch()
  }
}


// Function untuk handle scroll behavior
const handleScroll = () => {
  const currentScrollY = window.scrollY
  
  if (currentScrollY < 10) {
    // Always show navbar at top
    isNavbarVisible.value = true
  } else if (currentScrollY > lastScrollY.value && currentScrollY > 100) {
    // Scrolling down & past 100px - hide navbar
    isNavbarVisible.value = false
    // Close search when hiding
    if (searchOpen.value) {
      searchOpen.value = false
      searchQuery.value = ''
    }
  } else if (currentScrollY < lastScrollY.value) {
    // Scrolling up - show navbar
    isNavbarVisible.value = true
  }
  
  lastScrollY.value = currentScrollY
}

// Watch untuk close mobile menu ketika resize ke desktop
onMounted(() => {
  const handleResize = () => {
    if (window.innerWidth >= 1024) {
      closeMobileMenu()
    }
  }
  
  // Set initial scroll position
  lastScrollY.value = window.scrollY
  
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleScroll, { passive: true })
  
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', handleScroll)
  })
})
</script>

<template>
  <header 
    class="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm transition-transform duration-300 ease-in-out"
    :class="{ '-translate-y-full': !isNavbarVisible }"
  >
    <UContainer class="flex items-center justify-center h-16 px-4">
      
      <!-- Logo -->
      <div class="flex-shrink-0 mr-4">
        <NuxtLink to="/" @click="closeMobileMenu">
          <img class="h-10 w-auto" src="/logo.png" alt="BTPN Syariah">
        </NuxtLink>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center justify-center gap-1">
        <UDropdownMenu :items="tentangkami" :ui="{ content: 'w-52' }">
          <UButton 
            variant="ghost" 
            size="md"
            class="text-orange-500 font-medium text-sm px-4 py-2"
            trailing-icon="i-heroicons-chevron-down-20-solid"
          >
            {{ $t('navbar.about') }}
          </UButton>
        </UDropdownMenu>

        <UDropdownMenu :items="produkLayanan" :ui="{ content: 'w-52' }">
          <UButton 
            variant="ghost" 
            size="md"
            class="text-orange-500 font-medium text-sm px-4 py-2"
            trailing-icon="i-heroicons-chevron-down-20-solid"
          >
            {{ $t('navbar.products') }}
          </UButton>
        </UDropdownMenu>

        <UDropdownMenu :items="hubunganInvestor" :ui="{ content: 'w-52' }">
          <UButton 
            variant="ghost" 
            size="md"
            class="text-orange-500 font-medium text-sm px-4 py-2"
            trailing-icon="i-heroicons-chevron-down-20-solid"
          >
            {{ $t('navbar.investors') }}
          </UButton>
        </UDropdownMenu>

        <UDropdownMenu :items="informasi" :ui="{ content: 'w-52' }">
          <UButton 
            variant="ghost" 
            size="md"
            class="text-orange-500 font-medium text-sm px-4 py-2"
            trailing-icon="i-heroicons-chevron-down-20-solid"
          >
            {{ $t('navbar.information') }}
          </UButton>
        </UDropdownMenu>

        <NuxtLink 
          to="/karir" 
          class="text-sm font-medium text-orange-500 hover:text-gray-500 px-4 py-2 rounded-md transition-colors duration-200"
        >
          {{ $t('navbar.career') }}
        </NuxtLink>

        <UDropdownMenu :items="hubungiKami" :ui="{ content: 'w-52' }">
          <UButton 
            variant="ghost" 
            size="md"
            class="text-orange-500 font-medium text-sm px-4 py-2"
            trailing-icon="i-heroicons-chevron-down-20-solid"
          >
            {{ $t('navbar.contact') }}
          </UButton>
        </UDropdownMenu>

        <UButton
          icon="i-heroicons-magnifying-glass-20-solid"
          size="sm"
          variant="ghost"
          class="text-gray-600 hover:text-orange-500 transition-colors duration-200"
          :class="{ 'text-orange-500': searchOpen }"
          aria-label="Search"
          @click="toggleSearch"
        />

        <UButtonGroup size="sm" class="border border-gray-300 rounded-md overflow-hidden">
          <UButton 
            label="ID" 
            @click="changeLanguage('id')"
            :color="locale === 'id' ? 'warning' : 'white'"
            :variant="locale === 'id' ? 'solid' : 'ghost'"
          />
          <UButton 
            label="EN" 
            @click="changeLanguage('en')"
            :color="locale === 'en' ? 'warning' : 'white'"
            :variant="locale === 'en' ? 'solid' : 'ghost'"
          />
        </UButtonGroup>
      </nav>

      <!-- Mobile menu button -->
      <UButton
        icon="i-heroicons-bars-3-20-solid"
        size="sm"
        variant="ghost"
        class="lg:hidden text-gray-700 hover:text-orange-500"
        @click="mobileMenuOpen = true"
      />
    </UContainer>

    <!-- Mobile Navigation Overlay -->
    <div 
      v-if="mobileMenuOpen" 
      class="fixed inset-0 z-50 lg:hidden"
      @click="closeMobileMenu"
    >
      <div class="fixed inset-0 bg-black bg-opacity-25" />
      <div 
        class="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-xl transform transition-transform duration-300 ease-in-out"
        @click.stop
      >
        <!-- Mobile menu header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200">
          <img class="h-8 w-auto" src="/logo.png" alt="BTPN Syariah">
          <UButton
            icon="i-heroicons-x-mark-20-solid"
            size="sm"
            variant="ghost"
            class="text-gray-500 hover:text-gray-700"
            @click="closeMobileMenu"
          />
        </div>

        <!-- Mobile menu content -->
        <nav class="flex-1 px-4 py-6 overflow-y-auto">
          <!-- About Us -->
          <div class="mb-4">
            <button
              @click="toggleMobileDropdown('tentangkami')"
              class="flex items-center justify-between w-full py-3 text-left text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md px-2"
            >
              {{ $t('navbar.about') }}
              <UIcon 
                name="i-heroicons-chevron-down-20-solid" 
                class="w-5 h-5 transition-transform duration-200"
                :class="{ 'rotate-180': mobileDropdowns.tentangkami }"
              />
            </button>
            <div v-if="mobileDropdowns.tentangkami" class="pl-4 py-2 space-y-2">
              <template v-for="section in tentangkami" :key="section[0].label">
                <NuxtLink
                  v-for="item in section"
                  :key="item.label"
                  :to="item.to"
                  class="block py-2 px-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md text-sm"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </template>
            </div>
          </div>

          <!-- Products & Services -->
          <div class="mb-4">
            <button
              @click="toggleMobileDropdown('produkLayanan')"
              class="flex items-center justify-between w-full py-3 text-left text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md px-2"
            >
              {{ $t('navbar.products') }}
              <UIcon 
                name="i-heroicons-chevron-down-20-solid" 
                class="w-5 h-5 transition-transform duration-200"
                :class="{ 'rotate-180': mobileDropdowns.produkLayanan }"
              />
            </button>
            <div v-if="mobileDropdowns.produkLayanan" class="pl-4 py-2 space-y-2">
              <template v-for="section in produkLayanan" :key="section[0].label">
                <NuxtLink
                  v-for="item in section"
                  :key="item.label"
                  :to="item.to"
                  class="block py-2 px-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md text-sm"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </template>
            </div>
          </div>

          <!-- Investor Relations -->
          <div class="mb-4">
            <button
              @click="toggleMobileDropdown('hubunganInvestor')"
              class="flex items-center justify-between w-full py-3 text-left text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md px-2"
            >
              {{ $t('navbar.investors') }}
              <UIcon 
                name="i-heroicons-chevron-down-20-solid" 
                class="w-5 h-5 transition-transform duration-200"
                :class="{ 'rotate-180': mobileDropdowns.hubunganInvestor }"
              />
            </button>
            <div v-if="mobileDropdowns.hubunganInvestor" class="pl-4 py-2 space-y-2">
              <template v-for="section in hubunganInvestor" :key="section[0].label">
                <NuxtLink
                  v-for="item in section"
                  :key="item.label"
                  :to="item.to"
                  class="block py-2 px-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md text-sm"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </template>
            </div>
          </div>

          <!-- Information -->
          <div class="mb-4">
            <button
              @click="toggleMobileDropdown('informasi')"
              class="flex items-center justify-between w-full py-3 text-left text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md px-2"
            >
              {{ $t('navbar.information') }}
              <UIcon 
                name="i-heroicons-chevron-down-20-solid" 
                class="w-5 h-5 transition-transform duration-200"
                :class="{ 'rotate-180': mobileDropdowns.informasi }"
              />
            </button>
            <div v-if="mobileDropdowns.informasi" class="pl-4 py-2 space-y-2">
              <template v-for="section in informasi" :key="section[0].label">
                <NuxtLink
                  v-for="item in section"
                  :key="item.label"
                  :to="item.to"
                  class="block py-2 px-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md text-sm"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </template>
            </div>
          </div>

          <!-- Career -->
          <div class="mb-4">
            <NuxtLink 
              to="/karir" 
              class="block py-3 px-2 text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md"
              @click="closeMobileMenu"
            >
              {{ $t('navbar.career') }}
            </NuxtLink>
          </div>

          <!-- Contact Us -->
          <div class="mb-6">
            <button
              @click="toggleMobileDropdown('hubungiKami')"
              class="flex items-center justify-between w-full py-3 text-left text-orange-500 font-medium text-base hover:bg-gray-50 rounded-md px-2"
            >
              {{ $t('navbar.contact') }}
              <UIcon 
                name="i-heroicons-chevron-down-20-solid" 
                class="w-5 h-5 transition-transform duration-200"
                :class="{ 'rotate-180': mobileDropdowns.hubungiKami }"
              />
            </button>
            <div v-if="mobileDropdowns.hubungiKami" class="pl-4 py-2 space-y-2">
              <template v-for="section in hubungiKami" :key="section[0].label">
                <NuxtLink
                  v-for="item in section"
                  :key="item.label"
                  :to="item.to"
                  class="block py-2 px-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md text-sm"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </template>
            </div>
          </div>

          <!-- Language Switcher -->
          <div class="border-t border-gray-200 pt-6">
            <div class="flex justify-center">
              <UButtonGroup size="sm" class="border border-gray-300 rounded-full overflow-hidden">
                <UButton 
                  label="Indonesia" 
                  :variant="locale === 'id' ? 'solid' : 'ghost'"
                  color="warning"
                  class="px-4 py-2 rounded-l-full"
                  @click="setLocale('id')"
                />
                <UButton 
                  label="English" 
                  :variant="locale === 'en' ? 'solid' : 'ghost'"
                  class="px-4 py-2 rounded-r-full"
                  color="warning"
                  @click="setLocale('en')"
                />
              </UButtonGroup>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>