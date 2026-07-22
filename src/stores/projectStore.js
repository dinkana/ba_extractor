import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { templates } from '../config/templates'

export const useProjectStore = defineStore('project', () => {
  const projects = ref(JSON.parse(localStorage.getItem('ba_projects') || '[]'))
  const currentProjectId = ref(null)

  const currentProject = computed(() => 
    projects.value.find(p => p.id === currentProjectId.value) || null
  )

  function saveToStorage() {
    localStorage.setItem('ba_projects', JSON.stringify(projects.value))
  }

  function createProject(name, templateId = 'base_tz') {
    const template = templates.find(t => t.id === templateId) || templates[0]
    const wizardData = {}
    template.steps.forEach(step => { wizardData[step.key] = '' })

    const newProject = {
      id: Date.now().toString(),
      name,
      templateId: template.id,
      createdAt: new Date().toISOString(),
      wizardData,
      currentStep: 0
    }
    projects.value.push(newProject)
    saveToStorage()
    return newProject.id
  }

  function updateProjectData(data) {
    if (currentProject.value) {
      Object.assign(currentProject.value.wizardData, data)
      saveToStorage()
    }
  }

  function setCurrentStep(step) {
    if (currentProject.value) {
      currentProject.value.currentStep = step
      saveToStorage()
    }
  }

  function deleteProject(id) {
    projects.value = projects.value.filter(p => p.id !== id)
    saveToStorage()
  }

  function loadProject(id) {
    currentProjectId.value = id
  }

  return {
    projects, currentProjectId, currentProject,
    createProject, updateProjectData, setCurrentStep, deleteProject, loadProject
  }
})