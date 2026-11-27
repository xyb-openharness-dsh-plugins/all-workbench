/* 成人急性淋巴细胞白血病（Adult Acute Lymphoblastic Leukemia · 小急淋宝 AllPal · NCCN #22）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/家属视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 成人 ALL 数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期推算类、危险度推算类或入选资格类列名；
 *   B. WHO 5th / ICC 骨髓形态、流式免疫分型、BCR::ABL1 p190/p210、Ph-like（CRLF2/JAK2/ABL-class）、IKZF1 plus、TP53/KMT2A/NOTCH1 及 MRD/CNSL 结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组 23 项核心指标（含 MRD_STATUS_GRADE / CNS_LEUKEMIA_GRADE / CRS_ICANS_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 Ph+ B-ALL p190 · 无化疗 TKI+双抗 CMR / AYA Ph-like B-ALL · 双抗清零+allo-HSCT）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 确诊或诱导启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「无化疗 TKI+贝林妥欧单抗启治」「CALGB 10403 诱导与移植随访起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE / ASTCT / NCCN 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 首诊基线 / 诱导结束 EOI / 3个月里程碑 / 贝林妥欧单抗巩固 / allo-HSCT 随访 / 维持期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 10色流式 MRD / RQ-PCR / ClonoSEQ NGS / STR-PCR / 凝血与生化 / 12导联心电图
  org           TEXT,            -- 检验/影像机构或「患者自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、成人急性淋巴细胞白血病专属临床实体（7） ---------- */

