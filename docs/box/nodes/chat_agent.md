---
title: 'Chat Agent — LLM-агент с тулами'
description: 'LLM-агент: может вызывать тулы box-server (run_node_tool и др.) внутри прогона.'
---

# Chat Agent — LLM-агент с тулами (`n_chat_agent`)

**Группа:** Агенты и диалог · пакет base_pro_nodes_v1 (BOX), версия 1.1.5

LLM-агент: может вызывать тулы box-server (run_node_tool и др.) внутри прогона.

## Порты

- **Входы:** message, history, brief
- **Выходы:** reply, actions, run
- **Ключевые параметры конфига:** `allowed_hosts`, `api_key`, `base_url`, `host_api`, `max_tool_iters`, `model`, `system_prompt`, `temperature`, `tools`, `llm_extra`, `tool_vac_id`

## Зачем

Автономное решение задачи: агент сам решает, какие ноды дёргать, сколько ходов и когда остановиться. Это «мозг» агента; остальные ноды — «руки».

## Типовой граф

`n_channel.message → n_chat_agent.message`; `n_brief.brief → .brief`; `n_chat_history.history → .history`; reply → n_data_sink / n_portal_out. Реестр тулов (config.tools).


- `message` ← `n_channel.message` → `n_chat_agent.message`
— Выходы:
- `reply` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)
- `actions` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)
- `run` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)

## Подключение (рёбра)

- Опциональные: `message`, `history`, `brief` — подключать по задаче; см. Типовой граф.
- Выход:
- - `reply` → сток/следующий шаг (финал: `n_data_sink.data`)
- - `actions` → сток/следующий шаг (финал: `n_data_sink.data`)
- - `run` → сток/следующий шаг (финал: `n_data_sink.data`)

## Вызов агентом

`{node_id:"n_chat_agent", payload:{message:"..."&#125;&#125;` → `{reply, actions, tokens_in, tokens_out}` (или `{error}` / `{cancelled:true}` / `{network_fail:true}` — все честные).

## Ограничения

Каждый ход = LLM-запрос с накопленным контекстом (кэшируйте brief/history — ход дороже). Пачка тулов: лимит 12; результаты срезаны (body ≤ 8000/2200 знаков) — большие данные передавайте через n_file_io (путь в файл), а НЕ текстом. JSON-вывод модели чинится (repair) максимум 1 раз за ход; второй непарсимый вывод вернётся как reply с note. Тулы, не вошедшие в `tools`, отклоняются (`tool not allowed`). Памятка о лимите ходов → «Лимит вызовов инструментов исчерпан».


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
