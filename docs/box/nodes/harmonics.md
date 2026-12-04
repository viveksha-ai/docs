---
title: 'Harmonics — резонанс знаний'
description: 'Резонанс знаний (гармоники): payload {query_embedding:&lt;вектор&gt;, config:{top_k:5&#125;&#125; после n_provider_embed. Вернёт релевантные'
---

# Harmonics — резонанс знаний (`n_harmonics`)

**Группа:** Знания и поиск · пакет base_pro_nodes_v1 (BOX), версия 1.1.5

Резонанс знаний (гармоники): payload {query_embedding:&lt;вектор&gt;, config:{top_k:5&#125;&#125; после n_provider_embed. Вернёт релевантные правила монтажа.

## Порты

- **Входы:** fts, vector, global_fts, global_vector, query_embedding, run
- **Выходы:** harmonics
- **Ключевые параметры конфига:** `store`, `top_k`

## Зачем

«Резонанс»: агенту в prompt вшиваются РЕЛЕВАНТНЫЕ правила монтажа — это memory-слой продукта. n_chat_agent умеет вшивать гармоники сам (harmonics_store в конфиге).

## Типовой граф

В двух режимах: (1) в графах с embed-документом: `n_provider_embed → query_embedding`, `fts/vector` — от ваших поисковых нод; (2) сжатый: `texts` в payload — нод весь recall сама. Выход → в system-контекст агента (n_chat_agent делает сам) или как «подсказки» в n_template.


- `harmonics` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)

## Подключение (рёбра)

- Опциональные: `fts`, `vector`, `global_fts`, `global_vector`, `query_embedding`, `run` — подключать по задаче; см. Типовой граф.
- Выход:
- - `harmonics` → сток/следующий шаг (финал: `n_data_sink.data`)

## Вызов агентом

`{node_id:"n_harmonics", payload:{texts:["фаза задачи..."], config:{top_k:5, store:"/path/knowledge.json"&#125;&#125;}` → `{harmonics:[...]}`.

## Ограничения

Нужны embedding-провайдер (n_provider_embed) и store-файл с гармониками; ошибки store — честные (`store load failed`). Формула score: cosine·0.40 + rrf·0.20 + quality·0.25 + importance·0.15 (или RRF-доминанта без cosine). Разворачивание (expand) = LLM-вызов.


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
