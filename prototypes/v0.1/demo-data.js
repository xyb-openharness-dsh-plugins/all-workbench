/* 成人急性淋巴细胞白血病（Adult ALL · 小急淋宝 AllPal · NCCN #22）演示种子（唯一同源，供原型与 SQLite 共同读取）
 * 严格声明：0 患者/家属访谈 · 0 临床审核 · 虚构合成示例。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-27',
  METRIC_GROUPS: [
    { key: 'bm_mrd_response', title: '1. 骨髓形态学与微小残留病（MRD）' },
    { key: 'ph_bcr_abl_kinetics', title: '2. Ph+ 分子定量与激酶域耐药' },
    { key: 'cns_leukemia_shield', title: '3. 中枢神经系统白血病（CNSL）防线' },
    { key: 'crs_icans_immunotox', title: '4. 双抗/CAR-T CRS 与 ICANS 监测' },
    { key: 'peg_asp_coag_metabolic', title: '5. 培门冬酶（PEG-Asp）凝血与胰肝代谢防线' },
    { key: 'ino_tki_sos_cardiac', title: '6. 奥加伊妥珠单抗与 TKI SOS/VOD 及心血管防线' },
    { key: 'hematology_recovery', title: '7. 血液学三系与骨髓抑制恢复' },
    { key: 'immune_chimerism', title: '8. 免疫球蛋白与异基因移植嵌合度' },
    { key: 'performance_nutrition', title: '9. 体能状态与生活质量' }
  ],
  METRIC_DEFS: [
    { key: 'BM_BLAST_PCT', title: '骨髓涂片原始/幼稚淋系细胞比例', shortTitle: '骨髓原始细胞', category: 'bm_mrd_response', unit: '%', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#1e5a8a', refText: '<5.0% 为形态学完全缓解（CR），≥20% 为确诊/形态学复发' },
    { key: 'FLOW_MRD_PCT', title: '多参数流式细胞术微小残留病（10色）', shortTitle: '流式 MRD', category: 'bm_mrd_response', unit: '%', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2b6cb0', refText: '<0.01%（<10⁻⁴）为流式 MRD 阴性；≥0.01% 须启动贝林妥欧单抗清除' },
    { key: 'MRD_STATUS_GRADE', title: 'MRD 深度与分子缓解分级（0–3级）', shortTitle: 'MRD 分级', category: 'bm_mrd_response', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#6b4c9a', refText: '离散 0–3 级：0=深度分子/NGS 阴性(<10⁻⁶/CMR) · 1=流式阴性 · 2=MRD 阳性(0.01–0.99%) · 3=高负荷/未缓解' },

    { key: 'BCR_ABL1_IS_PCT', title: 'BCR::ABL1 (p190/p210) RQ-PCR 定量比值', shortTitle: 'BCR::ABL1', category: 'ph_bcr_abl_kinetics', unit: '%', decimals: 3, chartMode: 'curve', changeMode: 'abs', color: '#c05621', refText: '≤0.10% 为 MMR；<0.01% 或 0.000% 为完全分子学缓解（CMR）；反弹 ≥0.1% 须查 ABL1 T315I' },

    { key: 'CNS_LEUKEMIA_GRADE', title: '脑脊液中枢受累分级（CNS1–CNS3）', shortTitle: 'CNS 分级', category: 'cns_leukemia_shield', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#8b2635', refText: '离散 1–3 级：1=CNS1(阴性) · 2=CNS2(WBC<5但见原始细胞) · 3=CNS3(WBC≥5伴原始细胞或脑膜受累)' },
    { key: 'CSF_WBC', title: '腰穿脑脊液有核白细胞计数', shortTitle: 'CSF WBC', category: 'cns_leukemia_shield', unit: 'cells/μL', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#b83280', refText: '正常 0–5 cells/μL；Ph+ 无化疗方案全程须完成 12–15 次预防性三联鞘注' },

    { key: 'CRS_ICANS_GRADE', title: 'ASTCT CRS / ICANS 最高毒性分级（0–4级）', shortTitle: 'CRS/ICANS', category: 'crs_icans_immunotox', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#d97706', ctcaeTerm: 'ASTCT CRS/ICANS', refText: '离散 0–4 级：0=无反应 · 1=单纯发热≥38℃ · 2=低血压/低氧(须停泵+地塞米松±托珠单抗) · 3–4=重度危象' },
    { key: 'SERUM_FERRITIN', title: '血清铁蛋白（炎症风暴标志物）', shortTitle: '铁蛋白', category: 'crs_icans_immunotox', unit: 'ng/mL', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#b7791f', refText: '正常 30–400 ng/mL；>2000–5000 ng/mL 警惕重度 CRS/HLH' },
    { key: 'SERUM_IL6', title: '血清白细胞介素-6 浓度', shortTitle: 'IL-6', category: 'crs_icans_immunotox', unit: 'pg/mL', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#dd6b20', refText: '正常 <7.0 pg/mL；双抗/CAR-T CRS 期间动态追踪以指导托珠单抗时机' },

    { key: 'FIBRINOGEN', title: '血浆纤维蛋白原浓度（PEG-Asp 防线）', shortTitle: '纤维蛋白原', category: 'peg_asp_coag_metabolic', unit: 'g/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#9b2c2c', refText: '正常 2.00–4.00 g/L；<1.00 g/L 必须输注冷沉淀（避免普通 FFP 抵消门冬酶药效）' },
    { key: 'AT3_ACTIVITY', title: '抗凝血酶 III（AT-III）活性', shortTitle: 'AT-III', category: 'peg_asp_coag_metabolic', unit: '%', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#c53030', refText: '正常 80%–120%；<60% 高凝易发颅内静脉窦血栓（CVST），需补 AT-III + 低分子肝素' },
    { key: 'TRIGLYCERIDES', title: '血清甘油三酯（门冬酶脂代谢）', shortTitle: '甘油三酯', category: 'peg_asp_coag_metabolic', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#b7791f', refText: '正常 <1.70 mmol/L；用药期间低脂饮食(<20 g/d)，显著升高需贝特类干预' },
    { key: 'SERUM_LIPASE', title: '血清脂肪酶（门冬急性胰腺炎防线）', shortTitle: '脂肪酶', category: 'peg_asp_coag_metabolic', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#d69e2e', refText: '正常 13–60 U/L；>3×ULN 伴腹痛确诊门冬相关急性胰腺炎即终身停用门冬酶' },

    { key: 'TBIL', title: '血清总胆红素（InO SOS/VOD 防线）', shortTitle: '总胆红素', category: 'ino_tki_sos_cardiac', unit: 'μmol/L', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#975a16', refText: '正常 3.4–20.5 μmol/L；>34.2 伴肝大/腹水/体重增>5% 警惕 SOS/VOD（拟移植者 InO ≤2 周期）' },
    { key: 'ALT', title: '丙氨酸氨基转移酶（TKI/门冬肝功）', shortTitle: 'ALT', category: 'ino_tki_sos_cardiac', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#744210', refText: '正常 7–40 U/L；TKI 联用三唑类抗真菌药期间须监测肝酶' },
    { key: 'QTC_INTERVAL', title: '12 导联心电图 QTcF 间期', shortTitle: 'QTcF', category: 'ino_tki_sos_cardiac', unit: 'ms', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#4c51bf', refText: '正常 <450 ms；TKI 联用唑类抗真菌药时 ≥480–500 ms 需调药防室速' },

    { key: 'ANC', title: '中性粒细胞绝对值', shortTitle: 'ANC', category: 'hematology_recovery', unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2f855a', ctcaeTerm: 'Neutrophil count decreased', refText: '正常 1.80–6.30 ×10⁹/L；CR 标准要求 ≥1.0；<0.5 为粒缺须加强抗感染预防' },
    { key: 'PLT', title: '血小板计数', shortTitle: 'PLT', category: 'hematology_recovery', unit: '×10⁹/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', ctcaeTerm: 'Platelet count decreased', refText: '正常 100–300 ×10⁹/L；CR 标准要求 ≥100；<20 预防性输注血小板' },
    { key: 'HB', title: '血红蛋白浓度', shortTitle: 'Hb', category: 'hematology_recovery', unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#c53030', ctcaeTerm: 'Anemia', refText: '正常 120–160 g/L；无化疗双抗模式较传统化疗显著减少输血依赖' },

    { key: 'DONOR_CHIMERISM_PCT', title: '骨髓/外周血供者嵌合率（STR-PCR）', shortTitle: '供者嵌合度', category: 'immune_chimerism', unit: '%', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#0f766e', refText: 'allo-HSCT 后目标 ≥95.0%–100.0%（完全供者嵌合）；未移植自体造血记为 0.0%' },
    { key: 'SERUM_IGG', title: '血清免疫球蛋白 G 浓度', shortTitle: '血清 IgG', category: 'immune_chimerism', unit: 'g/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#047857', refText: '正常 7.0–16.0 g/L；贝林妥欧单抗/CAR-T 后 <4.0 g/L 评估定期 IVIG 替代' },

    { key: 'KPS_SCORE', title: 'Karnofsky 体能状态评分', shortTitle: 'KPS 评分', category: 'performance_nutrition', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#1d4ed8', refText: '90–100 分正常生活与工作，70–80 分自理，便携泵日间治疗可维持高体能' },
    { key: 'ALB', title: '血清白蛋白（营养与渗漏评估）', shortTitle: '白蛋白', category: 'performance_nutrition', unit: 'g/L', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#0369a1', refText: '正常 35.0–50.0 g/L；培门冬酶或双抗期 <30 g/L 需警惕水肿/渗漏并补充白蛋白' }
  ],
  TRIAL_SAMPLES: [
    {
      nctId: 'NCT02003222',
      title: '贝林妥欧单抗联合巩固化疗对比标准巩固化疗用于成人初诊 Ph- B-ALL 达 MRD 阴性缓解后的随机对照 III 期研究（ECOG-ACRIN E1910）',
      fullTitle: 'Phase III Randomized Trial of Blinatumomab for Newly Diagnosed BCR-ABL-Negative B Lineage Acute Lymphoblastic Leukemia in Adults (ECOG-ACRIN E1910)',
      conditions: ['Adult B-Cell Acute Lymphoblastic Leukemia', 'Ph-Negative B-ALL', 'MRD-Negative Complete Remission'],
      interventions: ['Blinatumomab (28 mcg/day × 28d × 4 cycles) + Consolidation Chemotherapy', 'Consolidation Chemotherapy Alone'],
      phase: 'PHASE3',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      hasChinaSite: false,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT02003222'
    },
    {
      nctId: 'NCT05594784',
      title: '奥雷巴替尼（三代 BCR::ABL1 TKI）联合贝林妥欧单抗「无化疗（Chemo-free）」一线治疗成人初诊 Ph+ ALL 的中国多中心 II 期研究',
      fullTitle: 'Olverembatinib Combined With Blinatumomab as Chemotherapy-Free Frontline Treatment in Adult Patients With Newly Diagnosed Philadelphia Chromosome-Positive Acute Lymphoblastic Leukemia (Ph+ ALL)',
      conditions: ['Philadelphia Chromosome Positive Acute Lymphoblastic Leukemia (Ph+ ALL)', 'BCR::ABL1 Positive B-ALL', 'T315I Mutation'],
      interventions: ['Olverembatinib (40 mg QOD) + Blinatumomab (28-day continuous infusion × 4–5 cycles) + 12 doses Triple Intrathecal Prophylaxis'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT05594784'
    },
    {
      nctId: 'NCT03263572',
      title: '普纳替尼或达沙替尼联合贝林妥欧单抗无化疗方案治疗成人 Ph+ ALL 并追踪 NGS-MRD <10⁻⁶ 豁免移植的 II 期研究',
      fullTitle: 'Phase II Study of Blinatumomab and Ponatinib (or Dasatinib) in Adults With Newly Diagnosed or Relapsed/Refractory Philadelphia Chromosome-Positive Acute Lymphoblastic Leukemia',
      conditions: ['Ph+ Acute Lymphoblastic Leukemia', 'BCR-ABL1 Positive ALL', 'Minimal Residual Disease (NGS-MRD)'],
      interventions: ['Ponatinib (30 mg -> 15 mg QD) + Blinatumomab + 12–15 Intrathecal Chemotherapies'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: false,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT03263572'
    },
    {
      nctId: 'NCT04684147',
      title: '纳基奥仑赛（CNCT19，抗 CD19 CAR-T）治疗成人复发/难治或 MRD 持续阳性 B-ALL 的中国多中心注册 II 期研究',
      fullTitle: 'Phase II Multicenter Study of Inaticabtagene Autoleucel (CNCT19, Anti-CD19 CAR-T) in Adult Patients With Relapsed or Refractory B-Cell Acute Lymphoblastic Leukemia',
      conditions: ['Relapsed or Refractory Adult B-Cell Acute Lymphoblastic Leukemia', 'MRD-Positive B-ALL', 'Ph-like B-ALL'],
      interventions: ['Inaticabtagene Autoleucel (Anti-CD19 CAR-T Cells) following Fludarabine/Cyclophosphamide Lymphodepletion'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT04684147'
    },
    {
      nctId: 'NCT01371630',
      title: '奥加伊妥珠单抗（InO）联合低强度 Mini-Hyper-CVD 及序贯贝林妥欧单抗治疗老年（≥60岁）或 r/r B-ALL 并监测 SOS/VOD 的研究',
      fullTitle: 'Inotuzumab Ozogamicin Plus Mini-Hyper-CVD Followed by Blinatumomab in Older Adults With Newly Diagnosed or Relapsed/Refractory B-Cell Acute Lymphoblastic Leukemia',
      conditions: ['Older Adult B-Cell Acute Lymphoblastic Leukemia', 'Relapsed/Refractory CD22+ B-ALL'],
      interventions: ['Fractionated Low-Dose Inotuzumab Ozogamicin (InO) + Mini-Hyper-CVD + Blinatumomab + Ursodiol SOS/VOD Prophylaxis'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT01371630'
    },
    {
      nctId: 'NCT05268003',
      title: '维奈克拉联合奈拉滨或含培门冬酶方案治疗成人及 AYA 早期前体 T 急淋（ETP-ALL）与高危 T-ALL 的多中心研究',
      fullTitle: 'Multicenter Trial of Venetoclax Combined With Pediatric-Inspired Pegaspargase Regimen or Nelarabine in Adolescent and Adult Early T-Cell Precursor ALL (ETP-ALL) and High-Risk T-ALL',
      conditions: ['T-Cell Acute Lymphoblastic Leukemia (T-ALL)', 'Early T-Cell Precursor ALL (ETP-ALL)', 'AYA Acute Lymphoblastic Leukemia'],
      interventions: ['Venetoclax + Pegaspargase-Based Chemotherapy / Nelarabine Consolidation -> Allo-HSCT'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isAllSpecific: true,
      url: 'https://clinicaltrials.gov/study/NCT05268003'
    }
  ],
  profiles: [
    {
      id: 'profile-a',
      name: '林建国（模拟档案 A · 52岁）',
      ageYears: 52,
      tag: 'Ph+ B-ALL (BCR::ABL1 p190 · 非 IKZF1 plus) · 无化疗 TKI+双抗 CMR 豁免移植',
      headline: '52 岁男性，Ph+ B-ALL（p190 阳性，无 IKZF1 plus，CNS1）。一线采用「奥雷巴替尼/普纳替尼 + 贝林妥欧单抗 × 4 周期 + 12 次三联鞘注」全无化疗方案，3 个月达深度 CMR（0.000%）及 NGS-MRD <10⁻⁶ 豁免一线移植，现 TKI 维持 KPS 100 分。',
      anchorDate: '2026-04-08',
      anchorLabel: 'Ph+ 无化疗双联启治',
      actionPlan: '【病历原话照录】3 个月里程碑 BCR::ABL1 p190 达 0.000%（CMR）且 IGH NGS-MRD <10⁻⁶，无 IKZF1 plus 缺失，MDT 讨论豁免一线 allo-HSCT；已完成 4 周期贝林妥欧单抗及全部 12 次预防性三联鞘注。继续三代 TKI 维持口服，每 3 个月复查外周血/骨髓 BCR::ABL1 定量、血常规、肝功、心电图 QTcF 及血清 IgG；若 BCR::ABL1 反弹 ≥0.1% 立即送检 ABL1 激酶域突变。',
      dashKeys: ['BCR_ABL1_IS_PCT', 'MRD_STATUS_GRADE', 'CRS_ICANS_GRADE', 'SERUM_IGG'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-04-08',
        lineageSite: '骨髓及外周血（初诊 WBC 34.2×10⁹/L，HB 82 g/L，PLT 28×10⁹/L，骨髓原始淋系细胞 84.5%）',
        immunophenotypeText: '10 色流式免疫分型：CD19(+ 98%)、CD10(强+)、CD22(+ 95%)、CD34(+)、TdT(+)、cCD79a(+)、CD20(- 8%)，伴髓系抗原 CD13(+) 共表达，符合前体 B 细胞急性淋巴细胞白血病表型。',
        whoSubtypeText: 'B 淋巴母细胞白血病伴 BCR::ABL1 融合（Ph+ B-ALL · WHO 5th / ICC 原话）',
        cytogeneticsMolText: '核型 46,XY,t(9;22)(q34;q11.2)[18]/46,XY[2]；多重 RQ-PCR 证实 BCR::ABL1 e1a2（p190 型）阳性，基线定量 86.400%。',
        ikzf1KdText: 'MLPA 与 NGS 检测未见 IKZF1 plus 高危缺失（CDKN2A/2B、PAX5、TP53 野生型）；ABL1 激酶域测序未见 T315I 等耐药突变。',
        ageRiskStratumText: 'NCCN 成人（≥40 岁）Ph+ B-ALL 标危分子亚组（p190 阳性，非 IKZF1 plus，适合无化疗 TKI + 贝林妥欧单抗一线方案）。',
        cnsBaselineText: '2026-04-09 诊断性腰穿：脑脊液 WBC 1 cells/μL，蛋白 0.32 g/L，离心涂片及流式未见白血病细胞（CNS1）。',
        pathologyOrg: '北京某三甲血液病中心分子与流式实验室',
        reportRef: 'BM-2026-0408-PH190',
        subtypeLabel: 'Ph+ B-ALL (p190 · 非 IKZF1 plus)'
      },
      mrdAssessments: [
        { assessedOn: '2026-04-08', timepointLabel: '首诊基线', bmBlastPct: 84.5, flowMrdPct: 78.20, mrdStatusGrade: 3, bcrAbl1IsPct: 86.400, ngsMrdText: '克隆性 IGH 主克隆已建库（占总序列 81.4%）', abl1KdMutationText: '野生型（无 T315I）', reportNoteVerbatim: '初诊高白血病负荷，Ph+ p190 融合转录本高表达。', labOrg: '血液病中心分子室' },
        { assessedOn: '2026-05-08', timepointLabel: 'EOI 诱导结束 (Day 28)', bmBlastPct: 1.5, flowMrdPct: 0.00, mrdStatusGrade: 1, bcrAbl1IsPct: 0.042, ngsMrdText: '低水平残余 2.1×10⁻⁵', abl1KdMutationText: '未检出突变', reportNoteVerbatim: '达形态学 CR，10 色流式 MRD <0.01% 转阴，BCR::ABL1 下降 >3.3-log 达 MMR。', labOrg: '血液病中心分子室' },
        { assessedOn: '2026-07-10', timepointLabel: '3 个月里程碑 (C2 双抗后)', bmBlastPct: 1.0, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: 'IGH NGS-MRD <10⁻⁶ 阴性（不可检出）', abl1KdMutationText: '不可检出（CMR）', reportNoteVerbatim: '内参 ABL1 >100,000 拷贝，达严格 CMR/MR5.0 及 NGS-MRD 阴性，MDT 决定豁免一线 allo-HSCT。', labOrg: '血液病中心分子室' },
        { assessedOn: '2026-09-15', timepointLabel: 'C4 双抗巩固完成', bmBlastPct: 0.8, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: '持续 <10⁻⁶ 阴性', abl1KdMutationText: '不可检出', reportNoteVerbatim: '持续深度分子学缓解，结束贝林妥欧单抗巩固转入 TKI 单药维持。', labOrg: '血液病中心分子室' },
        { assessedOn: '2026-11-20', timepointLabel: 'TKI 维持期随访', bmBlastPct: 1.0, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: '持续 <10⁻⁶ 阴性', abl1KdMutationText: '不可检出', reportNoteVerbatim: '持续深度 CMR，三系造血正常。', labOrg: '血液病中心分子室' }
      ],
      treatments: [
        { courseKind: 'ph_plus_chemo_free_tki_blina', title: '激素预减瘤+三代TKI启治', regimenText: '地塞米松 10 mg/m²/d × 7d 预减瘤 + 奥雷巴替尼 40 mg qod（或普纳替尼 30 mg qd）口服启治 + 预防性三联鞘注 #1–#3', startDate: '2026-04-08', endDate: '2026-04-14', itInjectionCnt: 3, cycleCount: 1, cumulativeNote: '无细胞毒化疗，外周血原始细胞 5 天清零', statusText: '已完成', org: '血液肿瘤科' },
        { courseKind: 'ph_plus_chemo_free_tki_blina', title: 'TKI+贝林妥欧单抗 C1–C4', regimenText: '贝林妥欧单抗 C1 阶梯泵入（9 μg/d d1–7 → 28 μg/d d8–28）+ C2–C4 全量 28 μg/d × 28d 便携微泵日间治疗，同步三代 TKI 与三联鞘注 #4–#10', startDate: '2026-04-15', endDate: '2026-09-15', itInjectionCnt: 7, cycleCount: 4, cumulativeNote: '3 个月达 CMR 0.000% + NGS <10⁻⁶，豁免一线移植', statusText: '已完成', org: '血液肿瘤日间病房' },
        { courseKind: 'ph_plus_chemo_free_tki_blina', title: 'TKI维持+12次鞘注收官', regimenText: '三代 TKI 维持剂量口服（普纳替尼 15 mg qd / 奥雷巴替尼 40 mg qod）+ 第 11–12 次三联鞘注收官 + SMZ-TMP 防 PJP', startDate: '2026-09-16', endDate: null, itInjectionCnt: 2, cycleCount: 1, cumulativeNote: '累计完成 12 次预防性三联鞘注，KPS 100 分重返岗位', statusText: '维持随访中', org: '血液肿瘤门诊' }
      ],
      labs: [
        /* 组 1: BM_BLAST_PCT, FLOW_MRD_PCT, MRD_STATUS_GRADE */
        { metricKey: 'BM_BLAST_PCT', date: '2026-04-08', carePhase: '首诊基线', value: 84.5, unit: '%', method: '骨髓涂片', org: '血液病中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-05-08', carePhase: '诱导结束 EOI', value: 1.5, unit: '%', method: '骨髓涂片', org: '血液病中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-07-10', carePhase: '3个月里程碑', value: 1.0, unit: '%', method: '骨髓涂片', org: '血液病中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-09-15', carePhase: 'C4巩固完成', value: 0.8, unit: '%', method: '骨髓涂片', org: '血液病中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-11-20', carePhase: 'TKI维持期', value: 1.0, unit: '%', method: '骨髓涂片', org: '血液病中心' },

        { metricKey: 'FLOW_MRD_PCT', date: '2026-04-08', carePhase: '首诊基线', value: 78.20, unit: '%', method: '10色流式', org: '血液病中心' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-05-08', carePhase: '诱导结束 EOI', value: 0.00, unit: '%', method: '10色流式', org: '血液病中心', note: '<0.01% 流式迅速转阴' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-07-10', carePhase: '3个月里程碑', value: 0.00, unit: '%', method: '10色流式', org: '血液病中心' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-09-15', carePhase: 'C4巩固完成', value: 0.00, unit: '%', method: '10色流式', org: '血液病中心' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-11-20', carePhase: 'TKI维持期', value: 0.00, unit: '%', method: '10色流式', org: '血液病中心' },

        { metricKey: 'MRD_STATUS_GRADE', date: '2026-04-08', carePhase: '首诊基线', value: 3, unit: '级', method: '综合评估', org: '血液病中心', note: '初诊高负荷' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-05-08', carePhase: '诱导结束 EOI', value: 1, unit: '级', method: '综合评估', org: '血液病中心', note: '流式阴性，PCR 0.042%' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-07-10', carePhase: '3个月里程碑', value: 0, unit: '级', method: '综合评估', org: '血液病中心', note: 'CMR + NGS <10⁻⁶ 豁免移植' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-09-15', carePhase: 'C4巩固完成', value: 0, unit: '级', method: '综合评估', org: '血液病中心' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-11-20', carePhase: 'TKI维持期', value: 0, unit: '级', method: '综合评估', org: '血液病中心' },

        /* 组 2: BCR_ABL1_IS_PCT */
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-04-08', carePhase: '首诊基线', value: 86.400, unit: '%', method: 'RQ-PCR p190', org: '血液病中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-05-08', carePhase: '诱导结束 EOI', value: 0.042, unit: '%', method: 'RQ-PCR p190', org: '血液病中心', note: '首月达 MMR (≤0.10%)' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-07-10', carePhase: '3个月里程碑', value: 0.000, unit: '%', method: 'RQ-PCR p190', org: '血液病中心', note: '达 CMR (<0.001% 不可检出)' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-09-15', carePhase: 'C4巩固完成', value: 0.000, unit: '%', method: 'RQ-PCR p190', org: '血液病中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-11-20', carePhase: 'TKI维持期', value: 0.000, unit: '%', method: 'RQ-PCR p190', org: '血液病中心' },

        /* 组 3: CNS_LEUKEMIA_GRADE, CSF_WBC */
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-04-09', carePhase: '三联鞘注 #1', value: 1, unit: '级', method: '腰穿脑脊液流式', org: '血液病中心', note: 'CNS1 阴性' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-05-08', carePhase: '三联鞘注 #3', value: 1, unit: '级', method: '腰穿脑脊液流式', org: '血液病中心' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-07-10', carePhase: '三联鞘注 #6', value: 1, unit: '级', method: '腰穿脑脊液流式', org: '血液病中心' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-09-15', carePhase: '三联鞘注 #10', value: 1, unit: '级', method: '腰穿脑脊液流式', org: '血液病中心' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-11-20', carePhase: '三联鞘注 #12收官', value: 1, unit: '级', method: '腰穿脑脊液流式', org: '血液病中心' },

        { metricKey: 'CSF_WBC', date: '2026-04-09', carePhase: '三联鞘注 #1', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '血液病中心' },
        { metricKey: 'CSF_WBC', date: '2026-05-08', carePhase: '三联鞘注 #3', value: 2, unit: 'cells/μL', method: '脑脊液常规', org: '血液病中心' },
        { metricKey: 'CSF_WBC', date: '2026-07-10', carePhase: '三联鞘注 #6', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '血液病中心' },
        { metricKey: 'CSF_WBC', date: '2026-09-15', carePhase: '三联鞘注 #10', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '血液病中心' },
        { metricKey: 'CSF_WBC', date: '2026-11-20', carePhase: '三联鞘注 #12收官', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '血液病中心' },

        /* 组 4: CRS_ICANS_GRADE, SERUM_FERRITIN, SERUM_IL6 */
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-04-08', carePhase: '开机前基线', value: 0, unit: '级', method: 'ASTCT 评估', org: '血液病中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-04-16', carePhase: 'C1 d8 爬坡28μg/d', value: 1, unit: '级', method: 'ASTCT 评估', org: '血液病中心', note: '发热 38.6℃，ICE 10/10，地塞米松 10mg 退热未停泵' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-07-10', carePhase: 'C2 双抗巩固', value: 0, unit: '级', method: 'ASTCT 评估', org: '血液病中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-09-15', carePhase: 'C4 双抗完成', value: 0, unit: '级', method: 'ASTCT 评估', org: '血液病中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-11-20', carePhase: '维持期', value: 0, unit: '级', method: 'ASTCT 评估', org: '血液病中心' },

        { metricKey: 'SERUM_FERRITIN', date: '2026-04-08', carePhase: '基线', value: 580, unit: 'ng/mL', method: '化学发光', org: '血液病中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-04-16', carePhase: 'C1 d8 爬坡', value: 1260, unit: 'ng/mL', method: '化学发光', org: '血液病中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-07-10', carePhase: 'C2 巩固', value: 410, unit: 'ng/mL', method: '化学发光', org: '血液病中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-09-15', carePhase: 'C4 完成', value: 320, unit: 'ng/mL', method: '化学发光', org: '血液病中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-11-20', carePhase: '维持期', value: 265, unit: 'ng/mL', method: '化学发光', org: '血液病中心' },

        { metricKey: 'SERUM_IL6', date: '2026-04-08', carePhase: '基线', value: 8.5, unit: 'pg/mL', method: '细胞因子流式', org: '血液病中心' },
        { metricKey: 'SERUM_IL6', date: '2026-04-16', carePhase: 'C1 d8 爬坡', value: 64.0, unit: 'pg/mL', method: '细胞因子流式', org: '血液病中心' },
        { metricKey: 'SERUM_IL6', date: '2026-07-10', carePhase: 'C2 巩固', value: 4.2, unit: 'pg/mL', method: '细胞因子流式', org: '血液病中心' },
        { metricKey: 'SERUM_IL6', date: '2026-09-15', carePhase: 'C4 完成', value: 3.1, unit: 'pg/mL', method: '细胞因子流式', org: '血液病中心' },
        { metricKey: 'SERUM_IL6', date: '2026-11-20', carePhase: '维持期', value: 2.6, unit: 'pg/mL', method: '细胞因子流式', org: '血液病中心' },

        /* 组 5: PEG-Asp 凝血与胰肝代谢（无化疗方案全程正常） */
        { metricKey: 'FIBRINOGEN', date: '2026-04-08', carePhase: '基线', value: 3.15, unit: 'g/L', method: '凝血全套', org: '血液病中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-05-08', carePhase: 'EOI', value: 2.85, unit: 'g/L', method: '凝血全套', org: '血液病中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-07-10', carePhase: '3个月里程碑', value: 2.92, unit: 'g/L', method: '凝血全套', org: '血液病中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-09-15', carePhase: 'C4完成', value: 3.05, unit: 'g/L', method: '凝血全套', org: '血液病中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-11-20', carePhase: '维持期', value: 3.10, unit: 'g/L', method: '凝血全套', org: '血液病中心' },

        { metricKey: 'AT3_ACTIVITY', date: '2026-04-08', carePhase: '基线', value: 96, unit: '%', method: '发色底物法', org: '血液病中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-05-08', carePhase: 'EOI', value: 94, unit: '%', method: '发色底物法', org: '血液病中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-07-10', carePhase: '3个月里程碑', value: 98, unit: '%', method: '发色底物法', org: '血液病中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-09-15', carePhase: 'C4完成', value: 99, unit: '%', method: '发色底物法', org: '血液病中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-11-20', carePhase: '维持期', value: 101, unit: '%', method: '发色底物法', org: '血液病中心' },

        { metricKey: 'TRIGLYCERIDES', date: '2026-04-08', carePhase: '基线', value: 1.35, unit: 'mmol/L', method: '生化血脂', org: '血液病中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-05-08', carePhase: 'EOI', value: 1.42, unit: 'mmol/L', method: '生化血脂', org: '血液病中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-07-10', carePhase: '3个月里程碑', value: 1.28, unit: 'mmol/L', method: '生化血脂', org: '血液病中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-09-15', carePhase: 'C4完成', value: 1.30, unit: 'mmol/L', method: '生化血脂', org: '血液病中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-11-20', carePhase: '维持期', value: 1.25, unit: 'mmol/L', method: '生化血脂', org: '血液病中心' },

        { metricKey: 'SERUM_LIPASE', date: '2026-04-08', carePhase: '基线', value: 32, unit: 'U/L', method: '生化胰酶', org: '血液病中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-05-08', carePhase: 'EOI', value: 35, unit: 'U/L', method: '生化胰酶', org: '血液病中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-07-10', carePhase: '3个月里程碑', value: 30, unit: 'U/L', method: '生化胰酶', org: '血液病中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-09-15', carePhase: 'C4完成', value: 28, unit: 'U/L', method: '生化胰酶', org: '血液病中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-11-20', carePhase: '维持期', value: 29, unit: 'U/L', method: '生化胰酶', org: '血液病中心' },

        /* 组 6: TBIL, ALT, QTC_INTERVAL */
        { metricKey: 'TBIL', date: '2026-04-08', carePhase: '基线', value: 14.2, unit: 'μmol/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'TBIL', date: '2026-05-08', carePhase: '联用抗真菌药', value: 19.8, unit: 'μmol/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'TBIL', date: '2026-07-10', carePhase: 'TKI降阶维持', value: 15.0, unit: 'μmol/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'TBIL', date: '2026-09-15', carePhase: 'C4完成', value: 13.6, unit: 'μmol/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'TBIL', date: '2026-11-20', carePhase: '维持期', value: 12.8, unit: 'μmol/L', method: '肝功能', org: '血液病中心' },

        { metricKey: 'ALT', date: '2026-04-08', carePhase: '基线', value: 26, unit: 'U/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'ALT', date: '2026-05-08', carePhase: '联用抗真菌药', value: 68, unit: 'U/L', method: '肝功能', org: '血液病中心', note: '1级轻度升高，护肝后回落' },
        { metricKey: 'ALT', date: '2026-07-10', carePhase: 'TKI降阶维持', value: 32, unit: 'U/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'ALT', date: '2026-09-15', carePhase: 'C4完成', value: 25, unit: 'U/L', method: '肝功能', org: '血液病中心' },
        { metricKey: 'ALT', date: '2026-11-20', carePhase: '维持期', value: 22, unit: 'U/L', method: '肝功能', org: '血液病中心' },

        { metricKey: 'QTC_INTERVAL', date: '2026-04-08', carePhase: '基线', value: 418, unit: 'ms', method: '12导联心电图', org: '血液病中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-05-08', carePhase: '联用抗真菌药', value: 448, unit: 'ms', method: '12导联心电图', org: '血液病中心', note: '<450 ms 安全上限内' },
        { metricKey: 'QTC_INTERVAL', date: '2026-07-10', carePhase: 'TKI降阶维持', value: 426, unit: 'ms', method: '12导联心电图', org: '血液病中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-09-15', carePhase: 'C4完成', value: 422, unit: 'ms', method: '12导联心电图', org: '血液病中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-11-20', carePhase: '维持期', value: 420, unit: 'ms', method: '12导联心电图', org: '血液病中心' },

        /* 组 7: ANC, PLT, HB */
        { metricKey: 'ANC', date: '2026-04-08', carePhase: '首诊基线', value: 0.65, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'ANC', date: '2026-05-08', carePhase: 'EOI', value: 2.45, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'ANC', date: '2026-07-10', carePhase: 'C2完成', value: 3.10, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'ANC', date: '2026-09-15', carePhase: 'C4完成', value: 3.35, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'ANC', date: '2026-11-20', carePhase: '维持期', value: 3.60, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },

        { metricKey: 'PLT', date: '2026-04-08', carePhase: '首诊基线', value: 28, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'PLT', date: '2026-05-08', carePhase: 'EOI', value: 186, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'PLT', date: '2026-07-10', carePhase: 'C2完成', value: 215, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'PLT', date: '2026-09-15', carePhase: 'C4完成', value: 228, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'PLT', date: '2026-11-20', carePhase: '维持期', value: 234, unit: '×10⁹/L', method: '血常规', org: '血液病中心' },

        { metricKey: 'HB', date: '2026-04-08', carePhase: '首诊基线', value: 82, unit: 'g/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'HB', date: '2026-05-08', carePhase: 'EOI', value: 116, unit: 'g/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'HB', date: '2026-07-10', carePhase: 'C2完成', value: 132, unit: 'g/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'HB', date: '2026-09-15', carePhase: 'C4完成', value: 138, unit: 'g/L', method: '血常规', org: '血液病中心' },
        { metricKey: 'HB', date: '2026-11-20', carePhase: '维持期', value: 142, unit: 'g/L', method: '血常规', org: '血液病中心' },

        /* 组 8: DONOR_CHIMERISM_PCT, SERUM_IGG */
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-04-08', carePhase: '自体造血', value: 0.0, unit: '%', method: '未移植基线', org: '血液病中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-05-08', carePhase: '自体造血', value: 0.0, unit: '%', method: '未移植', org: '血液病中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-07-10', carePhase: '豁免移植', value: 0.0, unit: '%', method: '未移植', org: '血液病中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-09-15', carePhase: '自体造血', value: 0.0, unit: '%', method: '未移植', org: '血液病中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-11-20', carePhase: '自体造血', value: 0.0, unit: '%', method: '未移植', org: '血液病中心' },

        { metricKey: 'SERUM_IGG', date: '2026-04-08', carePhase: '首诊基线', value: 10.60, unit: 'g/L', method: '免疫比浊', org: '血液病中心' },
        { metricKey: 'SERUM_IGG', date: '2026-05-08', carePhase: 'C1双抗后', value: 7.80, unit: 'g/L', method: '免疫比浊', org: '血液病中心' },
        { metricKey: 'SERUM_IGG', date: '2026-07-10', carePhase: 'C2双抗后', value: 5.60, unit: 'g/L', method: '免疫比浊', org: '血液病中心' },
        { metricKey: 'SERUM_IGG', date: '2026-09-15', carePhase: 'C4双抗后', value: 4.45, unit: 'g/L', method: '免疫比浊', org: '血液病中心', note: '轻度低丙球蛋白血症，无感染' },
        { metricKey: 'SERUM_IGG', date: '2026-11-20', carePhase: '维持期', value: 5.85, unit: 'g/L', method: '免疫比浊', org: '血液病中心', note: '内源性 IgG 稳步回升' },

        /* 组 9: KPS_SCORE, ALB */
        { metricKey: 'KPS_SCORE', date: '2026-04-08', carePhase: '首诊基线', value: 70, unit: '分', method: '门诊评估', org: '血液病中心' },
        { metricKey: 'KPS_SCORE', date: '2026-05-08', carePhase: 'EOI', value: 80, unit: '分', method: '门诊评估', org: '血液病中心' },
        { metricKey: 'KPS_SCORE', date: '2026-07-10', carePhase: '便携泵日间', value: 90, unit: '分', method: '门诊评估', org: '血液病中心' },
        { metricKey: 'KPS_SCORE', date: '2026-09-15', carePhase: 'C4完成', value: 95, unit: '分', method: '门诊评估', org: '血液病中心' },
        { metricKey: 'KPS_SCORE', date: '2026-11-20', carePhase: '维持期', value: 100, unit: '分', method: '门诊评估', org: '血液病中心', note: '已重返行政岗位' },

        { metricKey: 'ALB', date: '2026-04-08', carePhase: '首诊基线', value: 36.5, unit: 'g/L', method: '生化', org: '血液病中心' },
        { metricKey: 'ALB', date: '2026-05-08', carePhase: 'EOI', value: 39.2, unit: 'g/L', method: '生化', org: '血液病中心' },
        { metricKey: 'ALB', date: '2026-07-10', carePhase: 'C2巩固', value: 42.0, unit: 'g/L', method: '生化', org: '血液病中心' },
        { metricKey: 'ALB', date: '2026-09-15', carePhase: 'C4完成', value: 43.5, unit: 'g/L', method: '生化', org: '血液病中心' },
        { metricKey: 'ALB', date: '2026-11-20', carePhase: '维持期', value: 44.8, unit: 'g/L', method: '生化', org: '血液病中心' }
      ],
      cnsCrsLogs: [
        { loggedOn: '2026-04-16', csfCnsGrade: 1, csfWbc: 1, itDrugsNote: '第 1 次三联鞘注（MTX 15mg + Ara-C 40mg + 地塞米松 5mg）已完成', crsIcansGrade: 1, ferritinVal: 1260, il6Val: 64.0, iceScoreText: '10/10 分（书写/命名正常）', managementNote: 'C1 d8 爬坡至 28 μg/d 当晚发热 38.6℃，血压氧合正常，予地塞米松 10 mg IV 后 6 小时热退，未停泵。', org: '血液肿瘤病房' },
        { loggedOn: '2026-11-20', csfCnsGrade: 1, csfWbc: 1, itDrugsNote: '累计完成全部 12 次高密度预防性三联鞘注收官，脑脊液流式阴性', crsIcansGrade: 0, ferritinVal: 265, il6Val: 2.6, iceScoreText: '10/10 分', managementNote: 'C2–C4 巩固期全程 0 级 CRS/ICANS。', org: '血液肿瘤门诊' }
      ],
      pegAspLogs: [
        { loggedOn: '2026-11-20', fibrinogenGl: 3.10, at3Pct: 101, triglyceridesMmol: 1.25, lipaseUl: 29, interventionNote: 'Ph+ 无化疗方案全程未用培门冬酶，凝血、AT-III、甘油三酯与脂肪酶始终保持正常基线。', org: '血液病中心' }
      ],
      inoTkiSafetyLogs: [
        { assessedOn: '2026-05-08', regimenCycleText: '三代 TKI + 泊沙康唑预防期', tbilUmol: 19.8, altUl: 68, qtcfMs: 448, weightAscitesNote: '体重平稳，胸片无胸腔积液', udcaTkiNote: 'ALT 1 级轻度升高予双环醇+异甘草酸镁后回落，QTcF <450 ms 安全。', org: '血液肿瘤科' },
        { assessedOn: '2026-11-20', regimenCycleText: 'TKI 降阶维持期', tbilUmol: 12.8, altUl: 22, qtcfMs: 420, weightAscitesNote: '无水肿、无胸腔积液、血压 122/78 mmHg', udcaTkiNote: '3 个月达 CMR 后按方案降阶维持，肝功与心电图全程安全。', org: '血液肿瘤门诊' }
      ],
      chimerismQolLogs: [
        { loggedOn: '2026-11-20', donorChimerismPct: 0.0, serumIggGl: 5.85, kpsScore: 100, albGl: 44.8, gvhdCmvNote: '未行异基因移植（自体造血）；SMZ-TMP 防 PJP 与伐昔洛韦预防无感染。', rehabNote: '停双抗后 IgG 从 4.45 回升至 5.85 g/L；KPS 100 分，已重返行政工作与每日健步走。' }
      ],
      meds: [
        { name: '三代 BCR::ABL1 TKI（奥雷巴替尼 40 mg qod / 普纳替尼 15 mg qd 维持）', schedule: '严格按医嘱维持剂量规律口服，避免西柚及未经评估的强 CYP3A4 抑制剂', since: '2026-04-08', note: '3 个月达 CMR 后按方案降阶维持' },
        { name: '复方磺胺甲噁唑（SMZ-TMP）', schedule: '每周五、六、日口服 2 片（预防耶氏肺孢子菌肺炎 PJP）', since: '2026-04-15', note: '随访免疫重建情况由医生决定停药' }
      ],
      visitPrep: [
        { kind: 'question', content: '3 个月已达 CMR 且 NGS-MRD <10⁻⁶，现维持满 7 个月，下一次骨髓 vs 外周血 BCR::ABL1 复查频率如何安排？', sourceRef: 'BCR::ABL1 0.000% 持续 CMR', addedOn: '2026-11-22', answeredOn: null },
        { kind: 'question', content: '血清 IgG 已从 4.45 回升至 5.85 g/L，SMZ-TMP 和伐昔洛韦预防还需要继续服用多久？', sourceRef: '免疫球蛋白恢复', addedOn: '2026-11-24', answeredOn: null }
      ],
      feelings: [
        { kind: 'mrd_anxiety', notedOn: '2026-11-18', topic: '复查 3 个月后首次维持期定量前的紧张', body: '每次等 BCR::ABL1 报告出来的那两天还是会失眠，担心会不会反弹；看到 0.000% 才长舒一口气。（仅自己记录，不进复诊导出）', author: '患者本人', private: true }
      ],
      reports: [
        { reportKey: 'RPT-A1', title: '初诊骨髓流式、核型与 BCR::ABL1 p190 / MLPA 分子报告', kind: '骨髓流式与分子分型', reportedOn: '2026-04-08', sourceState: '原件已登记', keyFinding: 'Ph+ B-ALL (t(9;22) p190 86.400%)，CD19+ 98%，无 IKZF1 plus 缺失，ABL1 激酶域野生型，CNS1。' },
        { reportKey: 'RPT-A2', title: '3 个月里程碑骨髓 BCR::ABL1 定量与 IGH NGS-MRD 报告', kind: 'MRD与BCR::ABL1定量', reportedOn: '2026-07-10', sourceState: '原件已登记', keyFinding: 'BCR::ABL1 0.000%（CMR/MR5.0）且 IGH NGS-MRD <10⁻⁶ 阴性，MDT 讨论豁免一线 allo-HSCT。' }
      ],
      docs: [
        { name: '2026-04-08_初诊骨髓流式与BCR_ABL1_MLPA原件.pdf', docType: '分子与病理原件', docDate: '2026-04-08', state: '已核对' },
        { name: '2026-07-10_3个月CMR与NGS_MRD阴性报告.pdf', docType: 'MRD 里程碑原件', docDate: '2026-07-10', state: '已核对' },
        { name: '2026-11-20_第12次三联鞘注收官与维持期复查.pdf', docType: '脑脊液与化验原件', docDate: '2026-11-20', state: '已登记' }
      ],
      hospitals: [
        { name: '北京某三甲血液病中心', dept: '白血病诊疗中心 / 血液肿瘤日间病房', contact: '每周二上午随访门诊；便携微泵换袋热线已登记' }
      ],
      savedTrials: [
        { nctId: 'NCT05594784', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    },
    {
      id: 'profile-b',
      name: '苏晓航（模拟档案 B · 24岁 AYA）',
      ageYears: 24,
      tag: 'AYA Ph-like B-ALL (IGH::CRLF2 + JAK2 · CNS2) · 培门冬酶→双抗清零→allo-HSCT 100%嵌合',
      headline: '24 岁 AYA 男性，Ph-like B-ALL（IGH::CRLF2 重排 + JAK2 p.R683G + IKZF1 缺失，初诊高 WBC 68.5×10⁹/L 伴 CNS2）。CALGB 10403 诱导安全化解培门冬酶低纤（0.86 g/L）/低 AT-III（54%）并转 CNS1；EOI MRD 0.18% 阳性切入贝林妥欧单抗清零并完成同胞全相合 allo-HSCT，+90 天 100.0% 完全供者嵌合。',
      anchorDate: '2026-04-03',
      anchorLabel: 'CALGB 10403 诱导起点',
      actionPlan: '【病历原话照录】同胞全相合 allo-HSCT +90 天骨髓流式 MRD 0.00% 且 NGS-MRD <10⁻⁶ 阴性，STR-PCR 供者嵌合度 100.0% 完全供者嵌合，无 SOS/VOD（TBIL 13.0 μmol/L），来特莫韦预防下 CMV DNA 持续阴性。按计划逐步减量环孢素，每月复查嵌合度、骨髓 MRD、IgG 与肝功，准备明年春季返校完成研究生学业。',
      dashKeys: ['FLOW_MRD_PCT', 'FIBRINOGEN', 'DONOR_CHIMERISM_PCT', 'CNS_LEUKEMIA_GRADE'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-04-03',
        lineageSite: '骨髓及外周血（初诊高 WBC 68.5×10⁹/L，HB 76 g/L，PLT 22×10⁹/L，骨髓原始淋系细胞 89.0%）',
        immunophenotypeText: '10 色流式免疫分型：CD19(+ 99%)、CD10(+)、CD22(+)、CD34(+)、TdT(+)，表面 CRLF2（TSLPR）强阳性提示 Ph-like B-ALL。',
        whoSubtypeText: 'B 淋巴母细胞白血病伴 BCR::ABL1 样特征（Ph-like B-ALL · WHO 5th 原话）',
        cytogeneticsMolText: 'BCR::ABL1 RQ-PCR 阴性（0.000%）；FISH 与全转录组 RNA-seq 证实 IGH::CRLF2 融合重排阳性，伴 JAK2 p.R683G 激酶域激活突变。',
        ikzf1KdText: 'MLPA 检出 IKZF1 外显子 4–7 缺失；TP53 野生型。',
        ageRiskStratumText: 'NCCN AYA（15–39 岁）高危 B-ALL（Ph-like IGH::CRLF2 + JAK2 + IKZF1 缺失，初诊高 WBC 伴 CNS2）。',
        cnsBaselineText: '2026-04-04 首诊腰穿：CSF WBC 3 cells/μL（<5），但离心涂片与流式检出 1.2% CD19+/CRLF2+ 原始淋系细胞（CNS2）。',
        pathologyOrg: '上海某三甲医院血液科分子诊断中心',
        reportRef: 'BM-2026-0403-PHLIKE',
        subtypeLabel: 'AYA Ph-like B-ALL (IGH::CRLF2 + JAK2)'
      },
      mrdAssessments: [
        { assessedOn: '2026-04-03', timepointLabel: '首诊基线', bmBlastPct: 89.0, flowMrdPct: 83.40, mrdStatusGrade: 3, bcrAbl1IsPct: 0.000, ngsMrdText: 'IGH 克隆库已建立', abl1KdMutationText: '不适用（BCR::ABL1 阴性）', reportNoteVerbatim: '高白细胞初诊 Ph-like B-ALL，CRLF2 强阳性。', labOrg: '血液科流式与分子室' },
        { assessedOn: '2026-05-06', timepointLabel: 'CALGB 10403 诱导结束 EOI', bmBlastPct: 2.5, flowMrdPct: 0.18, mrdStatusGrade: 2, bcrAbl1IsPct: 0.000, ngsMrdText: 'NGS-MRD 阳性 1.9×10⁻³', abl1KdMutationText: '不适用', reportNoteVerbatim: '形态学 CR，但流式 MRD 0.18%（≥0.01%）持续阳性，触发即刻切入贝林妥欧单抗清除 MRD。', labOrg: '血液科流式与分子室' },
        { assessedOn: '2026-07-05', timepointLabel: '贝林妥欧单抗 C1 后', bmBlastPct: 1.0, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: 'IGH NGS-MRD <10⁻⁶ 彻底清零', abl1KdMutationText: '不适用', reportNoteVerbatim: '1 周期贝林妥欧单抗即实现流式与 NGS-MRD 双阴性，具备最佳移植窗口。', labOrg: '血液科流式与分子室' },
        { assessedOn: '2026-09-12', timepointLabel: 'allo-HSCT +30 天', bmBlastPct: 1.2, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: '持续 <10⁻⁶ 阴性', abl1KdMutationText: '不适用', reportNoteVerbatim: '同胞全相合移植顺利植活，STR-PCR 供者嵌合 99.8%。', labOrg: '血液科流式与分子室' },
        { assessedOn: '2026-11-18', timepointLabel: 'allo-HSCT +90 天', bmBlastPct: 0.8, flowMrdPct: 0.00, mrdStatusGrade: 0, bcrAbl1IsPct: 0.000, ngsMrdText: '持续 <10⁻⁶ 阴性', abl1KdMutationText: '不适用', reportNoteVerbatim: '100.0% 完全供者嵌合，持续深度无病生存。', labOrg: '血液科流式与分子室' }
      ],
      treatments: [
        { courseKind: 'aya_calgb10403_blina_e1910', title: 'CALGB 10403 含门冬诱导', regimenText: '长春新碱 + 柔红霉素 + 培门冬酶 2500 IU/m² d4 + 泼尼松 + 每周 2 次强化三联鞘注（共 6 次清除 CNS2）', startDate: '2026-04-04', endDate: '2026-05-06', itInjectionCnt: 6, cycleCount: 1, cumulativeNote: '安全化解门冬低纤 0.86/低 AT-III 54%，CNS2 转 CNS1', statusText: '已完成', org: '血液肿瘤科' },
        { courseKind: 'aya_calgb10403_blina_e1910', title: '贝林妥欧单抗 C1–C2 清MRD', regimenText: '针对 EOI MRD 0.18% 持续阳性，序贯 2 周期贝林妥欧单抗 28 μg/d × 28d 持续泵入 + 预防性鞘注 2 次', startDate: '2026-06-08', endDate: '2026-07-31', itInjectionCnt: 2, cycleCount: 2, cumulativeNote: '1 周期即实现流式 0.00% + NGS-MRD <10⁻⁶ 清零', statusText: '已完成', org: '血液肿瘤科' },
        { courseKind: 'cart_cd19_allo_hsct_salvage', title: '同胞全相合 allo-HSCT', regimenText: 'TBI/Cy 清髓预处理 + 胞姐 HLA 10/10 全相合外周血造血干细胞移植 + 熊去氧胆酸防 VOD + 来特莫韦防 CMV', startDate: '2026-08-12', endDate: null, itInjectionCnt: 0, cycleCount: 1, cumulativeNote: '+30d 99.8% → +90d 100.0% 完全供者嵌合，无 VOD', statusText: '移植后随访中', org: '造血干细胞移植中心' }
      ],
      labs: [
        /* 组 1 */
        { metricKey: 'BM_BLAST_PCT', date: '2026-04-03', carePhase: '首诊基线', value: 89.0, unit: '%', method: '骨髓涂片', org: '移植中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-05-06', carePhase: 'CALGB诱导EOI', value: 2.5, unit: '%', method: '骨髓涂片', org: '移植中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-07-05', carePhase: '双抗C1后', value: 1.0, unit: '%', method: '骨髓涂片', org: '移植中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 1.2, unit: '%', method: '骨髓涂片', org: '移植中心' },
        { metricKey: 'BM_BLAST_PCT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0.8, unit: '%', method: '骨髓涂片', org: '移植中心' },

        { metricKey: 'FLOW_MRD_PCT', date: '2026-04-03', carePhase: '首诊基线', value: 83.40, unit: '%', method: '10色流式', org: '移植中心' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-05-06', carePhase: 'CALGB诱导EOI', value: 0.18, unit: '%', method: '10色流式', org: '移植中心', note: 'EOI MRD 阳性触发贝林妥欧单抗' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-07-05', carePhase: '双抗C1后', value: 0.00, unit: '%', method: '10色流式', org: '移植中心', note: 'MRD 彻底清零' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 0.00, unit: '%', method: '10色流式', org: '移植中心' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0.00, unit: '%', method: '10色流式', org: '移植中心' },

        { metricKey: 'MRD_STATUS_GRADE', date: '2026-04-03', carePhase: '首诊基线', value: 3, unit: '级', method: '综合评估', org: '移植中心' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-05-06', carePhase: 'CALGB诱导EOI', value: 2, unit: '级', method: '综合评估', org: '移植中心', note: 'EOI MRD 0.18% 持续阳性' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-07-05', carePhase: '双抗C1后', value: 0, unit: '级', method: '综合评估', org: '移植中心', note: '双抗清零至 NGS <10⁻⁶' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-09-12', carePhase: 'HSCT +30d', value: 0, unit: '级', method: '综合评估', org: '移植中心' },
        { metricKey: 'MRD_STATUS_GRADE', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0, unit: '级', method: '综合评估', org: '移植中心' },

        /* 组 2: Ph-like 全程阴性 */
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-04-03', carePhase: '首诊基线', value: 0.000, unit: '%', method: 'RQ-PCR', org: '移植中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-05-06', carePhase: 'EOI', value: 0.000, unit: '%', method: 'RQ-PCR', org: '移植中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-07-05', carePhase: '双抗C1后', value: 0.000, unit: '%', method: 'RQ-PCR', org: '移植中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 0.000, unit: '%', method: 'RQ-PCR', org: '移植中心' },
        { metricKey: 'BCR_ABL1_IS_PCT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0.000, unit: '%', method: 'RQ-PCR', org: '移植中心' },

        /* 组 3: 初诊 CNS2 → 强化鞘注转 CNS1 */
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-04-04', carePhase: '首诊腰穿', value: 2, unit: '级', method: 'CSF流式', org: '移植中心', note: 'CNS2: CSF WBC 3 但见 1.2% 原始细胞' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-05-06', carePhase: '6次强化鞘注后', value: 1, unit: '级', method: 'CSF流式', org: '移植中心', note: '连续 3 次转阴降级 CNS1' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-07-05', carePhase: '双抗期鞘注', value: 1, unit: '级', method: 'CSF流式', org: '移植中心' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-09-12', carePhase: 'HSCT +30d', value: 1, unit: '级', method: 'CSF流式', org: '移植中心' },
        { metricKey: 'CNS_LEUKEMIA_GRADE', date: '2026-11-18', carePhase: 'HSCT +90d', value: 1, unit: '级', method: 'CSF流式', org: '移植中心' },

        { metricKey: 'CSF_WBC', date: '2026-04-04', carePhase: '首诊腰穿', value: 3, unit: 'cells/μL', method: '脑脊液常规', org: '移植中心' },
        { metricKey: 'CSF_WBC', date: '2026-05-06', carePhase: '6次强化鞘注后', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '移植中心' },
        { metricKey: 'CSF_WBC', date: '2026-07-05', carePhase: '双抗期鞘注', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '移植中心' },
        { metricKey: 'CSF_WBC', date: '2026-09-12', carePhase: 'HSCT +30d', value: 1, unit: 'cells/μL', method: '脑脊液常规', org: '移植中心' },
        { metricKey: 'CSF_WBC', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0, unit: 'cells/μL', method: '脑脊液常规', org: '移植中心' },

        /* 组 4: CRS/ICANS */
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-04-03', carePhase: '基线', value: 0, unit: '级', method: 'ASTCT 评估', org: '移植中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-05-06', carePhase: 'EOI', value: 0, unit: '级', method: 'ASTCT 评估', org: '移植中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-06-10', carePhase: '双抗C1 d2', value: 1, unit: '级', method: 'ASTCT 评估', org: '移植中心', note: '轻度发热 38.3℃，24h 消退' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-09-12', carePhase: 'HSCT +30d', value: 0, unit: '级', method: 'ASTCT 评估', org: '移植中心' },
        { metricKey: 'CRS_ICANS_GRADE', date: '2026-11-18', carePhase: 'HSCT +90d', value: 0, unit: '级', method: 'ASTCT 评估', org: '移植中心' },

        { metricKey: 'SERUM_FERRITIN', date: '2026-04-03', carePhase: '基线', value: 640, unit: 'ng/mL', method: '化学发光', org: '移植中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-05-06', carePhase: 'EOI', value: 520, unit: 'ng/mL', method: '化学发光', org: '移植中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-06-10', carePhase: '双抗C1 d2', value: 890, unit: 'ng/mL', method: '化学发光', org: '移植中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-09-12', carePhase: 'HSCT +30d', value: 610, unit: 'ng/mL', method: '化学发光', org: '移植中心' },
        { metricKey: 'SERUM_FERRITIN', date: '2026-11-18', carePhase: 'HSCT +90d', value: 480, unit: 'ng/mL', method: '化学发光', org: '移植中心' },

        { metricKey: 'SERUM_IL6', date: '2026-04-03', carePhase: '基线', value: 11.2, unit: 'pg/mL', method: '细胞因子流式', org: '移植中心' },
        { metricKey: 'SERUM_IL6', date: '2026-05-06', carePhase: 'EOI', value: 5.8, unit: 'pg/mL', method: '细胞因子流式', org: '移植中心' },
        { metricKey: 'SERUM_IL6', date: '2026-06-10', carePhase: '双抗C1 d2', value: 38.5, unit: 'pg/mL', method: '细胞因子流式', org: '移植中心' },
        { metricKey: 'SERUM_IL6', date: '2026-09-12', carePhase: 'HSCT +30d', value: 4.5, unit: 'pg/mL', method: '细胞因子流式', org: '移植中心' },
        { metricKey: 'SERUM_IL6', date: '2026-11-18', carePhase: 'HSCT +90d', value: 3.2, unit: 'pg/mL', method: '细胞因子流式', org: '移植中心' },

        /* 组 5: PEG-Asp 典型低纤 0.86 / 低 AT-III 54% / 高 TG 4.85 化解 */
        { metricKey: 'FIBRINOGEN', date: '2026-04-03', carePhase: '基线', value: 2.95, unit: 'g/L', method: '凝血全套', org: '移植中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-04-24', carePhase: '培门冬酶 d10 谷值', value: 0.86, unit: 'g/L', method: '凝血全套', org: '移植中心', note: '<1.0 立即输冷沉淀 10U 回升' },
        { metricKey: 'FIBRINOGEN', date: '2026-07-05', carePhase: '双抗免疫期', value: 2.68, unit: 'g/L', method: '凝血全套', org: '移植中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-09-12', carePhase: 'HSCT +30d', value: 2.82, unit: 'g/L', method: '凝血全套', org: '移植中心' },
        { metricKey: 'FIBRINOGEN', date: '2026-11-18', carePhase: 'HSCT +90d', value: 2.90, unit: 'g/L', method: '凝血全套', org: '移植中心' },

        { metricKey: 'AT3_ACTIVITY', date: '2026-04-03', carePhase: '基线', value: 98, unit: '%', method: '发色底物法', org: '移植中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-04-24', carePhase: '培门冬酶 d10 谷值', value: 54, unit: '%', method: '发色底物法', org: '移植中心', note: '<60% 补 AT-III + 依诺肝素防 CVST' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-07-05', carePhase: '双抗免疫期', value: 92, unit: '%', method: '发色底物法', org: '移植中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-09-12', carePhase: 'HSCT +30d', value: 95, unit: '%', method: '发色底物法', org: '移植中心' },
        { metricKey: 'AT3_ACTIVITY', date: '2026-11-18', carePhase: 'HSCT +90d', value: 99, unit: '%', method: '发色底物法', org: '移植中心' },

        { metricKey: 'TRIGLYCERIDES', date: '2026-04-03', carePhase: '基线', value: 1.18, unit: 'mmol/L', method: '生化血脂', org: '移植中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-04-24', carePhase: '培门冬酶 d10', value: 4.85, unit: 'mmol/L', method: '生化血脂', org: '移植中心', note: '极低脂饮食 + 非诺贝特干预' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-07-05', carePhase: '双抗免疫期', value: 1.56, unit: 'mmol/L', method: '生化血脂', org: '移植中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-09-12', carePhase: 'HSCT +30d', value: 1.62, unit: 'mmol/L', method: '生化血脂', org: '移植中心' },
        { metricKey: 'TRIGLYCERIDES', date: '2026-11-18', carePhase: 'HSCT +90d', value: 1.32, unit: 'mmol/L', method: '生化血脂', org: '移植中心' },

        { metricKey: 'SERUM_LIPASE', date: '2026-04-03', carePhase: '基线', value: 28, unit: 'U/L', method: '生化胰酶', org: '移植中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-04-24', carePhase: '培门冬酶 d10', value: 46, unit: 'U/L', method: '生化胰酶', org: '移植中心', note: '<60 排除胰腺炎' },
        { metricKey: 'SERUM_LIPASE', date: '2026-07-05', carePhase: '双抗免疫期', value: 31, unit: 'U/L', method: '生化胰酶', org: '移植中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-09-12', carePhase: 'HSCT +30d', value: 34, unit: 'U/L', method: '生化胰酶', org: '移植中心' },
        { metricKey: 'SERUM_LIPASE', date: '2026-11-18', carePhase: 'HSCT +90d', value: 29, unit: 'U/L', method: '生化胰酶', org: '移植中心' },

        /* 组 6: TBIL, ALT, QTC_INTERVAL */
        { metricKey: 'TBIL', date: '2026-04-03', carePhase: '基线', value: 11.5, unit: 'μmol/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'TBIL', date: '2026-05-06', carePhase: '培门冬酶诱导后', value: 28.5, unit: 'μmol/L', method: '肝功能', org: '移植中心', note: '1级轻度升高，熊去氧胆酸后消退' },
        { metricKey: 'TBIL', date: '2026-07-05', carePhase: '双抗后', value: 12.4, unit: 'μmol/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'TBIL', date: '2026-09-12', carePhase: 'HSCT +30d VOD窗', value: 16.2, unit: 'μmol/L', method: '肝功能', org: '移植中心', note: '排除 SOS/VOD' },
        { metricKey: 'TBIL', date: '2026-11-18', carePhase: 'HSCT +90d', value: 13.0, unit: 'μmol/L', method: '肝功能', org: '移植中心' },

        { metricKey: 'ALT', date: '2026-04-03', carePhase: '基线', value: 22, unit: 'U/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'ALT', date: '2026-05-06', carePhase: '培门冬酶诱导后', value: 82, unit: 'U/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'ALT', date: '2026-07-05', carePhase: '双抗后', value: 24, unit: 'U/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'ALT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 35, unit: 'U/L', method: '肝功能', org: '移植中心' },
        { metricKey: 'ALT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 26, unit: 'U/L', method: '肝功能', org: '移植中心' },

        { metricKey: 'QTC_INTERVAL', date: '2026-04-03', carePhase: '基线', value: 406, unit: 'ms', method: '12导联心电图', org: '移植中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-05-06', carePhase: 'EOI', value: 415, unit: 'ms', method: '12导联心电图', org: '移植中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-07-05', carePhase: '双抗后', value: 410, unit: 'ms', method: '12导联心电图', org: '移植中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-09-12', carePhase: 'HSCT +30d', value: 418, unit: 'ms', method: '12导联心电图', org: '移植中心' },
        { metricKey: 'QTC_INTERVAL', date: '2026-11-18', carePhase: 'HSCT +90d', value: 412, unit: 'ms', method: '12导联心电图', org: '移植中心' },

        /* 组 7 */
        { metricKey: 'ANC', date: '2026-04-03', carePhase: '首诊基线', value: 0.48, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'ANC', date: '2026-05-06', carePhase: 'EOI', value: 1.92, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'ANC', date: '2026-07-05', carePhase: '双抗C1后', value: 2.85, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'ANC', date: '2026-09-12', carePhase: 'HSCT +30d', value: 2.15, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'ANC', date: '2026-11-18', carePhase: 'HSCT +90d', value: 3.25, unit: '×10⁹/L', method: '血常规', org: '移植中心' },

        { metricKey: 'PLT', date: '2026-04-03', carePhase: '首诊基线', value: 22, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'PLT', date: '2026-05-06', carePhase: 'EOI', value: 145, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'PLT', date: '2026-07-05', carePhase: '双抗C1后', value: 198, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'PLT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 132, unit: '×10⁹/L', method: '血常规', org: '移植中心' },
        { metricKey: 'PLT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 185, unit: '×10⁹/L', method: '血常规', org: '移植中心' },

        { metricKey: 'HB', date: '2026-04-03', carePhase: '首诊基线', value: 76, unit: 'g/L', method: '血常规', org: '移植中心' },
        { metricKey: 'HB', date: '2026-05-06', carePhase: 'EOI', value: 108, unit: 'g/L', method: '血常规', org: '移植中心' },
        { metricKey: 'HB', date: '2026-07-05', carePhase: '双抗C1后', value: 124, unit: 'g/L', method: '血常规', org: '移植中心' },
        { metricKey: 'HB', date: '2026-09-12', carePhase: 'HSCT +30d', value: 112, unit: 'g/L', method: '血常规', org: '移植中心' },
        { metricKey: 'HB', date: '2026-11-18', carePhase: 'HSCT +90d', value: 130, unit: 'g/L', method: '血常规', org: '移植中心' },

        /* 组 8: 99.8% -> 100.0% 完全供者嵌合 */
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-04-03', carePhase: '移植前', value: 0.0, unit: '%', method: '自体造血', org: '移植中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-05-06', carePhase: '移植前', value: 0.0, unit: '%', method: '自体造血', org: '移植中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-07-05', carePhase: '配型就绪', value: 0.0, unit: '%', method: '自体造血', org: '移植中心' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-09-12', carePhase: 'HSCT +30d', value: 99.8, unit: '%', method: 'STR-PCR', org: '移植中心', note: '完全供者嵌合' },
        { metricKey: 'DONOR_CHIMERISM_PCT', date: '2026-11-18', carePhase: 'HSCT +90d', value: 100.0, unit: '%', method: 'STR-PCR', org: '移植中心', note: '100% 完全供者嵌合' },

        { metricKey: 'SERUM_IGG', date: '2026-04-03', carePhase: '基线', value: 11.40, unit: 'g/L', method: '免疫比浊', org: '移植中心' },
        { metricKey: 'SERUM_IGG', date: '2026-05-06', carePhase: 'EOI', value: 8.20, unit: 'g/L', method: '免疫比浊', org: '移植中心' },
        { metricKey: 'SERUM_IGG', date: '2026-07-05', carePhase: '双抗后', value: 5.10, unit: 'g/L', method: '免疫比浊', org: '移植中心' },
        { metricKey: 'SERUM_IGG', date: '2026-09-12', carePhase: 'HSCT +30d', value: 6.40, unit: 'g/L', method: '免疫比浊', org: '移植中心', note: '移植期预防性补充 IVIG' },
        { metricKey: 'SERUM_IGG', date: '2026-11-18', carePhase: 'HSCT +90d', value: 7.50, unit: 'g/L', method: '免疫比浊', org: '移植中心' },

        /* 组 9 */
        { metricKey: 'KPS_SCORE', date: '2026-04-03', carePhase: '首诊基线', value: 60, unit: '分', method: '门诊评估', org: '移植中心' },
        { metricKey: 'KPS_SCORE', date: '2026-05-06', carePhase: 'EOI', value: 80, unit: '分', method: '门诊评估', org: '移植中心' },
        { metricKey: 'KPS_SCORE', date: '2026-07-05', carePhase: '双抗后', value: 90, unit: '分', method: '门诊评估', org: '移植中心' },
        { metricKey: 'KPS_SCORE', date: '2026-09-12', carePhase: 'HSCT +30d', value: 80, unit: '分', method: '门诊评估', org: '移植中心' },
        { metricKey: 'KPS_SCORE', date: '2026-11-18', carePhase: 'HSCT +90d', value: 90, unit: '分', method: '门诊评估', org: '移植中心', note: '准备明年春季返校读研' },

        { metricKey: 'ALB', date: '2026-04-03', carePhase: '基线', value: 37.0, unit: 'g/L', method: '生化', org: '移植中心' },
        { metricKey: 'ALB', date: '2026-05-06', carePhase: '培门冬酶后', value: 31.2, unit: 'g/L', method: '生化', org: '移植中心', note: '补充人血白蛋白后回升' },
        { metricKey: 'ALB', date: '2026-07-05', carePhase: '双抗后', value: 41.5, unit: 'g/L', method: '生化', org: '移植中心' },
        { metricKey: 'ALB', date: '2026-09-12', carePhase: 'HSCT +30d', value: 38.6, unit: 'g/L', method: '生化', org: '移植中心' },
        { metricKey: 'ALB', date: '2026-11-18', carePhase: 'HSCT +90d', value: 42.4, unit: 'g/L', method: '生化', org: '移植中心' }
      ],
      cnsCrsLogs: [
        { loggedOn: '2026-04-04', csfCnsGrade: 2, csfWbc: 3, itDrugsNote: '首诊 CNS2（1.2% 原始细胞），立即启动每周 2 次强化三联鞘注', crsIcansGrade: 0, ferritinVal: 640, il6Val: 11.2, iceScoreText: '10/10 分', managementNote: '连续 6 次鞘注后脑脊液流式连续 3 次阴性转 CNS1。', org: '血液肿瘤科' },
        { loggedOn: '2026-06-10', csfCnsGrade: 1, csfWbc: 1, itDrugsNote: '双抗前预防鞘注阴性', crsIcansGrade: 1, ferritinVal: 890, il6Val: 38.5, iceScoreText: '10/10 分', managementNote: '双抗 C1 d2 轻度发热 38.3℃，24h 消退，无 ICANS。', org: '血液肿瘤科' }
      ],
      pegAspLogs: [
        { loggedOn: '2026-04-24', fibrinogenGl: 0.86, at3Pct: 54, triglyceridesMmol: 4.85, lipaseUl: 46, interventionNote: 'CALGB 10403 培门冬酶 d10 谷值：即刻输注冷沉淀 10U（复查回升至 1.65 g/L）、补 AT-III + 依诺肝素预防 CVST，极低脂饮食 + 非诺贝特降脂，脂肪酶正常排除胰腺炎。', org: '血液肿瘤科' }
      ],
      inoTkiSafetyLogs: [
        { assessedOn: '2026-09-12', regimenCycleText: 'allo-HSCT +30d VOD 窗口期', tbilUmol: 16.2, altUl: 35, qtcfMs: 418, weightAscitesNote: '每日体重平稳，无肝区痛及腹水', udcaTkiNote: '全程口服熊去氧胆酸预防，排除 SOS/VOD。', org: '造血干细胞移植中心' }
      ],
      chimerismQolLogs: [
        { loggedOn: '2026-11-18', donorChimerismPct: 100.0, serumIggGl: 7.50, kpsScore: 90, albGl: 42.4, gvhdCmvNote: '100.0% 完全供者嵌合；来特莫韦预防下 CMV DNA 持续阴性；仅 +30d 轻度 I 度皮肤皮疹已消退。', rehabNote: '居家恢复良好，KPS 90 分，计划明年春季返校完成研究生学业。' }
      ],
      meds: [
        { name: '环孢素 A（CsA）', schedule: '按血药谷浓度调整口服剂量，+90 天后按医嘱阶梯减量', since: '2026-08-12', note: '预防移植物抗宿主病（GVHD）' },
        { name: '来特莫韦（Letermovir）', schedule: '480 mg qd 口服（联用 CsA 时减半至 240 mg qd）', since: '2026-08-18', note: '移植后 CMV 激活预防' }
      ],
      visitPrep: [
        { kind: 'question', content: '+90 天供者嵌合度 100.0% 且无活动性 GVHD，环孢素下一步减停节奏如何安排？', sourceRef: 'STR-PCR 100.0%', addedOn: '2026-11-20', answeredOn: null },
        { kind: 'question', content: '移植后免疫重建期间，明年春季返校上课前哪些灭活疫苗可以开始评估补种？', sourceRef: '移植后免疫重建', addedOn: '2026-11-23', answeredOn: null }
      ],
      feelings: [
        { kind: 'pump_stress', notedOn: '2026-09-15', topic: '出层流仓后的恢复心情', body: '在仓里那三周每天数着粒细胞和血小板爬升，现在看到 100% 嵌合和 MRD 阴性，终于敢重新规划回学校写论文了。（私密记录，不导出）', author: '患者本人', private: true }
      ],
      reports: [
        { reportKey: 'RPT-B1', title: '初诊 Ph-like B-ALL (IGH::CRLF2 + JAK2) 转录组与腰穿 CNS2 报告', kind: '骨髓流式与分子分型', reportedOn: '2026-04-03', sourceState: '原件已登记', keyFinding: 'IGH::CRLF2 重排 + JAK2 p.R683G + IKZF1 缺失，BCR::ABL1 阴性，首诊 CNS2。' },
        { reportKey: 'RPT-B2', title: 'allo-HSCT +90 天 STR-PCR 供者嵌合度与 NGS-MRD 报告', kind: '凝血胰肝与嵌合度', reportedOn: '2026-11-18', sourceState: '原件已登记', keyFinding: '骨髓及外周血 T 细胞 100.0% 完全供者嵌合，流式 MRD 0.00% 及 NGS-MRD <10⁻⁶ 阴性。' }
      ],
      docs: [
        { name: '2026-04-03_Ph_like_CRLF2_JAK2_RNAseq原件.pdf', docType: '分子与转录组原件', docDate: '2026-04-03', state: '已核对' },
        { name: '2026-07-05_贝林妥欧单抗后MRD清零报告.pdf', docType: 'MRD 里程碑原件', docDate: '2026-07-05', state: '已核对' },
        { name: '2026-11-18_移植后90天100%嵌合度报告.pdf', docType: '移植随访原件', docDate: '2026-11-18', state: '已登记' }
      ],
      hospitals: [
        { name: '上海某三甲医院', dept: '血液科 / 造血干细胞移植中心', contact: '移植随访专病门诊周四上午' }
      ],
      savedTrials: [
        { nctId: 'NCT04684147', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    }
  ]
}
