<template>
  <div class="p-4 max-w-[680px] mx-auto space-y-6 pb-24">
    <h1 class="text-2xl font-bold text-text-primary">Мои проекты</h1>

    <div class="space-y-3">
      <div v-for="project in store.projects" :key="project.id"
           class="glass-card p-4 flex justify-between items-center gap-3">
        <div @click="openProject(project.id)" class="cursor-pointer flex-1 min-w-0">
          <h3 class="font-bold text-text-primary truncate">{{ project.name }}</h3>
          <p class="text-xs text-text-muted">
            {{ getTemplateName(project.templateId) }} · {{ new Date(project.createdAt).toLocaleDateString('ru-RU') }}
          </p>
        </div>
        <div class="flex gap-2 shrink-0">
          <button @click="duplicateProject(project)" class="btn-action bg-bg-start w-9 h-9" title="Дублировать">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button @click="downloadJSON(project)" class="btn-action bg-accent-orange w-9 h-9" title="Скачать JSON">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
          <button @click="confirmDelete(project.id)" class="btn-action bg-accent-red w-9 h-9" title="Удалить">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <p v-if="!store.projects.length" class="text-text-muted text-sm text-center py-8">
        Проектов пока нет. Создайте первый.
      </p>
    </div>

    <div class="glass-card p-4 space-y-4">
      <input v-model="newProjectName" @keyup.enter="createNewProject"
             class="glass-input" placeholder="Название проекта..." />
      
      <div class="grid grid-cols-2 gap-3">
        <button v-for="tpl in templates" :key="tpl.id" 
                @click="selectedTemplate = tpl.id"
                class="p-3 rounded-xl text-left transition-all border"
                :class="selectedTemplate === tpl.id 
                  ? 'bg-bg-start/30 border-bg-start text-text-primary' 
                  : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'">
          <div class="font-bold text-sm">{{ tpl.name }}</div>
          <div class="text-xs opacity-70 mt-1">{{ tpl.description }}</div>
        </button>
      </div>

      <button @click="createNewProject"
              class="w-full py-3 rounded-xl bg-accent-green text-text-dark font-bold active:opacity-80 transition-opacity">
        Создать проект
      </button>
    </div>

    <div class="glass-card p-4">
      <label class="w-full py-3 rounded-xl bg-accent-orange text-text-dark font-bold text-center block cursor-pointer active:opacity-80 transition-opacity">
        Импортировать из JSON
        <input type="file" accept=".json" @change="handleImport" class="hidden" />
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/projectStore'
import { templates } from '../config/templates'
import { exportJSON, importJSON } from '../utils/jsonExport'

const store = useProjectStore()
const router = useRouter()
const newProjectName = ref('')
const selectedTemplate = ref('base_tz')

function getTemplateName(id) {
  return templates.find(t => t.id === id)?.name || 'Базовое ТЗ'
}

function createNewProject() {
  if (!newProjectName.value.trim()) return
  const id = store.createProject(newProjectName.value.trim(), selectedTemplate.value)
  newProjectName.value = ''
  store.loadProject(id)
  router.push({ name: 'wizard', params: { id } })
}

function openProject(id) {
  store.loadProject(id)
  router.push({ name: 'wizard', params: { id } })
}

function downloadJSON(project) {
  exportJSON(project)
}

function duplicateProject(project) {
  const newName = `${project.name} (копия)`
  const newId = store.createProject(newName, project.templateId)
  const newProject = store.projects.find(p => p.id === newId)
  if (newProject) {
    newProject.wizardData = JSON.parse(JSON.stringify(project.wizardData))
    newProject.currentStep = project.currentStep
    store.updateProjectData(newProject.wizardData)
    store.setCurrentStep(project.currentStep)
  }
}

function confirmDelete(id) {
  if (confirm('Удалить проект без возможности восстановления?')) {
    store.deleteProject(id)
  }
}

async function handleImport(e) {
  const file = e.target.files[0]
  if (!file) return
  try {
    const data = await importJSON(file)
    data.id = Date.now().toString()
    store.projects.push(data)
    localStorage.setItem('ba_projects', JSON.stringify(store.projects))
  } catch (err) {
    alert(err.message)
  }
  e.target.value = ''
}
</script>