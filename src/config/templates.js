import { wizardSteps as baseSteps } from './wizardSteps'

const mobileAppSteps = [
  { key: 'context', title: 'Контекст и цели', description: 'Зачем нужно приложение.', placeholder: 'Цели и задачи...', triggers: ['Какую проблему решаем?', 'Как измеряем успех?'] },
  { key: 'audience', title: 'Аудитория и сценарии', description: 'Кто и как будет пользоваться.', placeholder: 'Целевая аудитория...', triggers: ['Основные пользовательские истории?', 'Частота использования?'] },
  { key: 'ux', title: 'UX и навигация', description: 'Структура экранов и переходов.', placeholder: 'Описание экранов...', triggers: ['Главный экран?', 'Глубина вложенности?'] },
  { key: 'offline', title: 'Офлайн и синхронизация', description: 'Работа без сети.', placeholder: 'Данные офлайн...', triggers: ['Что кэшируем?', 'Как разрешаем конфликты?'] },
  { key: 'device', title: 'Возможности устройства', description: 'Камера, геолокация, пуши.', placeholder: 'Системные функции...', triggers: ['Нужны ли пуш-уведомления?', 'Используем ли биометрию?'] },
  { key: 'roles', title: 'Роли и авторизация', description: 'Доступы и вход в приложение.', placeholder: 'Роли...', triggers: ['Вход по номеру телефона?', 'Есть ли гостевой режим?'] },
  { key: 'nfr', title: 'Технические ограничения', description: 'Батарея, трафик, версии ОС.', placeholder: 'Требования...', triggers: ['Минимальная версия iOS/Android?', 'Ограничения по трафику?'] },
  { key: 'glossary', title: 'Глоссарий', description: 'Термины проекта.', placeholder: 'Термины...', triggers: ['Специфичные термины?'] }
]

const integrationSteps = [
  { key: 'context', title: 'Контекст интеграции', description: 'Зачем соединяем системы.', placeholder: 'Цели...', triggers: ['Какие системы связываем?', 'Бизнес-ценность?'] },
  { key: 'architecture', title: 'Архитектура и потоки', description: 'Направление и частота данных.', placeholder: 'Потоки данных...', triggers: ['Кто инициатор?', 'Синхронно или асинхронно?'] },
  { key: 'api', title: 'Спецификация API', description: 'Протоколы и форматы.', placeholder: 'REST, SOAP, MQ...', triggers: ['Формат данных (JSON, XML)?', 'Есть ли готовая документация?'] },
  { key: 'mapping', title: 'Маппинг данных', description: 'Соответствие полей и сущностей.', placeholder: 'Таблицы соответствий...', triggers: ['Нужна ли трансформация?', 'Как обрабатываем справочники?'] },
  { key: 'errors', title: 'Обработка ошибок', description: 'Ретраи, алерты, логирование.', placeholder: 'Сбои...', triggers: ['Что делаем при таймауте?', 'Кому падают алерты?'] },
  { key: 'security', title: 'Безопасность', description: 'Доступы, токены, шифрование.', placeholder: 'Защита данных...', triggers: ['Как передаем секреты?', 'Нужно ли шифрование трафика?'] },
  { key: 'monitoring', title: 'Мониторинг', description: 'Метрики успешности.', placeholder: 'Контроль...', triggers: ['Как считаем успешные транзакции?', 'Где храним логи?'] },
  { key: 'glossary', title: 'Глоссарий', description: 'Термины интеграции.', placeholder: 'Термины...', triggers: ['Внутренние аббревиатуры?'] }
]

const analyticsSteps = [
  { key: 'context', title: 'Бизнес-вопросы', description: 'Какие решения принимаем на основе данных.', placeholder: 'Вопросы...', triggers: ['Что хотим узнать?', 'Кто потребитель отчета?'] },
  { key: 'sources', title: 'Источники данных', description: 'Откуда берем информацию.', placeholder: 'БД, API, файлы...', triggers: ['Как часто обновляются данные?', 'Есть ли грязные данные?'] },
  { key: 'metrics', title: 'Метрики и KPI', description: 'Ключевые показатели.', placeholder: 'Показатели...', triggers: ['Как считаем конверсию?', 'Какие финансовые метрики?'] },
  { key: 'logic', title: 'Логика расчетов', description: 'Формулы и агрегация.', placeholder: 'Формулы...', triggers: ['Как группируем данные?', 'Исключаем ли тестовые записи?'] },
  { key: 'visualization', title: 'Визуализация', description: 'Графики, таблицы, дашборды.', placeholder: 'Виды отчетов...', triggers: ['Нужна ли интерактивная карта?', 'Какие фильтры обязательны?'] },
  { key: 'access', title: 'Права на данные', description: 'Кто что видит.', placeholder: 'Доступы...', triggers: ['Есть ли разрез по регионам?', 'Маскируем ли персональные данные?'] },
  { key: 'export', title: 'Экспорт и рассылка', description: 'Выгрузка и расписание.', placeholder: 'Форматы...', triggers: ['Нужен ли экспорт в Excel?', 'Отправляем ли на почту по расписанию?'] },
  { key: 'glossary', title: 'Глоссарий', description: 'Термины аналитики.', placeholder: 'Термины...', triggers: ['Определения метрик?'] }
]

export const templates = [
  { id: 'base_tz', name: 'Базовое ТЗ', description: 'Универсальный шаблон', steps: baseSteps },
  { id: 'mobile_app', name: 'Мобильное приложение', description: 'iOS/Android, UX, офлайн', steps: mobileAppSteps },
  { id: 'integration', name: 'Системная интеграция', description: 'API, обмен, синхронизация', steps: integrationSteps },
  { id: 'analytics', name: 'Аналитический отчет', description: 'Метрики, дашборды, источники', steps: analyticsSteps }
]