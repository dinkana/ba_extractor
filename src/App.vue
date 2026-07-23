<template>
  <div class="flex flex-col min-h-screen">
    <div class="p-4 max-w-[680px] mx-auto w-full flex justify-between items-center">
      <h1 class="text-xl font-bold text-text-primary">{{ t('Экстрактор требований') }}</h1>
      <button @click="toggleLang" class="px-3 py-1.5 rounded-lg bg-panel/80 backdrop-blur-md text-text-primary text-xs font-bold border border-white/10 shadow-lg">
        {{ lang === 'ru' ? 'EN' : 'RU' }}
      </button>
    </div>
    <router-view />
    <footer class="text-center text-sm text-text-secondary py-8 px-4 mt-auto">
      {{ t('Инструмент создан Din Kana') }}<br>
      {{ t('Для сотрудничества:') }}
      <a href="https://t.me/din_kana" target="_blank" rel="noopener" class="text-blue-300 hover:underline">Telegram</a> ·
      <a href="https://www.linkedin.com/in/din-kana/" target="_blank" rel="noopener" class="text-blue-300 hover:underline">LinkedIn</a>
    </footer>
  </div>
</template>

<script setup>
import { lang, setLang, t } from './i18n';

function toggleLang() {
  setLang(lang.value === 'ru' ? 'en' : 'ru');
}
</script>