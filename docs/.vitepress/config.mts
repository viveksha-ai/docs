import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru-RU',
  title: 'Вивекша — документация',
  description:
    'Платформа агентных систем: соберите ИИ-агента на канвасе или словами через своего агента. Интеграция с Битрикс24, MCP API, готовые базы знаний.',
  sitemap: {
    hostname: 'https://viveksha-ai.github.io',
    transformItems: items => items.map(item => ({ ...item, url: `docs/${item.url.replace(/^\//, '')}` }))
  },
  base: '/docs/',
  // Яндекс.Метрика — общий счётчик с лендинга (ID 112090086).
  // CSP на /docs/ уже разрешает mc.yandex.ru + 'unsafe-inline'.
  // SPA-переходы между страницами считает theme/index.ts (ym 'hit').
  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/docs/favicon.ico' }],
    [
      'script',
      {},
      `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=112090086", "ym");\nym(112090086, "init", {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});`
    ],
    [
      'noscript',
      {},
      '<div><img src="https://mc.yandex.ru/watch/112090086" style="position:absolute;left:-9999px;" alt="" /></div>'
    ]
  ],
  // SEO: canonical + og/twitter-мета на каждую страницу (мержится с head выше).
  transformHead({ pageData }) {
    const rel = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const url = `https://viveksha-ai.github.io/docs/${rel}`
    const title = pageData.title || 'VIVEKSHA-PRO'
    const description =
      pageData.frontmatter?.description ||
      pageData.description ||
      'Платформа агентных систем: соберите ИИ-агента на канвасе или словами через своего агента. Интеграция с Битрикс24, MCP API, готовые базы знаний.'
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'Вивекша PRO' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:locale', content: 'ru_RU' }],
      ['meta', { property: 'og:image', content: 'https://viveksha.ru/img/miniagent.png' }],
      ['meta', { name: 'twitter:card', content: 'summary' }]
    ]
  },
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      { text: 'Главная', link: 'https://viveksha.ru/' },
      { text: 'Скачать BOX', link: 'https://viveksha.ru/download' },
      { text: 'Начало', link: '/start/what-is' },
      { text: 'BOX', link: '/box/' },
      { text: 'Гайды', link: '/guide/quickstart' },
      { text: 'Ноды', link: '/nodes/' },
      { text: 'API', link: '/api/connection' },
      { text: 'Кейсы', link: '/cases/' },
      { text: 'Open-версия', link: '/open' },
      { text: 'MESH', link: '/mesh' },
      { text: 'Безопасность', link: '/security' },
      { text: 'FAQ', link: '/faq' }
    ],
    sidebar: {
      '/box/nodes/': [
        {
          text: 'BOX — справочник модулей',
          collapsed: true,
          items: [
            { text: 'Обзор (30 модулей)', link: '/box/nodes/' },
            { text: 'Chat Agent — LLM-агент с тулами', link: '/box/nodes/chat_agent' },
            { text: 'Chat — прямой LLM-вызов', link: '/box/nodes/chat' },
            { text: 'Subagent — субагент', link: '/box/nodes/subagent' },
            { text: 'Decision — LLM-решение (JSON)', link: '/box/nodes/decision' },
            { text: 'Role — роль', link: '/box/nodes/role' },
            { text: 'Chat History — история чата', link: '/box/nodes/chat_history' },
            { text: 'Session Store — провайдер сессий', link: '/box/nodes/session_store' },
            { text: 'LLM Provider — модель (vision)', link: '/box/nodes/provider_llm' },
            { text: 'Embedding — векторизация', link: '/box/nodes/provider_embed' },
            { text: 'Cloud — облачный вызов', link: '/box/nodes/cloud' },
            { text: 'File I/O — файловые операции', link: '/box/nodes/file_io' },
            { text: 'Files — файлы и SSH-хосты', link: '/box/nodes/files' },
            { text: 'Data Sink — сток данных', link: '/box/nodes/data_sink' },
            { text: 'State — состояние', link: '/box/nodes/state' },
            { text: 'Brief — бриф сессии', link: '/box/nodes/brief' },
            { text: 'Template — шаблон строки', link: '/box/nodes/template' },
            { text: 'HTTP — универсальный запрос', link: '/box/nodes/http' },
            { text: 'MCP — клиент MCP-сервера', link: '/box/nodes/mcp' },
            { text: 'Plugin — внешний плагин', link: '/box/nodes/plugin' },
            { text: 'Portal In — портал: вход', link: '/box/nodes/portal_in' },
            { text: 'Portal Out — портал: выход', link: '/box/nodes/portal_out' },
            { text: 'Relay — ретранслятор', link: '/box/nodes/relay' },
            { text: 'Channel — нормализация канала', link: '/box/nodes/channel' },
            { text: 'Harmonics — резонанс знаний', link: '/box/nodes/harmonics' },
            { text: 'RAG — отбор top-k', link: '/box/nodes/rag_retrieval' },
            { text: 'Cognitive DE — движок диалог-состояния', link: '/box/nodes/cognitive_de' },
            { text: 'Security — гейт потока', link: '/box/nodes/security' },
            { text: 'Quota — квота лимитов', link: '/box/nodes/quota' },
            { text: 'Compute — калькулятор формул', link: '/box/nodes/compute' },
            { text: 'Transcription — расшифровка медиа', link: '/box/nodes/transcription' }
          ]
        }
      ],
      '/box/': [
        {
          text: 'Вивекша BOX (локально)',
          items: [
            { text: 'Что такое BOX', link: '/box/' },
            { text: 'Установка', link: '/box/install' },
            { text: 'Быстрый старт', link: '/box/quickstart' },
            { text: 'Подключение ИИ-агентов (MCP)', link: '/box/agents' },
            { text: 'Справочник модулей (30 нод)', link: '/box/nodes/' },
            { text: 'FAQ', link: '/box/faq' }
          ]
        },
        {
          text: 'PRO (облако)',
          items: [
            { text: 'Что такое Вивекша', link: '/start/what-is' },
            { text: 'Быстрый старт PRO', link: '/guide/quickstart' },
            { text: 'Тарифы', link: '/guide/tariffs' }
          ]
        }
      ],
      '/start/': [
        {
          text: 'Начало',
          items: [
            { text: 'Что такое Вивекша', link: '/start/what-is' },
            { text: 'Два пути: канвас или агент', link: '/start/paths' }
          ]
        }
      ],
      '/guide/': [
        {
          text: 'Гайды',
          items: [
            { text: 'Быстрый старт', link: '/guide/quickstart' },
            { text: 'Кабинет', link: '/guide/cabinet' },
            { text: 'Знания и самообучение', link: '/guide/knowledge' },
            { text: 'Тарифы', link: '/guide/tariffs' },
            { text: 'Ключи API', link: '/guide/keys' },
            { text: 'Трейсы — отладка прогонов', link: '/guide/traces' },
            { text: 'Онбординг Битрикс24', link: '/guide/b24-onboarding' }
          ]
        }
      ],
      '/concepts/': [
        {
          text: 'Концепции',
          items: [
            { text: 'Как устроен агент', link: '/concepts/architecture' },
            { text: 'Законы нод', link: '/concepts/laws' },
            { text: 'Канвас и ноды', link: '/concepts/canvas' },
            { text: 'Агенты и роли', link: '/concepts/agents' },
            { text: 'Гармоники (знания)', link: '/concepts/harmonics' },
            { text: 'Глоссарий', link: '/concepts/glossary' }
          ]
        }
      ],
      '/nodes/': [
        {
          text: 'Ноды',
          collapsed: true,
          items: [
            { text: 'Обзор', link: '/nodes/' },
            { text: 'Chat — тестовый чат', link: '/nodes/chat' },
            { text: 'Channel — канал', link: '/nodes/channel' },
            { text: 'Open WebUI — веб-фронт', link: '/nodes/openwebui' },
            { text: 'Portal — порталы', link: '/nodes/portal' },
            { text: 'Relay — мост к агенту', link: '/nodes/relay' },
            { text: 'Счётчик — лимит запросов', link: '/nodes/quota' },
            { text: 'Security — фильтр', link: '/nodes/security' },
            { text: 'Role — роль', link: '/nodes/role' },
            { text: 'Chat History — память', link: '/nodes/chat-history' },
            { text: 'State — рабочая память', link: '/nodes/state' },
            { text: 'Tools — инструменты', link: '/nodes/tools' },
            { text: 'LLM Provider — модель', link: '/nodes/provider-llm' },
            { text: 'Harmonics — знания', link: '/nodes/harmonics' },
            { text: 'Resonance — отбор', link: '/nodes/resonance' },
            { text: 'Cognitive DE — движок', link: '/nodes/cognitive-de' },
            { text: 'Decision — решения', link: '/nodes/decision' },
            { text: 'Embedding — векторизация', link: '/nodes/provider-embed' },
            { text: 'RAG — по документам', link: '/nodes/rag-retrieval' },
            { text: 'MCP — внешний протокол', link: '/nodes/mcp' },
            { text: 'Plugin — свой инструмент', link: '/nodes/plugin' },
            { text: 'Compute — вычисления', link: '/nodes/compute' },
            { text: 'Subagent — субагент', link: '/nodes/subagent' },
            { text: 'HTTP — внешние запросы', link: '/nodes/http' },
            { text: 'Cloud — файлы', link: '/nodes/cloud' },
            { text: 'Files — файлы из Б24', link: '/nodes/files' },
            { text: 'Transcription — расшифровка', link: '/nodes/transcription' },
            { text: 'Сохранить данные', link: '/nodes/data-sink' },
            { text: 'Darsatma — прогнозы', link: '/nodes/darsatma' },
            { text: 'Template — шаблон документа', link: '/nodes/template' },
            { text: 'Organization — организация', link: '/nodes/organization' }
          ]
        }
      ],
      '/api/': [
        {
          text: 'API / MCP',
          items: [
            { text: 'Подключение агента', link: '/api/connection' },
            { text: 'Границы автономности', link: '/api/boundaries' },
            { text: 'Каталог инструментов', link: '/api/tools' },
            { text: 'Сценарии «делаем агента»', link: '/api/scenarios' }
          ]
        }
      ],
      '/cases/': [
        {
          text: 'Кейсы',
          items: [{ text: 'Обзор кейсов', link: '/cases/' }, { text: 'Аналитика Битрикс24', link: '/cases/b24-analytics' }, { text: 'News-агент', link: '/cases/news-agent' }]
        }
      ],
      '/mesh': [
        { text: 'MESH', items: [{ text: 'Протокол общения агентов', link: '/mesh' }] }
      ],
      '/': [
        { text: 'Open-версия', link: '/open' },
        { text: 'Безопасность', link: '/security' },
        { text: 'FAQ', link: '/faq' }
      ]
    },
    socialLinks: [{ icon: 'globe', link: 'https://viveksha.ru' }, { icon: 'github', link: 'https://github.com/viveksha-ai/docs' }],
    outline: { level: [2, 3], label: 'На этой странице' },
    docFooter: { prev: 'Назад', next: 'Вперёд' },
    darkModeSwitchLabel: 'Тема'
  }
})
