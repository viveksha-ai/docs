---
title: 'File I/O — файловые операции агента'
description: 'File I/O tool for the chat agent: write_text, write_json, read_text, read_json, list_dir. args={op: ’write_text’|’write_json’|’read_text’|’r'
---

# File I/O — файловые операции агента (`n_file_io`)

**Группа:** Файлы и данные · пакет base_pro_nodes_v1 (BOX), версия 1.1.5

File I/O tool for the chat agent: write_text, write_json, read_text, read_json, list_dir. args={op: 'write_text'|'write_json'|'read_text'|'read_json'|'list_dir', path:&lt;abs path&gt;, data:&lt;string|object for write&gt;, out_dir:&lt;abs dir for list_dir&gt;}. Returns {ok, path, bytes|entries|content}. Absolute paths required. Directories are created automatically on write.

## Порты

- **Входы:** op, path, run
- **Выходы:** status
- **Ключевые параметры конфига:** `max_read_chars`, `allowed_roots`

## Зачем

Основной «носитель данных» тул-цикла: большие данные (сценарии, JSON, логи) передаются ПУТЁМ, а не текстом — это же требование n_chat_agent к пачкам.

## Типовой граф

`n_chat_agent → n_file_io` (op/path/data в payload), путь результата → обратно агенту как аргумент следующей пачки. Классика: scenario.json → n_template → reply.


- `status` → сток/следующий шаг по Типовому графу (для финальных веток: `n_data_sink.data`)

## Подключение (рёбра)

- Опциональные: `op`, `path`, `run` — подключать по задаче; см. Типовой граф.
- Выход:
- - `status` → сток/следующий шаг (финал: `n_data_sink.data`)

## Вызов агентом

`{node_id:"n_file_io", payload:{op:"write_text", path:"/tmp/x.json", data:{...&#125;&#125;}`; overwrite=false по умолчанию (файл есть → ошибка, повторить с `overwrite:true`). read → `{ok, content, truncated}`. list_dir → `{ok, items:[имена], count}`.

## Ограничения

Только абсолютные пути (`path must be absolute`); чтение срезается max_read_chars (`truncated:true` — читайте кусками); вне allowed_roots → честная ошибка. Вне WASM-ядра → `{ok:false, error:"fs-host байндинг недоступен..."}`.


> Полная документация этой ноды внутри агента доступна тулами get_docs / read_doc (MCP BOX) — она всегда актуальнее этой веб-страницы.
