---
title: 'Cognitive DE — движок диалог-состояния'
description: ''
---

# Cognitive DE — движок диалог-состояния (`n_cognitive_de`)

**Группа:** Знания и поиск · пакет base_pro_nodes_v1 (BOX), версия 1.1.5



## Порты

- **Входы:** query_embedding, anchors, anti_anchors, client_types, state
- **Выходы:** axis_scores, state, client_type
- **Ключевые параметры конфига:** —

## Зачем

Дать агенту «эмоциональный контекст» клиента без LLM-вызова: scores + признаки кризиса (скептицизм&gt;0.8 и доверие&lt;0.2) — роутер по ним меняет сценарии.

## Типовой граф

`n_provider_embed.embeddings[0] → .query_embedding`; `state` замыкается сам на себя (feedback edge) для накопления; выходы → n_decision (LLM с осью-контекстом) / n_relay (кризис-роут).


- `query_embedding` ← источник по Типовому графу выше
— Опциональные: `anchors`, `anti_anchors`, `client_types`, `state` — подключать по задаче.
— Выходы:
- `axis_scores` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)
- `state` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)
- `client_type` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)

## Подключение (рёбра)

- Обязательные входы:
- - `query_embedding` ← источник по Типовому графу выше
- Опциональные: `anchors`, `anti_anchors`, `client_types`, `state` — подключать по задаче; см. Типовой граф.
- Выход:
- - `axis_scores` → сток/следующий шаг (финал: `n_data_sink.data`)
- - `state` → сток/следующий шаг (финал: `n_data_sink.data`)
- - `client_type` → сток/следующий шаг (финал: `n_data_sink.data`)

## Вызов агентом

`{node_id:"n_cognitive_de", payload:{query_embedding:[...], anchors:[...], anti_anchors:[...], client_types:[...], state:{...&#125;&#125;}` → `{axis_scores, state, client_type, client_type_score, crisis}`.

## Ограничения

Нет LLM/сети — математика мгновенная; векторы осей (anchors) нужно заготовить один раз в конфих канваса. Неверные векторы/нулевой embedding → scores 0.0 (не ошибка) — не трактовать как истину.


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
