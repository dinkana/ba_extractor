export function exportJSON(project) {
    const data = JSON.stringify(project, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.name.replace(/[^a-zA-Zа-яА-Я0-9 ]/g, '')}_backup.json`
    a.click()
    URL.revokeObjectURL(url)
  }
  
  export function importJSON(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result)
          if (!data.id || !data.wizardData) {
            reject(new Error('Некорректный формат файла'))
            return
          }
          resolve(data)
        } catch {
          reject(new Error('Ошибка чтения файла'))
        }
      }
      reader.onerror = () => reject(new Error('Ошибка чтения файла'))
      reader.readAsText(file)
    })
  }