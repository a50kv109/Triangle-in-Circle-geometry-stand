import assert from 'node:assert/strict';
import {
  CONTRACTS_PACKAGE_NAME,
  createDefaultGeometryState,
  buildConfigurationView,
} from 'ai-geometry-skill/contracts';

assert.equal(CONTRACTS_PACKAGE_NAME, 'ai-geometry-skill/contracts');
const state = createDefaultGeometryState({ A: 0.12, B: 0.45, C: 0.78 }, 100);
const view = buildConfigurationView(state, { scale: 1 });
assert.ok(view.records.some((record) => record.id === 'base_circle'));
assert.equal(view.timestampFree, true);
console.log('External Skill contract package loaded and projected geometry.');
