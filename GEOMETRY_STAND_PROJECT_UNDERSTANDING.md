# GEOMETRY STAND PROJECT UNDERSTANDING (PHASE 0.1 — CORRECTED)
## Архитектурно-аналитический отчёт погружения в проект

---

### Введение и статус документа
Настоящий документ является исправленной и уточненной версией отчета по результатам дополнительной инспекции кодовой базы проекта **AI Geometry Skill / Geometry Stand** в рамках Фазы 0.1.

> **Важно:** Никакие изменения исходного кода, удаление, перемещение или переименование файлов не производились. Все выводы опираются исключительно на фактическое состояние кодовой базы и конфигурационных файлов.

---

### 1. Краткое описание конечной цели проекта

Цель проекта — разделение монорепозитория на **два независимых, но архитектурно связанных продукта**:
1. **`ai-geometry-skill`** (Репозиторий 1): Детерминированный математический оракул, headless-сессия верификации (`HeadlessGeometrySession`), канонические правила (`src/kernel/`), алгоритмы GIEM (Level C) и общий контрактный слой (`ai-geometry-skill/contracts`).
2. **`geometry-reasoning-stand`** (Репозиторий 2): Автономное графическое приложение (Vite + React SPA), представляющее собой интерактивную геометрическую лабораторию и учебный стенд, использующий математические модели и солверы Skill через внешний контракт `ai-geometry-skill/contracts`.

---

### 2. Статус интеграции `ResearchObservationPanel` (Исправление п. 1)

* **Фактическое состояние (проверено по исходному коду):**
  - Компонент `src/components/research/ResearchObservationPanel.tsx` **уже полностью развязан** от внутренних модулей `src/kernel/`.
  - Он импортирует типы и порты исключительно из внешнего контракта (`ai-geometry-skill/contracts`), а всю логику хранения и ранжирования находок реализует через локальный браузерный/in-memory адаптер `src/components/research/researchFindingBrowserAdapter.ts` поверх `localStorage`.
  - Утверждение о прямой зависимости `ResearchObservationPanel` от `src/kernel/` в исходном отчете было ошибочным и **удалено** как неактуальное. Интеграционный контракт `SharedResearchFindingPort` (`src/contracts/researchPort.ts`) уже успешно функционирует.

---

### 3. Сводная карта дефектов STG-1 — STG-5 (Исправление п. 2)

На основе сверки с текущими тестами и реализациями дефекты подразделяются следующим образом:

1. **Подтверждённо исправленные / протестированные (Пройдены в CI):**
   - Инвариантность изотропного Viewport и панорамирование/масштабирование (`STG-1`, теги `test:viewport`).
   - Адаптивная декартова сетка (`STG-2`, `test:grid`).
   - Семантические слои видимости групп (`STG-3`, `test:layers`).
   - Круговая исследовательская сетка и полярные измерения (`STG-4`, `test:circular-grid`).
   - Система семантической идентичности, Hover/Selection/Focus и инспектор сущностей (`STG-5`, `test:identity`).

2. **Подтверждённо открытые задачи (Non-blocking для разделения репозитория):**
   - Добавление полноценного стека Redo (`future`) в `geometryHistory.ts` (`DEF-05`, запланировано для v1.1.0).
   - Расширение синхронизации `SemanticId` на `InteractiveTextbook` и `PgsPassportView` (`DEF-04b`).

3. **Требующие браузерного E2E (Release Gate):**
   - Реальное интерактивное тестирование рендеринга `<canvas>`, wheel zoom у курсора и drag-жестов в среде браузера (Playwright/Chromium, `ENV-01`), необходимое перед первым официальным публичным релизом v1.0.0 стенда.

---

### 4. Точная карта контрактов `ai-geometry-skill/contracts` (Исправление п. 3)

Фактический публичный экспорт контрактов (`src/contracts/index.ts`) включает **35 экспортных инструкций**, охватывающих следующие группы без единого импорта из `src/kernel/`, React, DOM или Node `fs`:
1. **Метаданные версионирования:** `src/contracts/version.ts`.
2. **Исследовательский порт и ACP-статусы:** `src/contracts/researchPort.ts`.
3. **Базовые геометрические типы:** `src/types.ts` (Группа C1).
4. **SSOT Ядро геометрии и аналитические солверы:** `constructionCore.ts`, `geometryState.ts`, `geometryIntersections.ts`, `dependencyRecomputer.ts`, `perpendicularLine.ts`, `parallelLine.ts`, `angleBisector.ts`, `perpendicularBisector.ts`, `parametricAngleSolver.ts`, `invariants.ts`, `temporalObserver.ts` (Группа C2).
5. **Протокол PGS-2D (Zero-Trust):** `pgs/types.ts`, `pgsValidator.ts`, `pgsJsonCodec.ts`, `pgsProjector.ts`, `pgsReceiverVerifier.ts`, `pgsImporter.ts` (Группа C3).
6. **Конфигурационный проектор (GCM-01) и Исследовательское ядро:** `configuration/types.ts`, `semanticQuantity.ts`, `semanticRelation.ts`, `configurationProjector.ts`, `research/types.ts`, `planeClone.ts`, `researchTypes.ts`, `experimentTypes.ts`, `researchGraphTypes.ts`, `canonicalRules.ts`, `constructionTrace.ts`, `derivedRelations.ts`, `observationModel.ts`, `researchGraph.ts`, `crossExperimentAnalyzer.ts` (Группа C4).

> Никакие внутренние модули `src/kernel/` или `src/engines/giem/` (Level C) в состав Shared-контрактов не входят.

---

### 5. Архитектура Remix и локальные алиасы (Исправление п. 4)

* В текущей среде разработки (Remix монорепозиторий) для обеспечения бесшовной работы без предварительной публикации в npm-реестр настроены локальные алиасы:
  - В `tsconfig.json`: `"ai-geometry-skill/contracts": ["./src/contracts/index.ts"]`
  - В `vite.config.ts`: алиас `ai-geometry-skill/contracts` на абсолютный путь к `src/contracts/index.ts`.
* При окончательном выделении Stand в отдельный репозиторий эти алиасы заменяются стандартной зависимостью в `package.json` (`"ai-geometry-skill": "github:a50kv109/ai-geometry-skill#contracts-v1.0.0"` или npm-пакет).

---

### 6. Перечень возможностей, подлежащих обязательному сохранению

1. Трехсторонняя связность и синхронизация сущностей (Canvas ↔ Таблицы ↔ Инспекторы) через `SemanticId`.
2. Разделение Hover, Selection и Focus в режимах одиночной плоскости и Overlay Lens.
3. Детерминированные аналитические солверы и допуски (`$\varepsilon = 10^{-4}$).
4. Нулевое доверие при обмене (PGS-2D паспорта).
5. Временной наблюдатель и история состояний.

---
*Документ актуализирован в рамках Фазы 0.1. Изменения в коде не производились.*
