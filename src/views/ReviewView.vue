<template>
  <div class="flex flex-col min-h-screen">
    <header class="bg-panel/90 backdrop-blur-md p-4 flex items-center justify-between sticky top-0 z-50">
      <button @click="backToWizard" class="btn-action bg-accent-red w-10 h-10">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      <h1 class="text-lg font-bold text-text-primary truncate px-4">Проверка ТЗ</h1>
      <div class="w-10"></div>
    </header>

    <main class="flex-1 p-4 max-w-[680px] w-full mx-auto space-y-6 pb-32">
      <div class="glass-card p-6 text-center space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-accent-green/20 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-xl font-bold text-text-primary">Визард завершен</h2>
        <p class="text-sm text-text-secondary">
          Проверьте заполненные разделы. Вы можете вернуться и отредактировать любой шаг или сразу сформировать итоговый документ.
        </p>
      </div>

      <div class="space-y-4">
        <div v-for="(step, index) in currentTemplate.steps" :key="step.key" class="glass-card p-4">
          <div class="flex justify-between items-start gap-3 mb-2">
            <h3 class="font-bold text-text-primary text-sm">{{ index + 1 }}. {{ step.title }}</h3>
            <button @click="editStep(index)" class="text-xs text-bg-start font-bold uppercase tracking-wide shrink-0">
              Изменить
            </button>
          </div>
          <p class="text-sm text-text-secondary whitespace-pre-wrap break-words">
            {{ project?.wizardData[step.key] || 'Не заполнено' }}
          </p>
        </div>
      </div>
    </main>

    <footer class="bg-panel/90 backdrop-blur-md p-4 flex flex-col gap-3 sticky bottom-0 z-50 border-t border-white/10">
      <button @click="downloadBackup" class="w-full py-3 rounded-xl bg-accent-orange text-text-dark font-bold active:opacity-80 transition-opacity">
        Скачать JSON-бэкап
      </button>
      <button @click="exportAll" class="w-full py-3 rounded-xl bg-accent-purple text-text-dark font-bold active:opacity-80 transition-opacity shadow-lg shadow-accent-purple/20">
        Сформировать PDF и сохранить бэкап
      </button>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProjectStore } from '../stores/projectStore'
import { templates } from '../config/templates'
import { generatePDF } from '../utils/pdfExport'
import { exportJSON } from '../utils/jsonExport'

const route = useRoute()
const router = useRouter()
const store = useProjectStore()

const project = computed(() => store.currentProject)

const currentTemplate = computed(() => 
  templates.find(t => t.id === project.value?.templateId) || templates[0]
)

onMounted(() => {
  store.loadProject(route.params.id)
  if (!store.currentProject) router.push('/')
})

function backToWizard() {
  const lastStep = currentTemplate.value.steps.length - 1
  store.setCurrentStep(lastStep)
  router.push({ name: 'wizard', params: { id: route.params.id } })
}

function editStep(index) {
  store.setCurrentStep(index)
  router.push({ name: 'wizard', params: { id: route.params.id } })
}

function downloadBackup() {
  if (project.value) exportJSON(project.value)
}

function exportAll() {
  if (project.value) {
    generatePDF(project.value)
    setTimeout(() => exportJSON(project.value), 500)
  }
}
</script>