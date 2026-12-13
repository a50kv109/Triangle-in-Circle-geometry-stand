# GEOMETRY STAND MIGRATION ACCEPTANCE CHECKLIST (PHASE 1.6 — FINAL TEST MATRIX & ARCHITECTURE BOUNDARY AUDIT)
## Контрольный список проверяемых критериев приемки (Stand-alone Migration Acceptance)

Согласованный контрольный список критериев приемки с префиксами `PRE`, `SKILL`, `STAND`, `INT`, `E2E`, отражающий статус **NOT READY FOR PHYSICAL SPLIT** на Фазе 1.6.

---

### PRE — Подготовительные мероприятия и резервное копирование
- [ ] **PRE-01:** Создан полный бэкап исходного монорепозитория (`git bundle create pre-split-backup.bundle --all`). *(Запланировано перед физическим стартом)*
- [ ] **PRE-02:** Зафиксирован исходный commit SHA в файле `MIGRATION_SOURCE_SHA.txt` (`git rev-parse HEAD`). *(Запланировано)*
- [ ] **PRE-03:** Успешно выполнены проверки исходного монорепозитория (`npm run lint` и `npm run build`).
- [ ] **PRE-04:** Зафиксировано использование закрепленного Commit SHA для разработки Stand до появления официального релиза контрактов (`BLOCKED / NOT PROVIDED`).
- [ ] **PRE-05:** Зафиксировано необходимое исправление в `package.json` для включения `test:audit` в команду `test:all`.

---

### SKILL — Стабилизация математического ядра (`ai-geometry-skill`)
- [ ] **SKILL-01:** Репозиторий Skill содержит ядро (`src/kernel/`, `src/headless/`, `src/environment/`, `src/adapters/`, `src/tools/`, `src/engines/giem/`) и полный список модулей контрактов (`src/contracts/index.ts`, `version.ts`, `researchPort.ts`, `src/types.ts`, `src/utils/`, а также математические движки и PGS/GCM/Research солверы).
- [ ] **SKILL-02:** Успешно выполняется сборка пакета контрактов (`npm run build:pkg`).
- [ ] **SKILL-03:** В артефактах `dist/contracts/` отсутствуют импорты React, DOM, Vite и Node `fs`.
- [ ] **SKILL-04:** Все тесты ядра и среды в Skill проходят успешно (`npm run test:kernel`, `npm run test:audit`, `npm run test:env`, `npm run test:contracts`).

---

### STAND — Инициализация и сборка графической лаборатории (`geometry-reasoning-stand`)
- [ ] **STAND-01:** Создан самостоятельный репозиторий `geometry-reasoning-stand`. *(Заблокировано до Фазы 3)*
- [ ] **STAND-02:** Перенесены исключительно файлы Stand (`STAND_LOCAL`, `src/engines/viewport/`, `src/components/`, `src/i18n/`, `src/presentation/`, `index.html`, `vite.config.ts`, `metadata.json`).
- [ ] **STAND-03:** В Stand отсутствуют папки `src/kernel/`, `src/headless/`, `src/environment/` и GIEM.
- [ ] **STAND-04:** В `package.json` Stand подключена зависимость на контрактный пакет `ai-geometry-skill` по реальному Commit SHA.
- [ ] **STAND-05:** Успешно выполняется сборка SPA в Stand (`npm run build`) в изолированном worktree без локальных алиасов.
- [ ] **STAND-06:** В скомпилированном бандле Stand (`dist/assets/*.js`) отсутствуют упоминания `node:fs` и `src/kernel/`.

---

### INT — Интеграционное тестирование
- [ ] **INT-01:** Успешно выполняются все 6 интеграционных тестов (`INT`: `test:school`, `test:ev01`, `test:aam`, `test:visual`, `test:cp51`, `test:contracts`) и остальные юнит-тесты Stand/Skill.
- [ ] **INT-02:** Подтверждена стабильность трехсторонней синхронизации `SemanticId` (Canvas ↔ Таблицы ↔ Инспекторы).

---

### E2E — Браузерные проверки и релиз
- [ ] **E2E-01:** Выполнен интерактивный браузерный E2E-тест (Playwright / Chromium) — подтверждена корректность рендеринга `<canvas>`, wheel zoom у курсора и pointer drag.
- [ ] **E2E-02:** Подтверждена лицензия MIT, корректность `.env.example` и метаданных `index.html`.
- [ ] **E2E-03:** Репозиторий `geometry-reasoning-stand` готов к первому самостоятельному релизу `v1.0.0`.

---
*Документ обновлен в рамках Фазы 1.6. Статус: NOT READY FOR PHYSICAL SPLIT.*