/* 1. 骨髓形态、流式免疫分型、细胞遗传学与分子遗传原话照录 */
CREATE TABLE IF NOT EXISTS all_pathology (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date             TEXT,            -- 初诊骨穿/分子检测报告日期
  lineage_site              TEXT NOT NULL,   -- 如 骨髓及外周血（初诊 WBC 34.2×10⁹/L，原始淋系 84.5%）
  immunophenotype_text      TEXT NOT NULL,   -- 流式免疫分型原话（CD19/CD10/CD22/CD20/TdT/CRLF2/cCD3/CD7）
  who_subtype_text          TEXT,            -- WHO 5th / ICC 成人 ALL 亚型病历原话（工作台绝不推算）
  cytogenetics_mol_text     TEXT,            -- 核型、FISH、RQ-PCR 与 RNA-seq 原话（BCR::ABL1 p190/p210、IGH::CRLF2、JAK2、KMT2A、TP53）
  ikzf1_kd_text             TEXT,            -- IKZF1 plus 缺失谱与 ABL1 激酶域（T315I）突变检测原话
  age_risk_stratum_text     TEXT,            -- NCCN 年龄分层（AYA 15–39 岁 / 成人 ≥40 岁 / 老年 ≥65 岁）与分子分层病历原话
  cns_baseline_text         TEXT,            -- 首诊诊断性腰穿脑脊液流式与 CNS1/CNS2/CNS3 原话
  pathology_org             TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. MRD 里程碑与 BCR::ABL1 / NGS-MRD 分子动力学评估记录 */
CREATE TABLE IF NOT EXISTS mrd_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- baseline / eoi_d28 / milestone_3m / post_blina / post_hsct_d30 / post_hsct_d90
  bm_blast_pct          REAL,            -- 骨髓涂片原始+幼稚淋系细胞比例（%）
  flow_mrd_pct          REAL,            -- 10 色多参数流式 MRD（%，灵敏度 0.01%）
  mrd_status_grade      INTEGER,         -- MRD 深度综合分级（0–3 离散节点）
  bcr_abl1_is_pct       REAL,            -- BCR::ABL1 (p190/p210) RQ-PCR 定量比值（%）
  ngs_mrd_text          TEXT,            -- IGH/TRG 高通量测序 NGS-MRD 原话（如 <10⁻⁶ 阴性）
  abl1_kd_mutation_text TEXT,            -- ABL1 激酶域耐药突变（如 T315I 野生型）原话
  report_note_verbatim  TEXT,            -- 血液病理与分子检验科原话照录
  lab_org               TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 成人 ALL 靶向免疫、儿童启发化疗、CAR-T 与异基因移植治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- ph_plus_chemo_free_tki_blina / aya_calgb10403_blina_e1910 / adult_hyper_cvad_ino_mini_cvd / t_all_etp_nelarabine_venetoclax / cart_cd19_allo_hsct_salvage / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  it_injection_cnt INTEGER,           -- 预防性/治疗性三联鞘内注射次数
  cycle_count      INTEGER,           -- 周期数
  cumulative_note  TEXT,              -- 关键剂量与里程碑备注（如 12次三联鞘注、豁免一线移植 / 同胞全相合 allo-HSCT）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 维持随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 中枢神经系统白血病（CNSL）鞘注与双抗/CAR-T CRS/ICANS 监护日志 */
CREATE TABLE IF NOT EXISTS cns_crs_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  csf_cns_grade         INTEGER,         -- CNS 分级（1=CNS1, 2=CNS2, 3=CNS3 离散节点）
  csf_wbc               REAL,            -- 脑脊液白细胞计数（cells/μL）
  it_drugs_note         TEXT,            -- 同期三联鞘注药物与累计次序
  crs_icans_grade       INTEGER,         -- ASTCT CRS / ICANS 最高等级（0–4 离散节点）
  ferritin_val          REAL,            -- 血清铁蛋白（ng/mL）
  il6_val               REAL,            -- 血清 IL-6（pg/mL）
  ice_score_text        TEXT,            -- ICE 神经认知评分（如 10/10 分）
  management_note       TEXT,            -- 阶梯爬坡、地塞米松预激或托珠单抗处置原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. 培门冬酶（PEG-Asp）凝血、抗凝血酶与胰肝血脂防线日志 */
CREATE TABLE IF NOT EXISTS peg_asp_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  fibrinogen_gl         REAL,            -- 血浆纤维蛋白原（g/L，<1.0 需输冷沉淀）
  at3_pct               REAL,            -- 抗凝血酶 III 活性（%，<60% 防 CVST 血栓）
  triglycerides_mmol    REAL,            -- 血清甘油三酯（mmol/L）
  lipase_ul             REAL,            -- 血清脂肪酶（U/L，>3×ULN 伴腹痛排查胰腺炎）
  intervention_note     TEXT,            -- 冷沉淀输注、低分子肝素预防、低脂饮食或停药原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 奥加伊妥珠单抗（InO）SOS/VOD 与 TKI 肝功/QTc 心血管安全日志 */
CREATE TABLE IF NOT EXISTS ino_tki_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_cycle_text   TEXT,            -- 当前方案与周期
  tbil_umol            REAL,            -- 血清总胆红素（μmol/L，SOS/VOD 防线）
  alt_ul               REAL,            -- 丙氨酸氨基转移酶 ALT（U/L）
  qtcf_ms              REAL,            -- 12 导联心电图 QTcF（ms）
  weight_ascites_note  TEXT,            -- 体重变化、肝区痛/腹水或胸腔积液排查原话
  udca_tki_note        TEXT,            -- 熊去氧胆酸预防、抗真菌药相互作用与 TKI 调量原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. 异基因移植供者嵌合度、免疫球蛋白与体能营养随访日志 */
CREATE TABLE IF NOT EXISTS chimerism_qol_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  donor_chimerism_pct  REAL,            -- STR-PCR 供者嵌合率（%，未移植为 0.0%）
  serum_igg_gl         REAL,            -- 血清 IgG（g/L，<4.0 评估 IVIG）
  kps_score            INTEGER,         -- Karnofsky 体能评分（0–100）
  alb_gl               REAL,            -- 血清白蛋白（g/L）
  gvhd_cmv_note        TEXT,            -- 急性/慢性 GVHD、来特莫韦防 CMV 与 SMZ-TMP 防 PJP 原话
  rehab_note           TEXT,            -- 居家微泵护理、返岗/返校与营养康复要点
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / mrd_anxiety / pump_stress / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查骨穿与 MRD 前焦虑 / 28天便携泵照护压力 / 移植出仓恢复心绪
  body          TEXT NOT NULL,
  author        TEXT,            -- 患者 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 3个月 CMR 与豁免移植 / 培门冬酶低纤防线 / STR-PCR 嵌合度）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 骨髓流式与分子分型 / MRD与BCR::ABL1定量 / 脑脊液与鞘注 / 凝血胰肝与嵌合度
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_all_pathology_profile ON all_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_mrd_assessments_profile ON mrd_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_cns_crs_profile ON cns_crs_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_peg_asp_profile ON peg_asp_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_ino_tki_safety_profile ON ino_tki_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_chimerism_qol_profile ON chimerism_qol_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
