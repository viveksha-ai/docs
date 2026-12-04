---
title: "Справочник модулей (нодов) BOX"
description: "Состав пакета «Вивекша: Базовые Ноды ПРО»: 30 модулей по группам — агенты, провайдеры, файлы, сеть, знания, сервис."
---

# Состав модулей BOX

Модули — это блоки, из которых собирается канва агента. Пакет «Вивекша: Базовые Ноды ПРО» (1.1.5) — 30 модулей; в BOX они устанавливаются из маркета, обновление — в карточке пакета.

## Агенты и диалог (7)

- [Chat Agent — LLM-агент с тулами](/box/nodes/chat_agent) — LLM-агент: может вызывать тулы box-server (run_node_tool и др.) внутри прогона.
- [Chat History — история чата](/box/nodes/chat_history)
- [Chat — прямой LLM-вызов](/box/nodes/chat)
- [Decision — LLM-решение (JSON)](/box/nodes/decision)
- [Role — роль (system_prompt)](/box/nodes/role)
- [Session Store — провайдер сессий](/box/nodes/session_store)
- [Subagent — субагент](/box/nodes/subagent)

## Провайдеры (BYOK) (3)

- [Cloud — облачный вызов](/box/nodes/cloud)
- [Embedding — векторизация текстов](/box/nodes/provider_embed)
- [LLM Provider — модель (vision)](/box/nodes/provider_llm)

## Файлы и данные (6)

- [Brief — долговременный бриф сессии](/box/nodes/brief)
- [Data Sink — сток данных](/box/nodes/data_sink)
- [File I/O — файловые операции агента](/box/nodes/file_io) — File I/O tool for the chat agent: write_text, write_json, read_text, read_json, list_dir. args={op: 
- [Files — файлы и SSH-хосты](/box/nodes/files)
- [State — состояние](/box/nodes/state)
- [Template — шаблон строки](/box/nodes/template)

## Сеть и интеграции (7)

- [Channel — нормализация канала](/box/nodes/channel)
- [HTTP — универсальный запрос](/box/nodes/http)
- [MCP — клиент MCP-сервера](/box/nodes/mcp)
- [Plugin — внешний плагин](/box/nodes/plugin)
- [Portal In — портал: вход](/box/nodes/portal_in)
- [Portal Out — портал: выход](/box/nodes/portal_out)
- [Relay — ретранслятор](/box/nodes/relay)

## Знания и поиск (3)

- [Cognitive DE — движок диалог-состояния](/box/nodes/cognitive_de)
- [Harmonics — резонанс знаний](/box/nodes/harmonics) — Резонанс знаний (гармоники): payload {query_embedding:&lt;вектор&gt;, config:{top_k:5&#125;&#125; по
- [RAG — отбор top-k](/box/nodes/rag_retrieval)

## Сервисные (3)

- [Compute — калькулятор формул](/box/nodes/compute)
- [Quota — квота лимитов](/box/nodes/quota)
- [Security — гейт потока](/box/nodes/security)

## Мультимедиа (1)

- [Transcription — расшифровка медиа](/box/nodes/transcription)

