import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePatientScenario } from '../src/patient-scenarios.js';
import { ehrReasons, sanitizeEhr } from '../lib/mock-ehr.js';

function collectScenarios(previousId = null) {
  const records = new Map();
  for (let sample = 0; sample < 100; sample++) {
    const scenario = generatePatientScenario(previousId, () => sample / 100);
    records.set(scenario.id, scenario);
  }
  return [...records.values()];
}

test('every fictional scenario fits the existing EHR validator and request-size limits', () => {
  const scenarios = collectScenarios();
  assert.equal(scenarios.length, 10);
  const names = new Set();
  const reasons = new Set();
  for (const { id, ehr } of scenarios) {
    assert.match(id, /^[a-z-]+$/);
    assert.deepEqual(Object.keys(ehr).sort(), ['patientName', 'reason', 'medication', 'lastVisit', 'nextAppointment', 'notes'].sort());
    assert.deepEqual(sanitizeEhr(ehr), ehr);
    assert.match(ehr.patientName, /^\S+\s+\S+$/);
    for (const [field, limit] of Object.entries({ patientName: 60, medication: 100, lastVisit: 80, nextAppointment: 80, notes: 500 })) {
      assert.ok(ehr[field].length > 0 && ehr[field].length <= limit, `${id}: ${field}`);
    }
    assert.ok(Object.hasOwn(ehrReasons, ehr.reason));
    const callbackBody = JSON.stringify({ phone: '+14155550123', consent: true, ehr });
    assert.ok(Buffer.byteLength(callbackBody, 'utf8') < 2048, `${id}: callback payload`);
    names.add(ehr.patientName);
    reasons.add(ehr.reason);
  }
  assert.equal(names.size, scenarios.length);
  assert.deepEqual([...reasons].sort(), Object.keys(ehrReasons).sort());
});

test('each previous scenario is excluded, including its name, without excluding the other records', () => {
  const scenarios = collectScenarios();
  for (const previous of scenarios) {
    const next = collectScenarios(previous.id);
    assert.equal(next.length, scenarios.length - 1);
    assert.ok(next.every(scenario => scenario.id !== previous.id && scenario.ehr.patientName !== previous.ehr.patientName));
    assert.deepEqual(next.map(scenario => scenario.id).sort(), scenarios.filter(scenario => scenario.id !== previous.id).map(scenario => scenario.id).sort());
  }
  assert.deepEqual(collectScenarios('unknown-scenario'), scenarios);
});

test('generated records can be edited without changing later generated records', () => {
  const first = generatePatientScenario(null, () => 0);
  const original = structuredClone(first);
  const second = generatePatientScenario(null, () => 0);
  assert.notStrictEqual(first, second);
  assert.notStrictEqual(first.ehr, second.ehr);
  first.id = 'edited';
  first.ehr.patientName = 'A Different Name';
  first.ehr.notes = 'Manual draft';
  assert.deepEqual(second, original);
  assert.deepEqual(generatePatientScenario(null, () => 0), original);
});
