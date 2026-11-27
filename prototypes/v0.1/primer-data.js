/* 36 号 · 疾病概要（成人急性淋巴细胞白血病 Adult Acute Lymphoblastic Leukemia · 小急淋宝 AllPal · NCCN #22）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '成人急性淋巴细胞白血病（Adult Acute Lymphoblastic Leukemia · ICD-10: C91.0）',
  brand: '小急淋宝 AllPal',
  updated: '2026-11-27',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供成人及 AYA 急性淋巴细胞白血病患者与家属背景认知及血液肿瘤复诊沟通准备，不构成诊断、危险度分层推算或个体化处方推荐。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '成人急性淋巴细胞白血病（Adult ALL）占成人急性白血病的 20%–25%，依据 WHO 5th / ICC 造血与淋巴组织肿瘤分类及 NCCN Adult ALL 指南，核心分子疾病谱包括费城染色体阳性 B-ALL（Ph+，t(9;22) BCR::ABL1 p190/p210，占成人 B-ALL 25%–30%）、Ph 样 B-ALL（Ph-like，CRLF2/JAK2/ABL-class 融合）、Ph 阴性标危/高危 B-ALL（KMT2A/TP53/低亚二倍体）以及 T 细胞急淋与早期前体 T 急淋（T-ALL / ETP-ALL）。',
      points: [
        'WHO 5th 分子分型与年龄双轴分层：现代诊疗将细胞遗传学、RNA-seq 融合基因、IKZF1 plus 缺失谱与年龄分层（AYA 15–39 岁 vs 成人 40–64 岁 vs 老年 ≥65 岁）共同作为决策基石；本工作台仅原话照录医院骨髓与分子报告，绝不自动推算分型或危险度。',
        '微小残留病（MRD）为核心里程碑：诱导结束（EOI 第 4 周）与 3 个月里程碑的 10 色流式 MRD（<0.01%）、BCR::ABL1 RQ-PCR（CMR <0.01%）及高通量 NGS-MRD（<10⁻⁶）决定后续巩固策略及能否豁免异基因造血干细胞移植（allo-HSCT）。',
        '全程多维度安全防线：围绕中枢神经系统白血病（CNSL）12–15 次三联鞘注、双抗/CAR-T 细胞因子释放与神经毒性（CRS/ICANS）、培门冬酶低纤维蛋白原/AT-III/高甘油三酯防线、奥加伊妥珠单抗 SOS/VOD 及移植供者嵌合度建立结构化随访。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Acute Lymphoblastic Leukemia (Adult ALL, NCCN #22)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/category_1',
          note: '官方目录入口（需注册访问原件）'
        },
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Adult Acute Lymphoblastic Leukemia Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/leukemia/patient/adult-all-treatment-pdq',
          note: 'NCI 成人急性淋巴细胞白血病权威患者科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有骨髓病理、MRD 判读、TKI/双抗调量与移植时机决策均归血液肿瘤专科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Acute Lymphoblastic Leukemia Guidelines (Adult ALL #22)', '公开条目', { url: 'https://www.nccn.org/guidelines/category_1', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐 Ph+/Ph-like/Ph-/T-ALL 分型、AYA CALGB 10403、E1910 双抗巩固与 Chemo-free 路径'],
          ['WHO 5th / ICC / ASTCT', 'WHO 5th 淋巴造血分类与 ASTCT CRS/ICANS 分级共识', '2022–2025 国际共识', { nolink: true, text: '公开文献口径已核', note: '对齐 BCR::ABL1、Ph-like、ETP-ALL 免疫表型定义与 ASTCT 0–4 级 CRS/ICANS 离散标准' }, '明确 9 大随访指标分组与 MRD/CNS/CRS 离散散点字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '骨髓抑制（ANC/PLT/Hb）、培门冬酶低纤/高血脂/胰腺炎、肝功 TBIL/ALT 与 QTcF 间期对照'],
          ['ClinicalTrials.gov', '成人急性淋巴细胞白血病临床试验离线快照（6 项代表性研究）', '2026-11-27', { url: 'https://clinicaltrials.gov/search?cond=Adult+Acute+Lymphoblastic+Leukemia', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Acute Lymphoblastic Leukemia Guidelines (#22)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/category_1',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.cancer.gov/types/leukemia/patient/adult-all-treatment-pdq',
        rationale: '严格按照 NCCN #22 与 NCI Adult ALL PDQ 公开分类，依次呈现 Ph+ 无化疗靶向免疫双联、AYA 儿童启发方案与 E1910 巩固、成人/老年 Hyper-CVAD 及 InO 方案、T-ALL/ETP-ALL 方案与 CAR-T/allo-HSCT，不作个体排序推荐。'
      },
      intro: '成人 ALL 已全面迈入 MRD 驱动的「靶向 + 免疫 + 细胞治疗」整合时代，不同分子亚型与年龄段对应的治疗骨架及毒性防线各有侧重。',
      points: [
        'Ph+ B-ALL 无化疗双联与 12–15 次鞘注：三代/二代 TKI（普纳替尼/奥雷巴替尼/达沙替尼）+ 贝林妥欧单抗（4–5 周期）+ 全程 12–15 次预防性三联鞘注（因无全身 HD-MTX）；3 个月达 CMR 且无 IKZF1 plus 者可评估豁免一线移植。',
        'AYA（15–39 岁）儿童启发方案与 E1910 双抗巩固：采用含培门冬酶的 CALGB 10403 / GRAALL 方案，诱导期密切监控纤维蛋白原（<1.0 g/L 输冷沉淀）、AT-III（<60% 防颅内静脉窦血栓）、甘油三酯与脂肪酶；Ph- B-ALL 巩固期序贯 4 周期贝林妥欧单抗显著延长总生存。',
        '成人/老年方案与奥加伊妥珠单抗（InO）SOS/VOD 防线：≥40 岁可用 Hyper-CVAD ± 利妥昔单抗（CD20 ≥20%）+ 双抗，≥60 岁可用 Mini-Hyper-CVD + 分次低剂量 InO + 双抗；拟行 allo-HSCT 者 InO 严禁超过 2 周期并全程口服熊去氧胆酸预防 SOS/VOD。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体方案、调量与移植取舍需要问你的医生。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Adult Acute Lymphoblastic Leukemia Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          url: 'https://www.cancer.gov/types/leukemia/patient/adult-all-treatment-pdq',
          secondaryUrl: 'https://www.cancer.gov/types/leukemia/patient/adult-all-treatment-pdq',
          note: '成人 ALL 分型治疗、双抗、CAR-T 与异基因移植循证科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与长期随访护航',
      intro: '国际与中国血液肿瘤多中心协作组正加速推进三代 TKI 联合贝林妥欧单抗免移植验证（NCT05594784 / NCT03263572）、NGS-MRD <10⁻⁶ 指导减负、CD19 CAR-T（纳基奥仑赛 / Obe-cel）前移及 ETP-ALL 维奈克拉联合方案研究。',
      points: [
        '双抗/CAR-T 后低丙种球蛋白血症与感染预防：持续清除 CD19+ B 细胞常导致血清 IgG 下降，若 <4.0 g/L 或伴反复感染需评估 IVIG 替代，并按医嘱服用 SMZ-TMP 防 PJP 与抗病毒预防。',
        '异基因移植（allo-HSCT）后嵌合度与维持管理：高危 Ph-like、ETP-ALL、KMT2A 重排或 MRD 持续阳性者移植后需定期复查 STR-PCR 供者嵌合度（目标 ≥99%–100%）、流式/NGS MRD 与 CMV 监测（来特莫韦预防）。',
        '长期生存质量与心理支持：便携式双抗微泵日间治疗与无化疗模式正让越来越多患者维持 KPS 90–100 分回归工作学习；情绪与照护随记默认开启三出口私密隔离。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Adult Acute Lymphoblastic Leukemia Clinical Trials Registry',
          version: '2026-11-27 快照',
          original: false,
          url: 'https://clinicaltrials.gov/search?cond=Adult+Acute+Lymphoblastic+Leukemia',
          secondaryUrl: 'https://clinicaltrials.gov/search?cond=Adult+Acute+Lymphoblastic+Leukemia',
          note: '登记状态一律未核实，请以官方登记页与主诊医生核实为准'
        }
      ]
    }
  ]
}
