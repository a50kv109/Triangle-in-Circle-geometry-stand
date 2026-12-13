# GEOMETRY STAND INDEPENDENT ARCHITECTURE PLAN (PHASE 1.6 — FINAL TEST MATRIX & ARCHITECTURE BOUNDARY AUDIT)
## Технический проект разделения монорепозитория на независимые репозитории `ai-geometry-skill` & `geometry-reasoning-stand`

---

### Статус документа
Настоящий документ является окончательным архитектурным планом после завершения аудита матриц тестов (все ровно 40 тестов `test:*` без дублирования и пересечений), разделения источников UERP, аудита зависимостей `package.json` и согласования статусов отчетов.

> **Статус:** Проектная спецификация. **Физическая миграция не выполняется.** Исходный код и `package.json` не изменены.

---

## 1. Исчерпывающая матрица всех 40 тестов (`test:*` из package.json)

Ниже представлена полная матрица всех 40 самостоятельных тестовых скриптов из `package.json` (исключая агрегатор `test:all`). Каждому тесту присвоена **ровно одна** категория (`SKILL`, `STAND` или `INT`) на основе строгого правила: *если тест задействует модули визуального интерфейса, истории, семантических представлений Stand одновременно с ядром, он классифицируется как INT; чисто алгоритмические тесты геометрии и контрактов — SKILL; чисто графические/Viewport тесты — STAND.*

| № | Имя скрипта в `package.json` | Файл запуска | Основные импорты / зависимость | Категория |
|---|---|---|---|---|
| 1 | `test:kernel` | `src/kernel/tests/cliTestRunner.ts` | `src/kernel/*` | **SKILL** |
| 2 | `test:audit` | `src/kernel/tests/auditChains.ts` | `src/kernel/geometryGraph/*` | **SKILL** |
| 3 | `test:env` | `src/environment/tests/runEnvironmentContractTests.ts` | `src/environment/GeometryEnvironment.ts` | **SKILL** |
| 4 | `test:tool` | `src/tools/tests/testVerifyTransition.ts` | `src/tools/verifyTransition.ts` | **SKILL** |
| 5 | `test:temporal` | `src/engines/tests/testTemporalObserver.ts` | `../temporalObserver`, `../geometryState` | **SKILL** |
| 6 | `test:school` | `src/engines/tests/testSchoolConstruction.ts` | `../geometryState`, `../../components/school/...` | **INT** |
| 7 | `test:research` | `src/engines/research/tests/testResearchPacket4.ts` | `../research/researchSnapshot` | **SKILL** |
| 8 | `test:experiment` | `src/engines/research/tests/testExperimentPacket5.ts` | `../research/dynamicExperiment` | **SKILL** |
| 9 | `test:graph` | `src/engines/research/tests/testResearchGraphPacket6.ts` | `../research/researchGraph` | **SKILL** |
| 10 | `test:ev01` | `src/presentation/tests/testEducationalFoundationEV01.ts` | `../../presentation/templates/*`, `../../engines/geometryState` | **INT** |
| 11 | `test:ux01` | `src/engines/tests/testGeometryUndoLayoutUX01.ts` | `../geometryHistory`, `../geometryState` | **STAND** |
| 12 | `test:gcm01` | `src/engines/configuration/tests/testConfigurationViewGCM01.ts` | `../configuration/configurationProjector` | **SKILL** |
| 13 | `test:parallel-preview` | `src/engines/tests/testParallelPreviewUX.ts` | `../parallelLine`, `../geometryState` | **SKILL** |
| 14 | `test:parametric` | `src/engines/tests/testParametricDynamicPerpendicular.ts` | `../parametricAngleSolver` | **SKILL** |
| 15 | `test:bisector` | `src/engines/tests/testParametricDynamicBisector.ts` | `../angleBisector` | **SKILL** |
| 16 | `test:s03` | `src/engines/configuration/tests/testSemanticQuantityS03.ts` | `../configuration/semanticQuantity` | **SKILL** |
| 17 | `test:s01s02` | `src/engines/configuration/tests/testSemanticAdapterS01S02.ts` | `../configuration/semanticRelation` | **SKILL** |
| 18 | `test:angle-input` | `src/engines/tests/testParametricAngleInput.ts` | `../parametricAngleSolver` | **SKILL** |
| 19 | `test:agent-semantic` | `src/engines/tests/testAgentSemanticInterface.ts` | `../semantic/naturalLanguageAdapter` | **STAND** |
| 20 | `test:packet1` | `src/engines/tests/testPacket1TriangleCircle.ts` | `../geometryState` | **SKILL** |
| 21 | `test:packet2` | `src/engines/tests/testPacket2FundamentalsPerpendiculars.ts` | `../perpendicularLine` | **SKILL** |
| 22 | `test:aam` | `src/engines/tests/testAAMGatewayBenchmark.ts` | `../semantic/aamGateway`, `../semantic/aamVisualIntegration` | **INT** |
| 23 | `test:project` | `src/engines/tests/testGeometryProjectSerialization.ts` | `../project/projectSerializer` | **STAND** |
| 24 | `test:pgs` | `src/engines/tests/pgsIntegration.test.ts` | `../pgs/*` | **SKILL** |
| 25 | `test:session` | `src/engines/tests/twoPlaneSession.test.ts` | `../research/standSessionController` | **STAND** |
| 26 | `test:overlay` | `src/engines/tests/planeOverlay.test.ts` | `../research/standSessionController` | **STAND** |
| 27 | `test:visual` | `src/engines/tests/testVisualSemanticLanguage.ts` | `../semantic/visualIdentityResolver`, `../../components/CanvasStage` | **INT** |
| 28 | `test:headless` | `src/headless/tests/testHeadlessSkillPoC.ts` | `src/headless/HeadlessGeometrySession.ts` | **SKILL** |
| 29 | `test:contract-guards` | `src/headless/tests/testContractGuards.ts` | `src/headless/*`, `src/kernel/*` | **SKILL** |
| 30 | `test:canonical` | `src/utils/tests/canonicalCoordinates.test.ts` | `../../utils/canonicalCoordinates` | **SKILL** |
| 31 | `test:canonical-integration` | `src/headless/tests/testCanonicalCoordinatesIntegration.ts` | `../../headless/*` | **SKILL** |
| 32 | `test:spectral` | `src/experimental/spectral/test_fourier_v2.ts` | `../../experimental/spectral/FourierV2.ts` | **SKILL** |
| 33 | `test:schematic-observation` | `src/adapters/schematic-reasoning/observationAdapter.test.ts` | `../../adapters/schematic-reasoning/*` | **SKILL** |
| 34 | `test:cp51` | `src/engines/tests/testCp51Regression.ts` | `../constructionCore`, `../classicalEngine` | **INT** |
| 35 | `test:viewport` | `src/engines/viewport/tests/viewportTransform.test.ts` | `../viewport/viewportTransform.ts` | **STAND** |
| 36 | `test:grid` | `src/engines/viewport/tests/cartesianGrid.test.ts` | `../viewport/cartesianGrid.ts` | **STAND** |
| 37 | `test:layers` | `src/engines/viewport/tests/semanticLayers.test.ts` | `../viewport/semanticLayers.ts` | **STAND** |
| 38 | `test:circular-grid` | `src/engines/viewport/tests/circularGrid.test.ts` | `../viewport/circularGrid.ts` | **STAND** |
| 39 | `test:identity` | `src/engines/viewport/tests/semanticIdentity.test.ts` | `../viewport/semanticIdentity.ts` | **STAND** |
| 40 | `test:contracts` | `src/contracts/tests/testPublicContracts.ts` | `src/contracts/index.ts`, `node:fs` | **SKILL** |

