/* 35 号 · 成人急性淋巴细胞白血病临床试验粗筛纯函数（小急淋宝 AllPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite/healthyVolunteers）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-27」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /acute\s+lymphoblastic\s+leuk(?:emia|aemia)|b[-\s]?all\b|t[-\s]?all\b|etp[-\s]?all|ph(?:\+|[-]|\s+positive|\s+negative|\s*like)\s+all|bcr[-\s:/]*abl1?|philadelphia\s+chromosome|blinatumomab|inotuzumab|ponatinib|olverembatinib|dasatinib|nelarabine|pegaspargase|calgb\s*10403|hyper[-\s]?cvad|mini[-\s]?hyper[-\s]?cvd|e1910|inaticabtagene|brexucabtagene|obecabtagene|crlf2|ikzf1|kmt2a|急性淋巴细胞白血病|急淋|费城染色体|贝林妥欧单抗|奥加伊妥珠单抗|奥雷巴替尼|普纳替尼|达沙替尼|培门冬酶|奈拉滨|纳基奥仑赛/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && facts.isAllSpecific) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（成人急性淋巴细胞白血病 Ph+ / Ph-like / Ph- B-ALL / T-ALL & ETP-ALL）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 Acute Lymphoblastic Leukemia / Ph+ ALL / Ph-like / T-ALL / Blinatumomab / Inotuzumab / Olverembatinib 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗试验不是成人 ALL 患者治疗试验 */
    var healthyPop = Boolean(facts && facts.healthyVolunteers) ||
      /healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) &&
      /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i.test(haystack + ' ' + title) &&
      !/therapeutic|treatment of|leukemia|leukaemia|lymphoblastic|治疗性|白血病/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为成人急性淋巴细胞白血病患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/入排字段提示：接受健康志愿者或属于预防性疫苗研究',
        req: '本台只对照成人急性淋巴细胞白血病患者治疗/随访类研究；健康人群或预防性疫苗试验不适用已确诊患者'
      })
    }

    /* ② 研究类型偏好 */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ 成人 ALL 分子亚型与治疗线数精准偏好 */
    if (prefSubtype === 'all_ph_plus_chemo_free') {
      var mPh = /ph\+|ph\s+positive|philadelphia|bcr[-\s:/]*abl|olverembatinib|ponatinib|dasatinib|t315i|chemo[-\s]?free|奥雷巴替尼|普纳替尼|达沙替尼|费城染色体/i.test(haystack)
      out.push({
        state: mPh ? '✓' : '?',
        label: '登记词条涉及 Ph+ B-ALL（BCR::ABL1 / T315I）或 TKI + 贝林妥欧单抗无化疗方案',
        hard: false,
        got: mPh ? '标题/适应症含 Ph+ ALL、BCR::ABL1 或奥雷巴替尼/普纳替尼无化疗相关词条' : '快照摘要未结构化标注 Ph+ 要求，标为待确认',
        req: '档案关注 Ph+ B-ALL 三代/二代 TKI 联合双抗无化疗及 3 个月 CMR 豁免移植研究'
      })
    } else if (prefSubtype === 'all_aya_ph_like_b') {
      var mAya = /ph[-\s]?negative|ph[-\s]?like|crlf2|jak2|e1910|calgb|pegaspargase|blinatumomab|consolidation|培门冬酶|贝林妥欧/i.test(haystack)
      out.push({
        state: mAya ? '✓' : '?',
        label: '登记词条涉及 Ph- / Ph-like B-ALL、AYA 儿童启发方案或 E1910 贝林妥欧单抗巩固',
        hard: false,
        got: mAya ? '标题/适应症含 Ph-/Ph-like、E1910、培门冬酶或贝林妥欧单抗巩固相关词条' : '快照摘要未结构化标注 Ph-/Ph-like 要求，标为待确认',
        req: '档案关注 AYA/Ph- B-ALL 诱导与 MRD 驱动贝林妥欧单抗巩固研究，以方案原文为准'
      })
    } else if (prefSubtype === 'all_t_etp') {
      var mT = /t[-\s]?all|etp[-\s]?all|t[-\s]?cell|early\s+t[-\s]?cell|nelarabine|venetoclax|notch1|奈拉滨|维奈克拉|前体\s*t/i.test(haystack)
      out.push({
        state: mT ? '✓' : '?',
        label: '登记词条涉及 T-ALL / ETP-ALL、奈拉滨或维奈克拉联合方案',
        hard: false,
        got: mT ? '标题/适应症含 T-ALL、ETP-ALL、奈拉滨或维奈克拉相关词条' : '快照摘要未结构化标注 T-ALL/ETP-ALL 要求，标为待确认',
        req: '档案关注 T-ALL / ETP-ALL 靶向联合方案与 allo-HSCT 桥接研究，以方案原文为准'
      })
    } else if (prefSubtype === 'all_relapsed_cart_ino') {
      var mRr = /relapsed|refractory|car[-\s]?t|cd19|cd22|inotuzumab|mini[-\s]?hyper[-\s]?cvd|inaticabtagene|brexucabtagene|obecabtagene|cnct19|allo[-\s]?hsct|复发|难治|奥加伊妥珠|纳基奥仑赛/i.test(haystack)
      out.push({
        state: mRr ? '✓' : '?',
        label: '登记词条涉及复发/难治或 MRD 阳性挽救、CD19 CAR-T、奥加伊妥珠单抗（InO）或 allo-HSCT',
        hard: false,
        got: mRr ? '标题/适应症含 r/r B-ALL、CD19 CAR-T（纳基奥仑赛）或奥加伊妥珠单抗词条' : '快照摘要未结构化标注复发难治挽救要求，标为待确认',
        req: '档案关注复发/难治或 MRD 持续阳性成人 ALL 细胞免疫与 ADC 挽救研究'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-27）',
      req: '实时在招且符合全部年龄/分子分型/脏器功能入排标准——以 ClinicalTrials.gov 官方登记页与血液肿瘤中心核实为准'
    })

    return out
  }

  function score(itemListOrFacts, prefs) {
    var list = Array.isArray(itemListOrFacts) ? itemListOrFacts : items(itemListOrFacts || {}, prefs || {})
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      var failReason = '未满足硬性条件（疾病相关性或受试人群为成人急性淋巴细胞白血病患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-27'
      return {
        items: list,
        pct: 0,
        ok: 0,
        matched: 0,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: failReason,
        note: failReason
      }
    }
    if (comparable.length < 2) {
      var okLow = comparable.filter(function (i) { return i.state === '✓' }).length
      var lowReason = '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-27'
      return {
        items: list,
        pct: null,
        ok: okLow,
        matched: okLow,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: lowReason,
        note: lowReason
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    var okReason = '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-27'
    return {
      items: list,
      pct: pct,
      ok: ok,
      matched: ok,
      m: comparable.length,
      checked: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: okReason,
      note: okReason
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  var api = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }

  global.TRIAL_MATCH = api
  global.AllTrialMatch = api
})(typeof window !== 'undefined' ? window : globalThis)
