---
title: 'Session Store — провайдер сессий'
description: ''
---

# Session Store — провайдер сессий (`n_session_store`)

**Группа:** Агенты и диалог · пакет base_pro_nodes_v1 (BOX), версия 1.1.5



## Порты

- **Входы:** write
- **Выходы:** session
- **Ключевые параметры конфига:** `host_api`

## Зачем

Единая долговременная память сессии в проде: бриф живёт на сервере (не в граф-контексте), переживает хождения нод; н_brief/n_chat_history питаются от неё.

## Типовой граф

Пара долговременной памяти: `n_session_store.session → n_brief.session` (факты) и → `n_chat_history.session` (реплики); запись в бриф — от агента (`memory_write` в n_chat_agent сводится сюда же через run_node_tool).


- `session` → `n_session_store.session` → `n_brief.session`

## Подключение (рёбра)

- Опциональные: `write` — подключать по задаче; см. Типовой граф.
- Выход:
- - `session` → `n_brief.session`

## Вызов агентом

`{node_id:"n_session_store", payload:{write:{brief:["факт"], replace:false&#125;&#125;}` → `{session:{messages, brief&#125;&#125;`; без write — только чтение. memory_write у агента: `{add:[...], replace}` — нода перенаправляет.

## Ограничения

Требует `_ctx` (запуск канвы через run_canvas — не изолированный тест); нет сети/нет сессии → честный error. Бриф живёт в проде ровно столько, сколько сессия.


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
