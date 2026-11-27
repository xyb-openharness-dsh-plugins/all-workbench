import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 演示播种、建档、新增成人 ALL 记录与删档闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.ok(boot.METRIC_DEFS.length >= 23)
    assert.equal(boot.profiles[0].id, 'profile-a')
    assert.ok(boot.profiles[0].pathology.whoSubtypeText.includes('BCR::ABL1'))

    const created = createSubject(db, { name: '陈明', ageYears: 45, tag: 'Ph+ B-ALL', lineageSite: '骨髓', immunophenotypeText: 'CD19+ CD10+ CD22+ TdT+' })
    assert.equal(created.ok, true)

    const r1 = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'BCR_ABL1_IS_PCT', value: 0.012, unit: '%' } })
    assert.equal(r1.ok, true)
    const r2 = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'ph_plus_chemo_free_tki_blina', title: 'TKI+贝林妥欧单抗 C1', startDate: '2026-11-20' } })
    assert.equal(r2.ok, true)
    const r3 = addRecord(db, { kind: 'peg_asp', profileKey: created.profileKey, payload: { fibrinogenGl: 1.85, at3Pct: 78 } })
    assert.equal(r3.ok, true)
    const r4 = saveHospital(db, { profileKey: created.profileKey, name: '血液病医院', dept: '白血病诊疗中心' })
    assert.equal(r4.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
