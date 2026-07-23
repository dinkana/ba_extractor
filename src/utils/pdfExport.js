import html2pdf from 'html2pdf.js';
import { templates } from '../config/templates';
import { t, lang } from '../i18n';

export function generatePDF(project) {
  const template = templates.find(t => t.id === project.templateId) || templates[0];
  let sectionsHTML = '';

  template.steps.forEach((step, index) => {
    const content = project.wizardData[step.key];
    if (!content || !content.trim()) return;

    sectionsHTML += `
      <div class="section">
        <h2>${index + 1}. ${t(step.title)}</h2>
        <p class="desc">${t(step.description)}</p>
        <div class="content">${content.replace(/\n/g, '<br>')}</div>
      </div>
    `;
  });

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111; background: #fff; padding: 20px; line-height: 1.6;">
      <header style="border-bottom: 2px solid #5BC0BE; padding-bottom: 15px; margin-bottom: 25px;">
        <h1 style="margin: 0; font-size: 24px; color: #1E3A4C;">${project.name}</h1>
        <p style="margin: 5px 0 0; font-size: 14px; color: #666;">
          ${t('Шаблон:')} ${t(template.name)} | ${t('Дата:')} ${new Date(project.createdAt).toLocaleDateString(lang.value === 'en' ? 'en-US' : 'ru-RU')}
        </p>
      </header>
      ${sectionsHTML || `<p style="color: #999;">${t('Документ пуст.')}</p>`}
      <footer style="margin-top: 40px; padding-top: 15px; border-top: 1px solid #eee; font-size: 12px; color: #999; text-align: center;">
        ${t('Сгенерировано в BA Extractor')}
      </footer>
    </div>
  `;

  const element = document.createElement('div');
  element.innerHTML = htmlContent;

  const opt = {
    margin: [10, 10, 10, 10],
    filename: `${project.name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '')}_ТЗ.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
}