*Сводка по категориям:*
- **SKILL:** 24 теста
- **STAND:** 10 тестов
- **INT:** 6 тестов
- *Итого:* ровно **40 тестов**.

---

## 2. Агрегатор `test:all`
Подтверждено, что скрипт `test:audit` отсутствует в текущей строке `test:all` в `package.json`. Это зафиксировано как обязательное точечное исправление для будущей реализации (PRE-05), код `package.json` на текущем этапе не изменяется.

---

## 3. Разделение источников примитивов UERP
Принцип UERP строго разграничивает зоны ответственности проектов, исключая смешивание:
* **SKILL Sources:** Математические функции, формулы, геометрические вычисления, инварианты, детерминированные алгоритмы (включая `dependencyRecomputer`), Headless-механизмы, публичные контракты.
* **STAND Sources:** Canvas, Viewport, системы координат отображения, интерактивные механизмы, исследовательские интерфейсы, таблицы, инспекторы.
* **COMPOSITE Sources:** Комплексные механизмы, задействующие оба слоя (например, двухплоскостной верстак с синхронизацией по `SemanticId`).

---

## 4. Аудит зависимостей `package.json`
* **`@google/genai`:** Runtime-зависимость Headless/AI возможностей Skill.
* **`express`, `dotenv`:** Runtime-зависимости серверной части (API-прокси/сервер) в монорепозитории.
* **`react`, `react-dom`, `lucide-react`, `motion`, `tailwindcss`:** Зависимости Stand UI и анимаций.
* **`vite`, `typescript`, `tsx`, `autoprefixer`, `esbuild`:** Инструменты сборки (devDependencies).
* *Вывод:* Изоляция Skill обеспечивается конфигурацией `tsconfig.build.json`, компилирующей контракты и headless в обход UI-пакетов.

---

## 5. Согласование статусов отчетов
* Заявления о «готовности к физическому разделению» в старых отчетах (`FINAL_PRE_SPLIT_VALIDATION_REPORT.md`, `INDEPENDENT_BUILD_VALIDATION_REPORT.md`) признаются **историческими результатами тестирования сборок в монорепозитории**, которые не отменяют невыполненные требования чек-листа (`PRE-01` – `PRE-05`).
* Официальный статус всех документов на Фазе 1.6: **NOT READY FOR PHYSICAL SPLIT (Действует режим проектирования и согласования критериев PRE)**.

---
*Документ обновлен в рамках Фазы 1.6. Физическая миграция не производилась.*
