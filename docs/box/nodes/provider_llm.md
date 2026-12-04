---
title: 'LLM Provider — модель (vision)'
description: ''
---

# LLM Provider — модель (vision) (`n_provider_llm`)

**Группа:** Провайдеры (BYOK) · пакет base_pro_nodes_v1 (BOX), версия 1.1.5



## Порты

- **Входы:** prompt, images, run
- **Выходы:** output
- **Ключевые параметры конфига:** `base_url`, `model`, `api_key`, `allowed_hosts`, `_hint`

## Зачем

Анализ изображений (скриншоты, кадры, макеты), визуально-текстовые задачи, любые промпты с медиа. Токены пользователя — только в конфиге канваса (никогда не в графе).

## Типовой граф

Картинки в prompt собирает ваш агент/канва (скриншоты/кадры через host-мосты, пути из allowed_paths):`n_provider_llm.images:[{path}]` → анализ → n_decision/n_chat_agent. Текстовые задачи без media — тоже сюда (prompt-only).


- `prompt` ← заполняется агентом в payload; ребром — типично `n_channel.reply` или `n_template.rendered`
— Опциональные: `images`, `run` — подключать по задаче.
— Выходы:
- `output` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)

## Подключение (рёбра)

- Обязательные входы:
- - `prompt` ← заполняется агентом в payload; ребром — типично `n_channel.reply` или `n_template.rendered`
- Опциональные: `images`, `run` — подключать по задаче; см. Типовой граф.
- Выход:
- - `output` → сток/следующий шаг (финал: `n_data_sink.data`)

## Вызов агентом

`{node_id:"n_provider_llm", payload:{prompt:"Опиши кадр", images:[{path:"/tmp/shot1.png", mime:"image/png"}]&#125;&#125;` → `{output, tokens_in, tokens_out}`.

## Ограничения

Каждый вызов = LLM (деньги+латентность, картинки дорогие); путь из allowed_paths канваса; url-вариант требует открытый хост у провайдера; ключи только в конфиге. Ошибки честные (config/http).


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
