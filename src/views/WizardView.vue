<template>
  <div class="flex flex-col min-h-screen">
    <main class="flex-1 p-4 max-w-[680px] w-full mx-auto space-y-6 pb-24">
      <div class="flex items-center justify-between">
        <button @click="$router.push('/')" class="btn-action bg-accent-red w-10 h-10">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
        </button>
        <div class="flex items-center gap-3 flex-1 mx-4">
          <div class="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div class="h-full bg-bg-start rounded-full transition-all duration-300"
                 :style="{ width: `${((store.currentProject?.currentStep || 0) + 1) / totalSteps * 100}%` }"></div>
          </div>
          <span class="text-xs text-text-muted whitespace-nowrap">
            {{ (store.currentProject?.currentStep || 0) + 1 }}/{{ totalSteps }}
          </span>
        </div>
        <div class="w-10"></div>
      </div>

      <div class="glass-card p-6 space-y-4">
        <div class="flex-1">
          <h2 class="text-lg font-bold text-text-primary">{{ t(currentStep.title) }}</h2>
          <p class="text-sm text-text-secondary mt-1">{{ t(currentStep.description) }}</p>
        </div>
        <textarea
            v-model="stepData"
            @input="autoSave"
            class="glass-input"
            :placeholder="t(currentStep.placeholder)"
        ></textarea>
      </div>

      <div class="glass-card p-4 space-y-2">
        <h3 class="text-sm font-bold text-text-muted uppercase tracking-wide">{{ t('Подсказки для разговора') }}</h3>
        <button
            v-for="(trigger, i) in currentStep.triggers" :key="i"
            @click="toggleTrigger(i)"
            class="w-full text-left px-3 py-3 rounded-lg text-sm transition-colors"
            :class="activeTriggers.includes(i) ? 'bg-bg-start/30 text-text-primary' : 'bg-white/5 text-text-secondary hover:bg-white/10'"
        >
          {{ t(trigger) }}
        </button>
      </div>

      <div class="flex justify-between items-center pt-4">
        <button @click="prevStep" :disabled="!store.currentProject?.currentStep"
                class="btn-action bg-accent-red" :class="{ 'opacity-40 pointer-events-none': !store.currentProject?.currentStep }">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <button v-if="(store.currentProject?.currentStep || 0) < totalSteps - 1" @click="nextStep" class="btn-action bg-accent-green">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
        <button v-else @click="finishWizard" class="px-6 py-3 rounded-full bg-accent-green text-text-dark font-bold active:opacity-80 transition-opacity">
          {{ t('К проверке ТЗ') }}
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProjectStore } from '../stores/projectStore';
import { templates } from '../config/templates';
import { t } from '../i18n';

const route = useRoute();
const router = useRouter();
const store = useProjectStore();

const stepData = ref('');
const activeTriggers = ref([]);

const currentTemplate = computed(() => templates.find(t => t.id === store.currentProject?.templateId) || templates[0]);
const totalSteps = computed(() => currentTemplate.value.steps.length);
const currentStep = computed(() => {
  const idx = store.currentProject?.currentStep || 0;
  return currentTemplate.value.steps[idx];
});

function preventUnload(e) {
  e.preventDefault();
  e.returnValue = '';
}

onMounted(() => {
  store.loadProject(route.params.id);
  if (!store.currentProject) {
    router.push('/');
    return;
  }
  stepData.value = store.currentProject.wizardData[currentStep.value.key] || '';
  window.addEventListener('beforeunload', preventUnload);
});

onUnmounted(() => {
  window.removeEventListener('beforeunload', preventUnload);
});

watch(() => store.currentProject?.currentStep, () => {
  stepData.value = store.currentProject?.wizardData[currentStep.value.key] || '';
  activeTriggers.value = [];
});

function autoSave() {
  store.updateProjectData({ [currentStep.value.key]: stepData.value });
}

function toggleTrigger(i) {
  const idx = activeTriggers.value.indexOf(i);
  if (idx > -1) activeTriggers.value.splice(idx, 1);
  else activeTriggers.value.push(i);
}

function nextStep() {
  autoSave();
  store.setCurrentStep((store.currentProject.currentStep || 0) + 1);
}

function prevStep() {
  autoSave();
  store.setCurrentStep((store.currentProject.currentStep || 0) - 1);
}

function finishWizard() {
  autoSave();
  window.removeEventListener('beforeunload', preventUnload);
  router.push({ name: 'review', params: { id: route.params.id } });
}
</script>