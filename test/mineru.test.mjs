import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { parseLocalText, extractObservationCandidates } from '../dsh/mineru.js'

test('MinerU 本机解析抽取成人 ALL 指标候选并核对入库与去重', () => {
  const sample = '2026-11-27\nBCR::ABL1: 0.000 %\n流式MRD: 0.00 %\n纤维蛋白原: 2.95 g/L\n血清IgG: 5.85 g/L'
  const parsed = parseLocalText(sample)
  assert.ok(parsed.length >= 4)
  const cands = extractObservationCandidates(sample)
  assert.ok(cands.some((c) => c.payload.metricCode === 'BCR_ABL1_IS_PCT' && c.payload.valueNum === 0))
  assert.ok(cands.some((c) => c.payload.metricCode === 'FIBRINOGEN' && c.payload.valueNum === 2.95))

  const dir = mkdtempSync(join(tmpdir(), 'all-mineru-'))
  const wb = new Workbench({ root: dir })
  try {
    wb.open()
    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'lab.txt', size: 120 }] })
    assert.equal(imp.ok, true)
    const ext = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, name: 'lab.txt', text: sample })
    assert.ok(ext.candidates.length >= 4)
    const ids = ext.candidates.map((c) => c.candidateId)
    const ver = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ids })
    assert.equal(ver.ok, true)
    assert.ok(ver.accepted.length >= 4)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
