# 小急淋宝 AllPal · 成人急性淋巴细胞白血病专业医学架构简报（ALL-DOMAIN-SPEC）

> **工作台定位**：NCCN #22 成人急性淋巴细胞白血病（Adult Acute Lymphoblastic Leukemia，`all-workbench`，**小急淋宝 AllPal**，关联 Issue `#55`）
> **诚实声明**：**0 患者/家属访谈 · 0 临床审核**。本工作台所含 WHO 5th / ICC 造血与淋巴组织肿瘤分类、NCCN Adult ALL (v2.2024 / v1.2025) 年龄与分子危险度分层（Ph+ / Ph-like / Ph- B-ALL / T-ALL & ETP-ALL；AYA 15–39 岁 vs 成人 ≥40 岁/老年 ≥65 岁）、无化疗靶向免疫双联方案（达沙替尼/普纳替尼/奥雷巴替尼 + 贝林妥欧单抗 Blinatumomab）、AYA 儿童启发式强化方案（CALGB 10403 + 贝林妥欧单抗 E1910 巩固）、多参数流式/NGS/RQ-PCR 微小残留病（MRD）里程碑、培门冬酶（PEG-Asp）凝血/血脂防线、奥加伊妥珠单抗（InO）SOS/VOD 监测及临床试验快照仅用于患者与家属复诊资料整理与医患沟通准备；**所有临床试验登记状态均标注「未核实」，不代表入组资格或疗效预测，请以官方登记页及主诊血液科专科医生评估为准**。

---

## 1. 硬性工程与命名空间契约（供 `@all-builder` 与 `@all-auditor` 对齐）

- `API_PREFIX = 'all'`
- `PLUGIN_ID = 'all-main'`
- `DB_FILE = 'all_workbench.sqlite'`
- 前端全局命名空间：`window.ALL_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时兼容 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`）
- 路由入口：`dsh/index.js` 注册 `'/all'` 与 `'/api/all'`，`src/client.js` 中 `UI_ENTRY = '/all/'`（并同步编译 `lib/client.js`）
- 门禁首两项：`package.json` 的 `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`

---

## 2. 成人急性淋巴细胞白血病（Adult ALL）核心疾病谱（NCCN Adult ALL + WHO 5th / ICC）

成人急性淋巴细胞白血病（Adult ALL）占成人急性白血病的 20%–25%，在生物学亚型、细胞遗传学图谱与化疗耐受性上与儿童 ALL 存在本质差异：成人中 **费城染色体阳性（Ph+，`BCR::ABL1`，占成人 B-ALL 的 25%–30%，60 岁以上高达 40%–50%）** 与 **Ph 样（Ph-like / `BCR::ABL1`-like，占 20%–30%）** 等高危分子亚型比例极高。随着 **三代 TKI（普纳替尼 Ponatinib / 奥雷巴替尼 Olverembatinib）联合 CD19×CD3 双特异性 T 细胞衔接器（贝林妥欧单抗 Blinatumomab）的「无化疗（Chemo-free）」一线诱导巩固模式**，以及 **ECOG-ACRIN E1910 证实 Ph- B-ALL 在 MRD 阴性巩固期加入贝林妥欧单抗显著延长总生存（OS）**，成人 ALL 已从传统高毒细胞毒化疗全面迈入「MRD 驱动的靶向-免疫-细胞治疗整合时代」。

### 2.1 四大核心病理与分子亚型

| 分子与免疫亚型（WHO 5th / ICC / NCCN） | 细胞遗传学与核心分子突变特征 | 免疫表型与高危伴随基因（如 `IKZF1` plus） | 标准一线治疗范式与异基因移植（allo-HSCT）策略 |
|---|---|---|---|
| **费城染色体阳性 B-ALL**（**Ph+ B-ALL**，`BCR::ABL1` 阳性，占成人 B-ALL 25%–30%） | 特征性染色体易位 **`t(9;22)(q34.1;q11.2)`** 形成 **`BCR::ABL1` 融合基因**：<br>• **p190 亚型（e1a2 转录本）**：占成人 Ph+ ALL 的 70%–75%，源自纯淋系祖细胞；<br>• **p210 亚型（e13a2 / e14a2 转录本）**：占 25%–30%，常伴多系受累（需鉴别 CML 急淋变）；<br>• **激酶域（KD）耐药突变**：一代/二代 TKI 治疗后易出现 **`T315I` 守门员突变**（对伊马替尼/达沙替尼/尼洛替尼均耐药，对**普纳替尼 Ponatinib / 奥雷巴替尼 Olverembatinib** 高度敏感）或 `Y253H`/`E255K/V`/`F317L` | 前体 B 细胞表型：`CD19+`、`CD10+`（cALLA）、`CD22+`、`CD79a+`、`TdT+`、`CD34+`，常伴髓系抗原共表达（`CD13+`/`CD33+`）及 `CD20+`（约 30%–40%）；<br>• **`IKZF1` plus（极高危分子谱）**：`IKZF1`（Ikaros）基因缺失同时合并 `CDKN2A/2B`、`PAX5` 或 `PAR1` 缺失（且无 `ERG` 缺失），在二代 TKI 时代复发率显著升高 | • **首选一线无化疗（Chemo-free）靶向免疫双联**：**三代/二代 TKI（普纳替尼 `30 mg→15 mg qd` / 奥雷巴替尼 `40 mg qod` / 达沙替尼 `140 mg qd`）+ 贝林妥欧单抗（Blinatumomab `28 μg/d` × 28d 持续泵入，共 4–5 周期）+ 全程 12–15 次高密度预防性三联鞘注（IT）**（D-ALBA / MDACC Ph+ 无化疗方案，3–4 年 OS 达 **80%–90%**）；<br>• **移植去化趋势**：若在 3 个月内达到 **完全分子学缓解（CMR，`BCR::ABL1` IS `<0.01%` 且 NGS-MRD `<10⁻⁶`）且无 `IKZF1` plus**，可在 TKI 维持下豁免一线 allo-HSCT；若合并 `IKZF1` plus 或 3 个月未达 CMR，建议 CR1 期桥接 **allo-HSCT**（移植后继续 TKI 维持 ≥2 年） |
| **Ph 样 B-ALL**（**Ph-like / `BCR::ABL1`-like B-ALL**，占 AYA 及成人 B-ALL 20%–30%） | 基因表达谱与 Ph+ ALL 高度相似但 **`BCR::ABL1` 阴性**，高频率合并 `IKZF1` 缺失（70%）：<br>1. **`CRLF2` 重排（占 50%）**：`IGH::CRLF2` 或 `P2RY8::CRLF2`（流式可见 **TSLPR / CRLF2 表面强阳性**），其中约 50% 伴 **`JAK2`（如 p.R683G）或 `JAK1` 激活突变**；<br>2. **`ABL` 家族激酶融合（占 10%–15%）**：`ABL1`、`ABL2`、`CSF1R`、`PDGFRA`、`PDGFRB`（如 `EBF1::PDGFRB`）重排；<br>3. **`JAK2` / `EPOR` 重排（占 10%–15%）**：`BCR::JAK2`、`PAX5::JAK2` 或 `EPOR` 截短重排 | `CD19+`、`CD22+`、`CD10+`、`TdT+`；**`CRLF2` 重排亚型在常规流式细胞术中可通过检测表面 CRLF2（TSLPR）过表达在 24 小时内快速初筛**，随后通过 RNA-seq / 靶向融合 Panel 确认具体激酶融合伴侣 | • **高诱导失败与 MRD 持续阳性率**：传统化疗后 MRD 转阴率仅 30%–40%；<br>• **靶向+免疫精准破局**：<br>  - **`ABL`-class 融合（`ABL1/ABL2/CSF1R/PDGFRB`）**：在多药化疗或双抗基础上**联用达沙替尼（Dasatinib）或普纳替尼**；<br>  - **`CRLF2/JAK2/EPOR` 通路**：临床试验评估芦可替尼（Ruxolitinib）联合化疗，并在巩固期**早期引入贝林妥欧单抗（Blinatumomab）或奥加伊妥珠单抗（InO）清除 MRD**，获得 MRD 阴性 CR1 后积极桥接 **allo-HSCT** |
| **Ph 阴性标危 / 高危 B-ALL**（**Ph- B-ALL**，按细胞遗传学分标危与高危） | • **高危细胞遗传学（Adverse Risk）**：<br>  - **`KMT2A`（`MLL`，11q23）重排**：如 **`t(4;11)(q21;q23)` `KMT2A::AFF1`**（好发高白细胞 `WBC >30×10⁹/L` 及中枢受累）；<br>  - **低亚二倍体（Low Hypodiploid，30–39 条染色体） / 近三倍体**：**>90% 伴 `TP53` 突变**（其中约半数为胚系 Li-Fraumeni 综合征）；<br>  - **复杂核型（`≥5` 种染色体异常）**、`TCF3::HLF` `t(17;19)`、`MEF2D` 或 `ZNF384` 重排；<br>• **标危细胞遗传学（Standard Risk）**：超二倍体（51–65 条）、`ETV6::RUNX1`、`TCF3::PBX1` `t(1;19)`、`DUX4` 重排 | • 典型 B-ALL：`CD19+`、`CD10+`、`CD22+`、`CD20+/-`（**若 `CD20 ≥20%` 阳性，一线化疗必须联用利妥昔单抗 Rituximab**，GRAALL-R 2005 证实显著降低复发率）；<br>• **`KMT2A::AFF1` 亚型特征表型**：**`CD10-`（阴性）**、`CD19+`、`CD15+`/`CD65+`、**`NG2+`**，且具淋髓谱系转换（Lineage Switch 为 AML）倾向 | • **AYA（15–39 岁）**：首选含培门冬酶（PEG-Asp）的**儿童启发式强化方案（CALGB 10403 / DFCI / GRAALL）**；<br>• **成人（≥40 岁）**：**Hyper-CVAD ± 利妥昔单抗（CD20+）** 或剂量下调方案（老年 ≥60 岁采用 **Mini-Hyper-CVD + 奥加伊妥珠单抗 InO + 贝林妥欧单抗**）；<br>• **E1910 里程碑变革**：**所有 Ph- B-ALL 无论诱导后 MRD 阳性或 MRD 阴性（`<0.01%`），在巩固期序贯 4 周期贝林妥欧单抗（Blinatumomab）可将 3 年 OS 从 68% 提升至 85%！** 高危核型或 EOI/巩固后 MRD 持续阳性（`≥0.01%`）者在双抗清零 MRD 后行 **allo-HSCT** |
| **T 细胞急性淋巴细胞白血病 / 早期前体 T 急淋**（**T-ALL & ETP-ALL**，占成人 ALL 20%–25%） | • **经典皮质/成熟 T-ALL**：**>60%–70% 携带 `NOTCH1` 激活突变及/或 `FBXW7` 失活突变**（无 `RAS`/`PTEN` 突变时预后相对良好），常伴 `CDKN2A/2B` 缺失、`TLX1`（10q24）或 `TLX3` 重排；<br>• **早期前体 T 细胞急淋（Early T-Cell Precursor ALL, ETP-ALL，高危亚型）**：缺少常见 T-ALL 的 `NOTCH1` 突变，而富集髓系/干细胞突变谱：**`FLT3`（ITD/TKD）、`DNMT3A`、`IDH1/2`、`RUNX1`、`ETV6`、`JAK3/STAT5B`、`EZH2`** 及 **`BCL2` 高表达** | • **经典 T-ALL**：胞浆/表面 **`cCD3+`**、`CD7+`、`CD2+`、`CD5+`、`CD4+/CD8+` 双阳性、**皮质 T 标志 `CD1a+`**；<br>• **ETP-ALL 法定流式定义（WHO 5th）**：**`cCD3+`、`CD7+`、**`CD1a-`（阴性）**、**`CD8-`（阴性）**、**`CD5` 弱阳性（`<75%` 原始细胞阳性）**，且同时表达 **≥1 项髓系或造血干细胞标志（`CD34`、`CD117`、`HLA-DR`、`CD13`、`CD33`、`CD11b`、`CD65`）** | • **经典 T-ALL（`NOTCH1/FBXW7` 突变且无 `RAS/PTEN` 异常）**：好发前纵隔胸腺巨块与高 WBC，对**含培门冬酶（PEG-Asp）+ 大剂量甲氨蝶呤（HD-MTX `3–5 g/m²`）+ 大剂量阿糖胞苷（HD-Ara-C）**的儿童启发式方案（CALGB 10403 / GRAALL）及**奈拉滨（Nelarabine `1500 mg/m²` d1,3,5）**巩固高度敏感，MRD 阴性者无需移植；<br>• **ETP-ALL 或复发/难治 T-ALL**：常规化疗易原发耐药，一线或挽救常引入**维奈克拉（Venetoclax，BCL-2 抑制剂）联合化疗/阿扎胞苷或奈拉滨**，或靶向 **CD7 CAR-T**，达 CR1 后强烈推荐行 **allo-HSCT** |

---

### 2.2 年龄与危险度分层矩阵：AYA（15–39 岁）儿童启发方案 vs ≥40 岁/老年无化疗靶向免疫方案

NCCN 成人 ALL 指南将年龄分层与分子遗传学、微小残留病（MRD）动力学共同作为核心决策轴：

| 维度 | AYA 青少年与年轻成人（15–39 岁） | 成人（40–64 岁） | 老年或体弱患者（≥65 岁或合并严重脏器共病） |
|---|---|---|---|
| **核心生物学特征** | Ph- 标危及 Ph-like（`CRLF2`/`ABL`-class）、T-ALL 占比高；肝脏与胰腺对培门冬酶（PEG-Asp）及大剂量 MTX 耐受性较好 | Ph+（`BCR::ABL1`）占比升至 30%–40%；`KMT2A` 重排与低亚二倍体增加；满剂量培门冬酶易诱发重度脂肪肝、高胆红素血症与静脉血栓 | Ph+ 占比高达 40%–50%，Ph- 中复杂核型与 `TP53` 突变多见；骨髓储备差，传统强化疗诱导相关死亡率（TRM）高达 20%–30% |
| **Ph- B-ALL / T-ALL 一线方案标准** | **儿童启发式高强度含门冬方案（Pediatric-Inspired Regimens）**：<br>• **CALGB 10403** / DFCI ALL Consortium / GRAALL-2014：采用高累积剂量的**培门冬酶（PEG-Asp `2500 IU/m²`）、长春新碱、糖皮质激素、大剂量甲氨蝶呤及中枢预防**；<br>• **B-ALL 巩固期整合贝林妥欧单抗（E1910 模式）**：诱导达 CR 后序贯 **4 周期贝林妥欧单抗** 巩固，大幅降低复发并减少移植需求 | **成人多药免疫化疗 + 双抗整合**：<br>• **Hyper-CVAD / MA 交替方案**（环磷酰胺+长春新碱+多柔比星+地塞米松 交替 大剂量 MTX + 大剂量 Ara-C）；<br>• 若 `CD20 ≥20%` 必须加用**利妥昔单抗（Rituximab）**；<br>• 现代改良 **Hyper-CVAD + 贝林妥欧单抗 ± 奥加伊妥珠单抗（InO）**（减少细胞毒化疗至 4 周期，序贯 4 周期双抗） | **去强化 / 无传统蒽环细胞毒的靶向免疫组合**：<br>• **Mini-Hyper-CVD + 奥加伊妥珠单抗（Inotuzumab Ozogamicin, InO 分次低剂量防 VOD）+ 贝林妥欧单抗（Blinatumomab）**；或<br>• **奥加伊妥珠单抗（InO）诱导 + 贝林妥欧单抗巩固** 的全免疫无化疗方案 |
| **Ph+ B-ALL 一线方案标准** | **全面进入「无系统性细胞毒化疗（Chemo-free）」时代（全年龄段共享）**：<br>• 首选 **三代 TKI（普纳替尼 Ponatinib `30 mg→15 mg` 或 奥雷巴替尼 Olverembatinib `40 mg qod`）或二代 TKI（达沙替尼 Dasatinib `140 mg qd`）+ 贝林妥欧单抗（Blinatumomab 28 天持续静脉泵入 × 4–5 周期）+ 糖皮质激素预减瘤 + 全程 12–15 次预防性三联鞘内注射（IT）**；<br>• 老年 Ph+（≥65 岁）达沙替尼可减量至 `70–100 mg qd`、普纳替尼达 CMR 后即维持 `15 mg qd` 以规避动脉血栓与胸腔积液风险 |

---

### 2.3 微小残留病（MRD）里程碑与 NCCN 动态风险重分层原话

在成人 ALL 中，**微小残留病（Minimal / Measurable Residual Disease, MRD）是超越一切基线临床指标的最强独立预后因子**：

1. **三大标准检测技术与灵敏度阶级**：
   - **多参数流式细胞术（Multiparameter Flow Cytometry, MFC-MRD，8–10 色）**：捕捉白血病相关免疫表型（LAIP）或「异于正常（Different-from-Normal, DfN）」克隆，标准灵敏度 **`10⁻⁴`（`0.01%`）**（要求至少获取 `≥1×10⁶` 个有核细胞）；
   - **实时定量逆转录 PCR（RQ-PCR）**：用于 Ph+ ALL 追踪 **`BCR::ABL1`（p190 / p210）国际标准化比值（IS %）**，或 `IGH/TRG` 克隆重排，灵敏度 **`10⁻⁴ ~ 10⁻⁵`（`0.01% ~ 0.001%`）**；
   - **高通量二代测序（NGS-MRD，ClonoSEQ `IGH/IGK/TRB/TRD/TRG` 免疫受体库测序）**：灵敏度高达 **`10⁻⁶`（`0.0001%`，百万分之一）**，NGS-MRD `<10⁻⁶` 的患者复发率极低，是决定 Ph+ 与标危 Ph- B-ALL 能否安全豁免异基因移植（allo-HSCT）的金标准。
2. **三大法定评估时间点（Milestones）与临床干预红线**：
   - **TP1 · 诱导结束（End of Induction, EOI，第 4 周 / Day 28–35）**：骨髓形态学原始淋系细胞 `<5%`（CR），同时要求流式 MRD **`<0.01%`（`<10⁻⁴`）**。
   - **TP2 · 早期巩固后（End of Consolidation 1 / 第 10–12 周 / 3 个月里程碑）**：
     - **Ph- B-ALL / T-ALL**：若在诱导结束或巩固 3 个月时 **流式 MRD 仍 `≥0.01%`（`≥10⁻⁴`，即 MRD 持续阳性）**，或巩固/维持期间由阴转阳（**MRD 复发，`≥0.01%`**），**严禁继续原化疗方案硬顶！** B-ALL 必须立即启动 **贝林妥欧单抗（Blinatumomab，获批用于 MRD `≥0.1%` 乃至 `≥0.01%` 的清除，BLAST 研究证实 1 周期 MRD 转阴率达 78%）**，并在转阴后桥接 **allo-HSCT** 或 **CD19 CAR-T（Brexu-cel / Obecabtagene autoleucel / 纳基奥仑赛）**。
     - **Ph+ B-ALL**：3 个月（90 天）达到 **完全分子学缓解（CMR，`BCR::ABL1` `<0.01%`）** 是长期生存的分水岭；若 3 个月 `BCR::ABL1 ≥0.1%` 或上升，必须立即行 **`ABL1` 激酶域（KD）突变测序排查 `T315I`**，换用三代 TKI（普纳替尼/奥雷巴替尼）联合贝林妥欧单抗并准备 allo-HSCT。

---

## 3. 九大随访指标分组架构（含 5 点趋势示例数据与离散散点示例）

为全面覆盖成人 ALL 从骨髓形态学与流式/NGS 微小残留病（MRD）深度清零、Ph+ `BCR::ABL1` 分子动力学、中枢神经系统白血病（CNSL）高密度鞘注防线、双抗/CAR-T 细胞因子释放综合征（CRS/ICANS）监护、培门冬酶（PEG-Asp）低纤维蛋白原/高甘油三酯/胰腺炎防线、奥加伊妥珠单抗（InO）/TKI 肝窦阻塞综合征（SOS/VOD）及 QTc 监测，到异基因移植供者嵌合度（Chimerism）与免疫重建的全周期随访，本架构定义 **9 大医学随访指标分组（共 23 项明细指标）**。

> **工程映射说明（供 `@all-builder` 实现 `METRIC_GROUPS` 与 `METRIC_DEFS`）**：
> - Builder 可在 `prototypes/v0.1/demo-data.js`、`public/app.js` 与 `lib/db.mjs` 中直接采用下方 **9 大分组**。
> - 为保证一图秀右侧末端标签零重叠并同时展示连续曲线（`chartMode: 'curve'`）与离散散点（`chartMode: 'dots'`），下方为每组核心指标均提供了完整的 **5 点纵向趋势示例数据**，其中**分组 1（`MRD_STATUS_GRADE` 微小残留病深度分级 0–3 级）**、**分组 3（`CNS_LEUKEMIA_GRADE` 中枢神经系统白血病分级 CNS1–CNS3，1–3 级）** 与 **分组 4（`CRS_ICANS_GRADE` 双抗/CAR-T 细胞因子释放与神经毒性 ASTCT 分级 0–4 级）** 明确采用离散散点模式（**`chartMode: 'dots'`**，只画圆点不连折线）。

### 3.1 九大随访指标分组总览表

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`catTitle`) | 核心指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 临床判读阈值 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `bm_mrd_response` | 骨髓形态学与微小残留病 | `BM_BLAST_PCT`<br>`FLOW_MRD_PCT`<br>`MRD_STATUS_GRADE` | 骨髓涂片原始/幼稚淋系细胞比例<br>多参数流式细胞术微小残留病<br>MRD 深度与分子缓解分级 | BM Blast<br>Flow MRD<br>MRD Grade | `%`<br>`%`<br>`级` (0–3) | **BM Blast**：`<5.0%` 为形态学完全缓解（CR），`≥20%` 为确诊/形态学复发；**Flow MRD**：`<0.01%`（`<10⁻⁴`）为流式 MRD 阴性；**`MRD_STATUS_GRADE`（离散 0–3 级）**：`0 级` = 深度分子/NGS-MRD 阴性（`<10⁻⁶` 或 CMR）· `1 级` = 流式标准阴性（`<10⁻⁴` 但 NGS 低水平检出）· `2 级` = MRD 持续阳性/分子复发（`0.01%–0.99%`，需即刻贝林妥欧单抗干预）· `3 级` = 高负荷 MRD / 形态学未缓解（`≥1.0%`） | `curve`（`BM_BLAST_PCT` / `FLOW_MRD_PCT`）<br>**`dots`（`MRD_STATUS_GRADE` 离散散点）** |
| **组 2** | `ph_bcr_abl_kinetics` | Ph+ 分子定量与激酶域耐药 | `BCR_ABL1_IS_PCT` | `BCR::ABL1` (p190/p210) RQ-PCR 定量比值 | BCR::ABL1 | `%` | **`BCR::ABL1` 定量**：基线常为 `50%–100%`；`≤0.10%`（3-log 下降）为主要分子学缓解（**MMR**）；**`<0.01%`（4-log 下降，`MR4.0/MR4.5`）或不可检出为完全分子学缓解（CMR）**。3 个月内达 CMR 是 Ph+ ALL 豁免异基因移植的核心前提；若治疗中反弹 `≥0.1%` 须立即测 `ABL1` 激酶域（排查 `T315I` 突变） | `curve` |
| **组 3** | `cns_leukemia_shield` | 中枢神经系统白血病（CNSL）防线 | `CNS_LEUKEMIA_GRADE`<br>`CSF_WBC` | 脑脊液中枢受累分级（CNS1 / CNS2 / CNS3）<br>腰穿脑脊液白细胞计数 | CNS Status<br>CSF WBC | `级` (1–3)<br>`cells/μL` | **`CNS_LEUKEMIA_GRADE`（离散 1–3 级）**：`1 级` = **CNS1**（CSF 离心涂片无原始淋系细胞且无颅神经麻痹/脑膜病变）· `2 级` = **CNS2**（CSF WBC `<5 cells/μL` 但离心涂片/流式见原始淋系细胞）· `3 级` = **CNS3**（CSF WBC `≥5 cells/μL` 伴原始细胞，或颅神经麻痹/脑实质脑膜浸润）；**CSF WBC**：正常 `0–5 cells/μL`。成人 ALL（尤其 Ph+ Chemo-free 方案无全身 HD-MTX）必须全程完成 **12–15 次预防性三联鞘注（MTX 12–15mg + Ara-C 40–50mg + 地塞米松 5mg）** | **`dots`（`CNS_LEUKEMIA_GRADE` 离散散点）**<br>`curve`（`CSF_WBC`） |
| **组 4** | `crs_icans_immunotox` | 双抗/CAR-T CRS 与 ICANS 监测 | `CRS_ICANS_GRADE`<br>`SERUM_FERRITIN`<br>`SERUM_IL6` | ASTCT CRS / ICANS 最高毒性分级<br>血清铁蛋白（炎症风暴标志物）<br>血清白细胞介素-6 浓度 | CRS/ICANS<br>Ferritin<br>IL-6 | `级` (0–4)<br>`ng/mL`<br>`pg/mL` | **`CRS_ICANS_GRADE`（离散 0–4 级，ASTCT 标准）**：`0 级` 无反应 · `1 级` 单纯发热 `≥38.0℃`（或 ICE 7–9 分轻度书写/命名迟缓）· `2 级` 发热伴低血压（无需升压药）或低氧（鼻导管吸氧 `≤6 L/min`）（需即刻暂停双抗泵入 + 地塞米松 `10–20 mg` ± **托珠单抗 Tocilizumab `8 mg/kg`**）· `3–4 级` 需升压药/高流量或机械通气/癫痫昏迷（永久停药+大剂量激素抢救）；**铁蛋白**：正常 `30–400 ng/mL`（`>2000–5000` 警惕 CRS/HLH）；**IL-6**：正常 `<7.0 pg/mL` | **`dots`（`CRS_ICANS_GRADE` 离散散点）**<br>`curve`（`SERUM_FERRITIN` / `SERUM_IL6`） |
| **组 5** | `peg_asp_coag_metabolic` | 培门冬酶（PEG-Asp）凝血与胰肝代谢防线 | `FIBRINOGEN`<br>`AT3_ACTIVITY`<br>`TRIGLYCERIDES`<br>`SERUM_LIPASE` | 血浆纤维蛋白原浓度<br>抗凝血酶 III（AT-III）活性<br>血清甘油三酯<br>血清脂肪酶（急性胰腺炎防线） | FIB<br>AT-III<br>TG<br>Lipase | `g/L`<br>`%`<br>`mmol/L`<br>`U/L` | **FIB**：正常 `2.00–4.00 g/L`（PEG-Asp 抑制肝脏合成凝血蛋白，**`<1.00 g/L` 必须立即输注冷沉淀 Cryoprecipitate**，避免用普通新鲜冰冻血浆 FFP 以免补充天冬酰胺抵消药效！）；**AT-III**：正常 `80%–120%`（`<60%` 极易诱发**颅内静脉窦血栓 CVST** 或深静脉血栓，需补充 AT-III 浓缩物 + 低分子肝素预防）；**TG**：正常 `<1.70 mmol/L`（PEG-Asp 常致 `>5.0–11.3 mmol/L` 重度高甘油三酯，需贝特类干预）；**脂肪酶**：正常 `13–60 U/L`（`>3×ULN` 伴腹痛确诊门冬相关急性胰腺炎，需**永久停用门冬酶**） | `curve` |
| **组 6** | `ino_tki_sos_cardiac` | 奥加伊妥珠单抗与 TKI SOS/VOD 及心血管防线 | `TBIL`<br>`ALT`<br>`QTC_INTERVAL` | 血清总胆红素（InO SOS/VOD 防线）<br>丙氨酸氨基转移酶<br>心电图 Fridericia 校正 QTc 间期 | TBIL<br>ALT<br>QTcF | `μmol/L`<br>`U/L`<br>`ms` | **TBIL**：正常 `3.4–20.5 μmol/L`（奥加伊妥珠单抗 InO 靶向 CD22 含卡奇霉素，可诱发**肝窦阻塞综合征 SOS/VOD**：表现为 `TBIL >34.2 μmol/L`、肝大痛、腹水及体重骤增 `>5%`；拟行 allo-HSCT 者 InO 严禁超过 2 周期且须联用熊去氧胆酸预防，确诊 VOD 需**去纤苷 Defibrotide** 抢救）；**ALT**：正常 `7–40 U/L`；**QTcF**：正常 `<450 ms`（TKI 与唑类抗真菌药联用时 `≥480–500 ms` 需调药防尖端扭转型室速） | `curve` |
| **组 7** | `hematology_recovery` | 血液学三系与骨髓抑制恢复 | `ANC`<br>`PLT`<br>`HB` | 中性粒细胞绝对值<br>血小板计数<br>血红蛋白浓度 | ANC<br>PLT<br>Hb | `×10⁹/L`<br>`×10⁹/L`<br>`g/L` | **ANC**：正常 `1.80–6.30 ×10⁹/L`（诱导/强化期 `<0.5 ×10⁹/L` 为粒缺，需泊沙康唑/伏立康唑防霉菌 + SMZ-TMP 防 PJP + 阿昔洛韦防疱疹；达 CR 标准要求 **`ANC ≥1.0 ×10⁹/L` 且 `PLT ≥100 ×10⁹/L`**）；**PLT**：正常 `100–300 ×10⁹/L`（`<10–20 ×10⁹/L` 预防性输注单采血小板）；**Hb**：正常 `120–160 g/L` | `curve` |
| **组 8** | `immune_chimerism` | 免疫球蛋白与异基因移植嵌合度 | `DONOR_CHIMERISM_PCT`<br>`SERUM_IGG` | 骨髓/外周血供者嵌合率（STR-PCR）<br>血清免疫球蛋白 G 浓度 | Chimerism<br>IgG | `%`<br>`g/L` | **供者嵌合度（`DONOR_CHIMERISM_PCT`）**：异基因造血干细胞移植（allo-HSCT）后目标 **`≥95.0%–100.0%`（完全供者嵌合 Complete Donor Chimerism）**，若降至 `<95%`（混合嵌合）伴 MRD 露头，需快速减停免疫抑制剂、重启 TKI/双抗或供者淋巴细胞输注（DLI）；未移植患者记为 `0.0%`（自体造血）；**血清 IgG**：正常 `7.0–16.0 g/L`（贝林妥欧单抗/利妥昔单抗/CAR-T 耗竭正常 B 细胞致低丙球蛋白血症，`<4.0 g/L` 需定期输注静脉丙种球蛋白 IVIG） | `curve` |
| **组 9** | `performance_nutrition` | 体能状态与生活质量 | `KPS_SCORE`<br>`ALB` | Karnofsky 体能状态评分<br>血清白蛋白（营养与毛细血管渗漏评估） | KPS<br>ALB | `分` (0–100)<br>`g/L` | **KPS**：`90–100 分` 正常生活与工作，`70–80 分` 生活自理但不能重体力工作，`<60 分` 需他人照护；**血清白蛋白（ALB）**：正常 `35.0–50.0 g/L`（培门冬酶抑制肝脏蛋白合成及双抗/CAR-T 毛细血管渗漏常致 `ALB <30 g/L` 伴外周水肿/胸腔积液，需及时补充人血白蛋白） | `curve` |

---

### 3.2 九大分组核心指标临床意义与 5 点纵向趋势 / 离散散点完整示例数据

以下提供每组代表性核心指标的医学释义与 **5 个标准随访时间点（`2026-04` 首诊白血病基线 → `2026-05` 第 1 周期诱导结束 EOI 第 4 周 → `2026-07` 第 2–3 周期巩固 3 个月里程碑 → `2026-09` 第 4 周期贝林妥欧单抗巩固完成 → `2026-11` 维持治疗/近期随访）** 的真实临床质感数据，供 Builder 直接写入 SQLite 种子与 `prototypes/v0.1/demo-data.js`。

#### 分组 1：骨髓形态学与微小残留病（`bm_mrd_response`）—— **含离散散点 `MRD_STATUS_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `BM_BLAST_PCT`（骨髓涂片原始+幼稚淋系细胞比例，`%`，`chartMode: 'curve'`）；
  2. `FLOW_MRD_PCT`（骨髓 10 色多参数流式细胞术微小残留病比例，`%`，灵敏度 `10⁻⁴` = `0.01%`，`chartMode: 'curve'`）；
  3. `MRD_STATUS_GRADE`（MRD 深度与分子缓解综合分级，`级`，0–3 级，**`chartMode: 'dots'` 离散散点**）。
- **临床意义**：
  - **`MRD_STATUS_GRADE` 四级离散标准（0–3 级）**：
    - `0 级` = **深度分子/NGS-MRD 阴性（Deep Molecular Remission）**：流式 MRD `<0.01%`（`<10⁻⁴`）且高敏 NGS-MRD（ClonoSEQ `<10⁻⁶`）或 Ph+ `BCR::ABL1` `<0.01%`（CMR）均阴性；
    - `1 级` = **流式 MRD 阴性但低水平分子检出**：流式 MRD `<0.01%`，但 PCR/NGS 检出 `10⁻⁵ ~ 10⁻⁴` 极微量残余克隆；
    - `2 级` = **MRD 持续阳性或分子学复发（MRD Positivity / Relapse）**：骨髓形态学仍 `<5%`（CR），但流式或 PCR MRD 在 `0.01%–0.99%`（`≥10⁻⁴`），此阶段必须立即启动 **贝林妥欧单抗（Blinatumomab）** 清除 MRD；
    - `3 级` = **高负荷 MRD 或形态学未缓解/复发**：MRD `≥1.0%` 或骨髓原始细胞 `≥5%`。
- **5 点趋势与离散散点示例数据**：
  - **档案 A（林建国 · 52 岁男性 · Ph+ B-ALL `BCR::ABL1` p190 阳性，不伴 `IKZF1` plus · 采用「奥雷巴替尼/普纳替尼 + 贝林妥欧单抗」无化疗 Chemo-free 方案 + 12 次三联鞘注）**：
    - `2026-04-08`（首诊骨穿基线）：`BM_BLAST_PCT = 84.5 %` · `FLOW_MRD_PCT = 78.20 %` · `MRD_STATUS_GRADE = 3 级`（初诊高白血病负荷）
    - `2026-05-08`（三代 TKI + 贝林妥欧单抗 C1 诱导结束 Day 28 EOI）：`BM_BLAST_PCT = 1.5 %`（达形态学 CR）· `FLOW_MRD_PCT = 0.00 %`（`<0.01%` 流式迅速转阴）· `MRD_STATUS_GRADE = 1 级`（流式阴性，PCR 残余 `0.04%`）
    - `2026-07-10`（贝林妥欧单抗 C2 结束 · 3 个月核心里程碑）：`BM_BLAST_PCT = 1.0 %` · `FLOW_MRD_PCT = 0.00 %` · `MRD_STATUS_GRADE = 0 级`（流式、RQ-PCR CMR `<0.01%` 及 `IGH` NGS-MRD `<10⁻⁶` 全部彻底转阴，成功达标豁免异基因移植！）
    - `2026-09-15`（贝林妥欧单抗 C4 巩固完成）：`BM_BLAST_PCT = 0.8 %` · `FLOW_MRD_PCT = 0.00 %` · `MRD_STATUS_GRADE = 0 级`
    - `2026-11-20`（TKI 单药维持随访）：`BM_BLAST_PCT = 1.0 %` · `FLOW_MRD_PCT = 0.00 %` · `MRD_STATUS_GRADE = 0 级`（持续深度 CMR + NGS `<10⁻⁶`）
  - **档案 B（苏晓航 · 24 岁青年男性 · AYA Ph-like B-ALL 伴 `IGH::CRLF2` 重排与 `JAK2` p.R683G 突变 · CALGB 10403 儿童启发诱导后 EOI MRD 阳性 `0.18%`，立即按 E1910/BLAST 桥接贝林妥欧单抗转阴并完成同胞全相合 allo-HSCT）**：
    - `2026-04-03`（首诊骨穿基线）：`BM_BLAST_PCT = 89.0 %` · `FLOW_MRD_PCT = 83.40 %` · `MRD_STATUS_GRADE = 3 级`
    - `2026-05-06`（CALGB 10403 含培门冬酶 VDLP 诱导结束 Day 33 EOI）：`BM_BLAST_PCT = 2.5 %`（形态学 CR，但 Ph-like 传统化疗后常遗留 MRD）· `FLOW_MRD_PCT = 0.18 %`（`≥0.01%` **EOI MRD 持续阳性**）· `MRD_STATUS_GRADE = 2 级`（触发高危预警，决定在早期巩固后即刻切入贝林妥欧单抗清除 MRD）
    - `2026-07-05`（序贯贝林妥欧单抗 `28 μg/d` × 28d 第 1 周期后复查）：`BM_BLAST_PCT = 1.0 %` · `FLOW_MRD_PCT = 0.00 %`（流式 MRD `<0.01%` 及 NGS-MRD `<10⁻⁶` 一举清零！）· `MRD_STATUS_GRADE = 0 级`
    - `2026-09-12`（贝林妥欧单抗第 2 周期巩固后桥接同胞全相合 allo-HSCT +30 天骨穿）：`BM_BLAST_PCT = 1.2 %` · `FLOW_MRD_PCT = 0.00 %` · `MRD_STATUS_GRADE = 0 级`
    - `2026-11-18`（allo-HSCT +90 天骨穿随访）：`BM_BLAST_PCT = 0.8 %` · `FLOW_MRD_PCT = 0.00 %` · `MRD_STATUS_GRADE = 0 级`（持续深度分子学无病生存）

#### 分组 2：Ph+ 分子定量与激酶域耐药（`ph_bcr_abl_kinetics`）
- **核心指标**：`BCR_ABL1_IS_PCT`（骨髓/外周血 `BCR::ABL1` p190 或 p210 融合基因 RQ-PCR 定量比值 `%`，灵敏度 `10⁻⁵` = `0.001%`，`chartMode: 'curve'`）。
- **临床意义**：
  - 在 Ph+ B-ALL 中，多参数流式 MRD 与 `BCR::ABL1` RQ-PCR 定量必须同步监测（少数携带 p210 的患者在淋系白血病细胞彻底清除后，非白血病性髓系/造血干细胞中仍可能残留极低水平 `BCR::ABL1` 信号，即「谱系外 `BCR::ABL1`」，需结合 `IGH/TRG` NGS-MRD 鉴别）。
  - **三代 TKI + 贝林妥欧单抗的极速深度清零效应**：传统一代 TKI（伊马替尼）+ 化疗 3 个月 CMR 率仅 30%–40% 且易发生 `T315I` 突变复发；而三代 TKI（普纳替尼 Ponatinib 或中国原研奥雷巴替尼 Olverembatinib）直接封堵 `T315I` 突变通道，联合贝林妥欧单抗可在 2–3 个月内使 >85% 的患者达到 **完全分子学缓解（CMR，`BCR::ABL1 <0.01%` 乃至 `0.000%`）**。
- **5 点趋势示例数据**：
  - **档案 A（林建国 · 52 岁 · Ph+ B-ALL `BCR::ABL1` e1a2 p190 型 · 无化疗 TKI + 双抗 3 个月内实现深度 CMR `0.000%`）**：
    - `2026-04-08`（首诊基线）：`BCR_ABL1_IS_PCT = 86.400 %`（p190 融合转录本高表达，`ABL1` 激酶域测序野生型）
    - `2026-05-08`（诱导 Day 28 EOI）：`BCR_ABL1_IS_PCT = 0.042 %`（较基线下降 >3.3-log，首月即跨入 MMR `≤0.10%`）
    - `2026-07-10`（C2 双抗结束 · 3 个月里程碑）：`BCR_ABL1_IS_PCT = 0.000 %`（`<0.001%` 不可检出，内参 `ABL1` 拷贝数 `>100,000`，达到严格 **CMR / MR5.0**！）
    - `2026-09-15`（C4 双抗巩固完成）：`BCR_ABL1_IS_PCT = 0.000 %`（持续 CMR）
    - `2026-11-20`（维持期复查）：`BCR_ABL1_IS_PCT = 0.000 %`（持续 CMR，无激酶域耐药突变）
  - **档案 B（苏晓航 · 24 岁 · Ph-like B-ALL `IGH::CRLF2` 阳性，`BCR::ABL1` 全程阴性 `0.000%`）**：
    - `2026-04-03`、`2026-05-06`、`2026-07-05`、`2026-09-12`、`2026-11-18`：`BCR_ABL1_IS_PCT` 5 点均为 `0.000 %`

#### 分组 3：中枢神经系统白血病（CNSL）防线（`cns_leukemia_shield`）—— **含离散散点 `CNS_LEUKEMIA_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `CNS_LEUKEMIA_GRADE`（脑脊液与中枢神经系统白血病分级，`级`，1–3 级对应 CNS1 / CNS2 / CNS3，**`chartMode: 'dots'` 离散散点**）；
  2. `CSF_WBC`（腰穿脑脊液有核白细胞计数，`cells/μL`，`chartMode: 'curve'`）。
- **临床意义**：
  - 成人 ALL 若不进行严密的中枢神经系统预防，**中枢神经系统白血病（CNSL）复发率高达 30%–50%**。
  - **特别是在 Ph+ B-ALL 采用「TKI + 贝林妥欧单抗」无化疗方案时**：由于去掉了传统能穿透血脑屏障的大剂量全身甲氨蝶呤（HD-MTX）和大剂量阿糖胞苷（HD-Ara-C），且大分子抗体贝林妥欧单抗穿过血脑屏障能力有限，**NCCN 与 MDACC/GIMEMA 指南强制规定：Ph+ Chemo-free 方案必须将预防性三联鞘内注射（IT：甲氨蝶呤 `12–15 mg` + 阿糖胞苷 `40–50 mg` + 地塞米松 `5 mg` 或氢化可的松 `50 mg`）从传统的 8 次加密提升至 `12–15 次`（每个双抗周期第 1、15、29 天规律鞘注）！**
  - `CNS_LEUKEMIA_GRADE` 离散 1–3 级：`1 级` = **CNS1**（CSF 离心涂片及流式无白血病细胞）；`2 级` = **CNS2**（CSF WBC `<5 cells/μL` 但涂片/流式检出原始淋系细胞，或穿刺混血伴白血病细胞）；`3 级` = **CNS3**（CSF WBC `≥5 cells/μL` 伴原始细胞，或颅神经麻痹、软脑膜强化病灶）。
- **5 点离散散点与趋势示例数据**：
  - **档案 A（林建国 · Ph+ B-ALL · 全程严格执行 12 次高密度预防性三联鞘注，中枢防线稳固 `CNS1`）**：
    - `2026-04-09`（首诊外周血原始细胞清除后首次诊断+预防性三联鞘注 #1）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1 阴性）· `CSF_WBC = 1 cells/μL`（脑脊液蛋白 `0.32 g/L`，流式未见白血病细胞）
    - `2026-05-08`（诱导结束累计完成第 3 次三联鞘注 #3）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 2 cells/μL`
    - `2026-07-10`（C2 双抗结束累计完成第 6 次三联鞘注 #6）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 1 cells/μL`
    - `2026-09-15`（C4 双抗结束累计完成第 10 次三联鞘注 #10）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 1 cells/μL`
    - `2026-11-20`（维持期完成全部 12 次三联鞘注 #12 收官复查）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 1 cells/μL`
  - **档案 B（苏晓航 · AYA Ph-like B-ALL · 初诊高 WBC `68×10⁹/L` 伴 `CNS2` 微量脑脊液浸润，经每周 2 次强化三联鞘注迅速转 `CNS1` 并维持清零）**：
    - `2026-04-04`（首诊诊断性腰穿鞘注）：`CNS_LEUKEMIA_GRADE = 2 级`（**CNS2**：CSF WBC `3 cells/μL < 5`，但脑脊液离心涂片与流式检出 `1.2%` `CD19+/CRLF2+` 原始淋系细胞）· `CSF_WBC = 3 cells/μL`
    - `2026-05-06`（诱导期每周 2 次强化三联鞘注共 6 次后复查）：`CNS_LEUKEMIA_GRADE = 1 级`（连续 3 次腰穿脑脊液流式完全转阴，降级为 **CNS1**）· `CSF_WBC = 1 cells/μL`
    - `2026-07-05`（贝林妥欧单抗 C1 前后预防鞘注）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 1 cells/μL`
    - `2026-09-12`（allo-HSCT 移植前及移植后复查）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 1 cells/μL`
    - `2026-11-18`（移植后 +90 天随访）：`CNS_LEUKEMIA_GRADE = 1 级`（CNS1）· `CSF_WBC = 0 cells/μL`

#### 分组 4：双抗/CAR-T CRS 与 ICANS 监测（`crs_icans_immunotox`）—— **含离散散点 `CRS_ICANS_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `CRS_ICANS_GRADE`（贝林妥欧单抗双抗或 CD19 CAR-T 期间 ASTCT 细胞因子释放综合征 CRS / 免疫效应细胞相关神经毒性综合征 ICANS 最高等级，`级`，0–4 级，**`chartMode: 'dots'` 离散散点**）；
  2. `SERUM_FERRITIN`（血清铁蛋白，`ng/mL`，`chartMode: 'curve'`）；
  3. `SERUM_IL6`（血清白细胞介素-6，`pg/mL`，`chartMode: 'curve'`）。
- **临床意义**：
  - **贝林妥欧单抗（Blinatumomab）阶梯爬坡与 CRS/ICANS 防控规范**：
    - 第 1 周期（高肿瘤负荷期）必须采用 **阶梯递增持续静脉泵入**：**Day 1–7 为 `9 μg/d`，Day 8–28 升至全量 `28 μg/d`**（若已达 CR/MRD 巩固期，可直接 `28 μg/d` d1–28）；每周期开机及 Day 8 爬坡前 1 小时必须给予 **地塞米松 `20 mg` IV 预激预防**。
    - **ASTCT 分级（离散 0–4 级）与处置**：`1 级` CRS（单纯发热 `≥38.0℃` 无低血压低氧）予退热与严密监护；一旦出现 **`2 级` CRS（发热伴低血压或需低流量吸氧）或 `≥2 级` ICANS（ICE 神经认知评分 `<7 分`、书写震颤/失语/嗜睡）**，必须**立即暂停便携式微量输液泵（中断贝林妥欧单抗）**，静脉推注地塞米松 `10–20 mg` q8h（必要时联用 IL-6 受体拮抗剂**托珠单抗 Tocilizumab `8 mg/kg`**），待毒性降至 `≤1 级` 满 14 天内可按 `9 μg/d` 重启泵入。
- **5 点离散散点与趋势示例数据**：
  - **档案 A（林建国 · Ph+ B-ALL · 贝林妥欧单抗 C1 第 2 天及第 8 天爬坡时出现 ASTCT `1 级` CRS 一过性发热，地塞米松对症后平稳，C2–C4 巩固期因白血病负荷已清零全程 `0 级`）**：
    - `2026-04-08`（首诊双抗开机前基线）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 580 ng/mL` · `SERUM_IL6 = 8.5 pg/mL`
    - `2026-04-16`（贝林妥欧单抗 C1 Day 8 由 `9 μg/d` 爬坡至 `28 μg/d` 当晚）：`CRS_ICANS_GRADE = 1 级`（体温 `38.6℃` 伴轻度寒战，血压 `124/76 mmHg`、指脉氧 `98%`，ICE 神经评分 `10/10 分` 无手抖失语；予地塞米松 `10 mg` IV 后 6 小时热退，无需停泵）· `SERUM_FERRITIN = 1260 ng/mL` · `SERUM_IL6 = 64.0 pg/mL`
    - `2026-07-10`（贝林妥欧单抗 C2 巩固期）：`CRS_ICANS_GRADE = 0 级`（ICE `10/10 分`）· `SERUM_FERRITIN = 410 ng/mL` · `SERUM_IL6 = 4.2 pg/mL`
    - `2026-09-15`（贝林妥欧单抗 C4 巩固完成）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 320 ng/mL` · `SERUM_IL6 = 3.1 pg/mL`
    - `2026-11-20`（维持期随访）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 265 ng/mL` · `SERUM_IL6 = 2.6 pg/mL`
  - **档案 B（苏晓航 · AYA Ph-like B-ALL · 在 EOI 形态学 CR 但 MRD `0.18%` 低负荷状态下切入贝林妥欧单抗，仅 C1 首日出现 `1 级` 轻度发热，全程无 ICANS 神经毒性）**：
    - `2026-04-03`（首诊基线）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 640 ng/mL` · `SERUM_IL6 = 11.2 pg/mL`
    - `2026-05-06`（CALGB 10403 诱导结束）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 520 ng/mL` · `SERUM_IL6 = 5.8 pg/mL`
    - `2026-06-10`（贝林妥欧单抗 C1 Day 2 清除 MRD 期）：`CRS_ICANS_GRADE = 1 级`（一过性发热 `38.3℃`，ICE `10/10 分`，24h 消退）· `SERUM_FERRITIN = 890 ng/mL` · `SERUM_IL6 = 38.5 pg/mL`
    - `2026-09-12`（移植后 +30 天）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 610 ng/mL` · `SERUM_IL6 = 4.5 pg/mL`
    - `2026-11-18`（移植后 +90 天）：`CRS_ICANS_GRADE = 0 级` · `SERUM_FERRITIN = 480 ng/mL` · `SERUM_IL6 = 3.2 pg/mL`

#### 分组 5：培门冬酶（PEG-Asp）凝血与胰肝代谢防线（`peg_asp_coag_metabolic`）
- **核心指标**：`FIBRINOGEN`（血浆纤维蛋白原，`g/L`，`chartMode: 'curve'`）、`AT3_ACTIVITY`（抗凝血酶 III 活性，`%`，`chartMode: 'curve'`）、`TRIGLYCERIDES`（血清甘油三酯，`mmol/L`，`chartMode: 'curve'`）、`SERUM_LIPASE`（血清脂肪酶，`U/L`，`chartMode: 'curve'`）。
- **临床意义**：**培门冬酶（Pegaspargase, PEG-Asp）** 通过耗竭血浆天冬酰胺使缺乏天冬酰胺合成酶的 ALL 白血病细胞凋亡，是 AYA 儿童启发式方案（CALGB 10403）的疗效基石，但同时对肝脏蛋白质合成与脂质代谢带来**四大特征性高危毒性**：
  1. **低纤维蛋白原血症与出血防护**：用药后第 5–14 天 `FIBRINOGEN` 常骤降至 `<1.0 g/L`；**当 `FIB <1.0 g/L`（或 `<1.5 g/L` 伴出血倾向）时，必须输注冷沉淀（Cryoprecipitate）或人纤维蛋白原浓缩物**，一般不推荐大量输注普通新鲜冰冻血浆（FFP，因 FFP 富含游离天冬酰胺，会削弱门冬酶的抗白血病作用）。
  2. **抗凝血酶 III（AT-III）缺乏与脑静脉窦血栓（CVST）防线**：门冬酶同时强烈抑制肝脏合成天然抗凝蛋白 AT-III（`AT3_ACTIVITY` 常跌至 `<60%`），导致患者处于**高凝血栓状态**（极易并发导管相关性深静脉血栓或致命的**颅内上矢状窦/横窦血栓 CVST**，表现为剧烈头痛、呕吐或视物模糊）；当 `AT-III <60%` 时应补充 AT-III 浓缩物并予依诺肝素（低分子肝素）预防抗凝（血小板 `≥30–50 ×10⁹/L` 时）。
  3. **高甘油三酯血症（`TRIGLYCERIDES`）与门冬酶相关性急性胰腺炎（`SERUM_LIPASE`）**：门冬酶与地塞米松联用常导致甘油三酯飙升至 `5.0–15.0 mmol/L`；用药期间须严格低脂饮食（脂质摄入 `<15–20 g/d`）并监测血清脂肪酶/淀粉酶，一旦发生临床急性胰腺炎（腹痛 + 脂肪酶 `>3×ULN` + CT 胰腺水肿/坏死），**终身禁止再次使用任何门冬酰胺酶制剂**。
- **5 点趋势示例数据**：
  - **档案 A（林建国 · 52 岁 · Ph+ B-ALL 采用无化疗 TKI + 贝林妥欧单抗方案，完全不含培门冬酶，凝血、AT-III、血脂与胰酶全程保持正常生理基线！）**：
    - `2026-04-08`、`2026-05-08`、`2026-07-10`、`2026-09-15`、`2026-11-20`：
      - `FIBRINOGEN`：`3.15` → `2.85` → `2.92` → `3.05` → `3.10 g/L`
      - `AT3_ACTIVITY`：`96` → `94` → `98` → `99` → `101 %`
      - `TRIGLYCERIDES`：`1.35` → `1.42` → `1.28` → `1.30` → `1.25 mmol/L`
      - `SERUM_LIPASE`：`32` → `35` → `30` → `28` → `29 U/L`
  - **档案 B（苏晓航 · 24 岁 · AYA Ph-like B-ALL · CALGB 10403 诱导期接受培门冬酶 `2500 IU/m²` 后第 10 天出现典型低纤维蛋白原 `0.86 g/L`、AT-III 降至 `54%` 及甘油三酯升至 `4.85 mmol/L`，经冷沉淀输注、低分子肝素抗凝与非诺贝特+严格低脂饮食干预后平稳恢复，脂肪酶全程正常无胰腺炎）**：
    - `2026-04-03`（首诊给药前基线）：`FIBRINOGEN = 2.95 g/L` · `AT3_ACTIVITY = 98 %` · `TRIGLYCERIDES = 1.18 mmol/L` · `SERUM_LIPASE = 28 U/L`
    - `2026-04-24`（CALGB 10403 培门冬酶给药后第 10 天谷值监测）：`FIBRINOGEN = 0.86 g/L`（`<1.0 g/L` 触发凝血预警，即刻输注冷沉淀 10 单位后回升至 `1.65 g/L`）· `AT3_ACTIVITY = 54 %`（`<60%` 高凝预警，补充抗凝血酶并启动依诺肝素预防 CVST）· `TRIGLYCERIDES = 4.85 mmol/L`（启动极低脂饮食 + 非诺贝特，无乳糜血）· `SERUM_LIPASE = 46 U/L`（`<60 U/L` 正常，排除胰腺炎）
    - `2026-07-05`（转入贝林妥欧单抗免疫治疗期）：`FIBRINOGEN = 2.68 g/L` · `AT3_ACTIVITY = 92 %` · `TRIGLYCERIDES = 1.56 mmol/L` · `SERUM_LIPASE = 31 U/L`
    - `2026-09-12`（allo-HSCT +30 天）：`FIBRINOGEN = 2.82 g/L` · `AT3_ACTIVITY = 95 %` · `TRIGLYCERIDES = 1.62 mmol/L` · `SERUM_LIPASE = 34 U/L`
    - `2026-11-18`（allo-HSCT +90 天）：`FIBRINOGEN = 2.90 g/L` · `AT3_ACTIVITY = 99 %` · `TRIGLYCERIDES = 1.32 mmol/L` · `SERUM_LIPASE = 29 U/L`

#### 分组 6：奥加伊妥珠单抗与 TKI SOS/VOD 及心血管防线（`ino_tki_sos_cardiac`）
- **核心指标**：`TBIL`（血清总胆红素，`μmol/L`，`chartMode: 'curve'`）、`ALT`（丙氨酸氨基转移酶，`U/L`，`chartMode: 'curve'`）、`QTC_INTERVAL`（12 导联心电图 QTcF 间期，`ms`，`chartMode: 'curve'`）。
- **临床意义**：
  1. **奥加伊妥珠单抗（Inotuzumab Ozogamicin, InO）与肝窦阻塞综合征（SOS/VOD）硬性红线**：InO 是靶向 CD22 的抗体偶联药物（连接卡奇霉素 Calicheamicin），在复发/难治或老年一线 B-ALL 中 CR 率高达 80%（INO-VATE 研究），但其最危险的毒性是**肝窦阻塞综合征 / 肝小静脉闭塞病（SOS/VOD，尤其在桥接 allo-HSCT 双烷化剂预处理后发生率达 11%–22%）**。临床铁律：**计划桥接 allo-HSCT 的患者，InO 治疗严禁超过 2 个周期**；移植预处理严禁使用双烷化剂（如白消安+环磷酰胺时需精准监测血药浓度并避免联用硫鸟嘌呤/甲氨蝶呤肝损药物）；全程口服**熊去氧胆酸（UDCA）**预防，每日监测体重、腹围与 `TBIL`，一旦出现高胆红素血症（`TBIL >34.2 μmol/L`）伴肝区疼痛、腹水或体重增幅 `>5%`（改良西雅图/巴尔的摩 VOD 标准），必须立即启用**去纤苷（Defibrotide `25 mg/kg/d`）**抢救！
  2. **TKI 药物性肝损伤、QTc 延长与动脉血管事件管理**：达沙替尼/普纳替尼/奥雷巴替尼联合三唑类抗真菌药（伏立康唑/泊沙康唑，强效 CYP3A4 抑制剂）时，会显著提高 TKI 血药浓度并协同延长心电图 **QTcF 间期**（`≥480–500 ms` 可诱发恶性室性心律失常），联用期间必须折半调整 TKI 剂量并每周复查心电图 QTcF、肝酶 `ALT/TBIL`、血压及胸片（达沙替尼需警惕胸腔积液，普纳替尼在达 CMR 后必须由 `30 mg` 降阶至 `15 mg qd` 以大幅降低动脉血栓风险）。
- **5 点趋势示例数据**：
  - **档案 A（林建国 · 52 岁 · Ph+ B-ALL · 诱导期因合并泊沙康唑预防真菌致 ALT 轻度升至 `68 U/L`、QTcF `448 ms`，经护肝与 TKI 达 CMR 后降阶维持，肝功与心电图全程安全，无 SOS/VOD 及胸腔积液）**：
    - `2026-04-08`（首诊基线）：`TBIL = 14.2 μmol/L` · `ALT = 26 U/L` · `QTC_INTERVAL = 418 ms`
    - `2026-05-08`（诱导 Day 28，联用抗真菌药期）：`TBIL = 19.8 μmol/L` · `ALT = 68 U/L`（CTCAE 1 级轻度转氨酶升高，予双环醇+异甘草酸镁后回落）· `QTC_INTERVAL = 448 ms`（`<450 ms` 安全上限内）
    - `2026-07-10`（3 个月达 CMR 后，TKI 进入标准维持剂量）：`TBIL = 15.0 μmol/L` · `ALT = 32 U/L` · `QTC_INTERVAL = 426 ms`
    - `2026-09-15`（C4 双抗结束）：`TBIL = 13.6 μmol/L` · `ALT = 25 U/L` · `QTC_INTERVAL = 422 ms`
    - `2026-11-20`（维持期随访）：`TBIL = 12.8 μmol/L` · `ALT = 22 U/L` · `QTC_INTERVAL = 420 ms`
  - **档案 B（苏晓航 · 24 岁 · AYA Ph-like B-ALL · 诱导期培门冬酶致一过性胆红素轻度升高 `28.5 μmol/L` 与 ALT `82 U/L`，桥接 allo-HSCT 期间全程熊去氧胆酸 + 前列地尔护肝，完全未发生 SOS/VOD）**：
    - `2026-04-03`（首诊基线）：`TBIL = 11.5 μmol/L` · `ALT = 22 U/L` · `QTC_INTERVAL = 406 ms`
    - `2026-05-06`（CALGB 10403 含培门冬酶诱导结束）：`TBIL = 28.5 μmol/L`（1 级轻度升高，口服熊去氧胆酸 + 丁二磺酸腺苷蛋氨酸后消退）· `ALT = 82 U/L` · `QTC_INTERVAL = 415 ms`
    - `2026-07-05`（贝林妥欧单抗清除 MRD 后，肝功完全恢复正常具备移植条件）：`TBIL = 12.4 μmol/L` · `ALT = 24 U/L` · `QTC_INTERVAL = 410 ms`
    - `2026-09-12`（allo-HSCT +30 天 VOD 最高危窗口期复查，无黄疸无腹水）：`TBIL = 16.2 μmol/L`（正常 `<20.5`，排除 SOS/VOD）· `ALT = 35 U/L` · `QTC_INTERVAL = 418 ms`
    - `2026-11-18`（allo-HSCT +90 天）：`TBIL = 13.0 μmol/L` · `ALT = 26 U/L` · `QTC_INTERVAL = 412 ms`

#### 分组 7：血液学三系与骨髓抑制恢复（`hematology_recovery`）
- **核心指标**：`ANC`（中性粒细胞绝对值，`×10⁹/L`，`chartMode: 'curve'`）、`PLT`（血小板计数，`×10⁹/L`，`chartMode: 'curve'`）、`HB`（血红蛋白浓度，`g/L`，`chartMode: 'curve'`）。
- **临床意义**：
  - 初诊成人 ALL 因骨髓被原始淋系细胞挤占（`>80%`），常合并重度血小板减少（`<30 ×10⁹/L`）与中重度贫血；
  - **Ph+ Chemo-free（TKI + 贝林妥欧单抗）的血液学优势**：相比传统 Hyper-CVAD 化疗长达 2–3 周的 IV 度骨髓抑制与粒缺败血症风险，TKI + 贝林妥欧单抗精准靶向 `BCR::ABL1` 与 `CD19+` 细胞，不杀伤正常髓系造血祖细胞，患者在诱导第 2–3 周血小板与中性粒细胞即迅速恢复正常，巩固期几乎无需输血！
- **5 点趋势示例数据**：
  - **档案 A（林建国 · Ph+ B-ALL · TKI + 双抗无化疗方案诱导后造血极速恢复并长期稳定正常）**：
    - `2026-04-08`（首诊基线，WBC `34.2×10⁹/L` 大量原始细胞，正常粒系与巨核系受抑）：`ANC = 0.65 ×10⁹/L` · `PLT = 28 ×10⁹/L` · `HB = 82 g/L`
    - `2026-05-08`（诱导 Day 28 EOI，完全血液学缓解）：`ANC = 2.45 ×10⁹/L` · `PLT = 186 ×10⁹/L` · `HB = 116 g/L`
    - `2026-07-10`（C2 双抗结束）：`ANC = 3.10 ×10⁹/L` · `PLT = 215 ×10⁹/L` · `HB = 132 g/L`
    - `2026-09-15`（C4 双抗结束）：`ANC = 3.35 ×10⁹/L` · `PLT = 228 ×10⁹/L` · `HB = 138 g/L`
    - `2026-11-20`（维持期随访）：`ANC = 3.60 ×10⁹/L` · `PLT = 234 ×10⁹/L` · `HB = 142 g/L`
  - **档案 B（苏晓航 · AYA Ph-like B-ALL · 诱导与 allo-HSCT 造血干细胞成功植入重建）**：
    - `2026-04-03`（首诊基线，高 WBC `68.5×10⁹/L`）：`ANC = 0.48 ×10⁹/L` · `PLT = 22 ×10⁹/L` · `HB = 76 g/L`
    - `2026-05-06`（CALGB 10403 诱导恢复期）：`ANC = 1.92 ×10⁹/L` · `PLT = 145 ×10⁹/L` · `HB = 108 g/L`
    - `2026-07-05`（贝林妥欧单抗 C1 结束）：`ANC = 2.85 ×10⁹/L` · `PLT = 198 ×10⁹/L` · `HB = 124 g/L`
    - `2026-09-12`（同胞全相合 allo-HSCT +30 天，粒系 +11d、巨核系 +13d 顺利植活）：`ANC = 2.15 ×10⁹/L` · `PLT = 132 ×10⁹/L` · `HB = 112 g/L`
    - `2026-11-18`（allo-HSCT +90 天）：`ANC = 3.25 ×10⁹/L` · `PLT = 185 ×10⁹/L` · `HB = 130 g/L`

#### 分组 8：免疫球蛋白与异基因移植嵌合度（`immune_chimerism`）
- **核心指标**：`DONOR_CHIMERISM_PCT`（骨髓及外周血 T 细胞短串联重复序列 STR-PCR 供者嵌合率，`%`，未移植自体造血者记为 `0.0%`，移植后目标 `≥95.0%–100.0%`，`chartMode: 'curve'`）、`SERUM_IGG`（血清免疫球蛋白 G 浓度，`g/L`，`chartMode: 'curve'`）。
- **临床意义**：
  1. **贝林妥欧单抗 / CAR-T 后的 B 细胞再生障碍与低丙种球蛋白血症防护**：贝林妥欧单抗持续激活 T 细胞清除一切 `CD19+` 细胞（包括正常 B 细胞与浆母细胞前体），4 周期治疗后血清 `SERUM_IGG` 常降至 `3.5–5.5 g/L`；当 `IgG <4.0 g/L` 或合并反复呼吸道/窦肺感染时，必须按月静脉输注人免疫球蛋白（IVIG `400 mg/kg`）替代，并全程联合阿昔洛韦（防带状疱疹/HSV）与复方新诺明（SMZ-TMP 防耶氏肺孢子菌肺炎 PJP）。
  2. **异基因造血干细胞移植（allo-HSCT）供者嵌合度（`DONOR_CHIMERISM_PCT`）与移植物抗白血病效应（GVL）**：高危 ALL（如 Ph-like、ETP-ALL、`KMT2A` 重排或 EOI MRD 阳性者）在桥接 allo-HSCT 后，+30 天、+60 天、+90 天、+180 天必须通过 STR-PCR 监测全血及 CD3+ T 细胞供者嵌合率；维持 **`99.5%–100.0%` 完全供者嵌合（Complete Donor Chimerism）** 联合流式/NGS MRD 阴性是移植后长期治愈的核心保障（同时需配合来特莫韦 Letermovir 预防 CMV 激活，监测急性/慢性 GVHD）。
- **5 点趋势示例数据**：
  - **档案 A（林建国 · Ph+ B-ALL · 3 个月即达 CMR + NGS-MRD `<10⁻⁶` 豁免移植，自体造血 `DONOR_CHIMERISM_PCT = 0.0%`；4 周期贝林妥欧单抗后 IgG 降至 `4.45 g/L`，停双抗进入维持期后稳步回升）**：
    - `2026-04-08`（首诊基线）：`DONOR_CHIMERISM_PCT = 0.0 %`（未移植自体造血）· `SERUM_IGG = 10.60 g/L`
    - `2026-05-08`（C1 双抗结束）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 7.80 g/L`
    - `2026-07-10`（C2 双抗结束）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 5.60 g/L`
    - `2026-09-15`（C4 双抗结束）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 4.45 g/L`（轻度低丙球蛋白血症 `>4.0 g/L`，无感染，继续 SMZ-TMP + 伐昔洛韦预防）
    - `2026-11-20`（维持期随访）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 5.85 g/L`（正常 B 细胞与内源性 IgG 稳步恢复）
  - **档案 B（苏晓航 · AYA Ph-like B-ALL · 2026-08 完成同胞全相合 allo-HSCT，+30 天与 +90 天供者嵌合度均达 `99.8%–100.0%` 完全供者嵌合！）**：
    - `2026-04-03`（首诊基线）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 11.40 g/L`
    - `2026-05-06`（诱导结束）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 8.20 g/L`
    - `2026-07-05`（贝林妥欧单抗清零 MRD 后，移植前配型就绪）：`DONOR_CHIMERISM_PCT = 0.0 %` · `SERUM_IGG = 5.10 g/L`
    - `2026-09-12`（同胞全相合 allo-HSCT +30 天 STR-PCR 嵌合度鉴定）：`DONOR_CHIMERISM_PCT = 99.8 %`（**完全供者嵌合**，仅 I 度皮肤轻度皮疹迅速消退）· `SERUM_IGG = 6.40 g/L`（移植期预防性补充 1 次 IVIG）
    - `2026-11-18`（allo-HSCT +90 天 STR-PCR 复核）：`DONOR_CHIMERISM_PCT = 100.0 %`（骨髓及外周血 T 细胞均为 **100% 完全供者嵌合**，来特莫韦预防下 CMV DNA 持续阴性）· `SERUM_IGG = 7.50 g/L`

#### 分组 9：体能状态与生活质量（`performance_nutrition`）
- **核心指标**：`KPS_SCORE`（Karnofsky 体能状态评分，`分`，0–100 分，`chartMode: 'curve'`）、`ALB`（血清白蛋白浓度，`g/L`，`chartMode: 'curve'`）。
- **临床意义**：
  - 贝林妥欧单抗采用便携式智能微泵（可置于随身背包中，每 48–96 小时换药袋一次），患者在 C2–C4 巩固期无需长期卧床住院，可在日间病房或居家维持 `KPS 90–100 分` 的高质量生活；
  - 血清白蛋白（`ALB`）既是评估培门冬酶肝脏合成抑制与营养状态的客观指标，也是监测双抗或达沙替尼诱发毛细血管渗漏/浆膜腔积液的重要参考。
- **5 点趋势示例数据**：
  - **档案 A（林建国 · 52 岁 · Ph+ B-ALL 无化疗方案下体能迅速恢复至 `KPS 100 分` 并重返轻度行政岗位）**：
    - `2026-04-08`（首诊贫血发热基线）：`KPS_SCORE = 70 分` · `ALB = 36.5 g/L`
    - `2026-05-08`（诱导 Day 28 CR）：`KPS_SCORE = 80 分` · `ALB = 39.2 g/L`
    - `2026-07-10`（C2 双抗便携泵日间治疗）：`KPS_SCORE = 90 分` · `ALB = 42.0 g/L`
    - `2026-09-15`（C4 双抗结束）：`KPS_SCORE = 95 分` · `ALB = 43.5 g/L`
    - `2026-11-20`（TKI 口服维持期）：`KPS_SCORE = 100 分`（已重返正常工作与日常健步走）· `ALB = 44.8 g/L`
  - **档案 B（苏晓航 · 24 岁 · AYA Ph-like B-ALL · 诱导期培门冬酶致白蛋白一过性降至 `31.2 g/L`，经高蛋白低脂营养支持及 allo-HSCT +90 天顺利恢复至 `KPS 90 分`）**：
    - `2026-04-03`（首诊高白细胞基线）：`KPS_SCORE = 60 分` · `ALB = 37.0 g/L`
    - `2026-05-06`（CALGB 10403 培门冬酶诱导后）：`KPS_SCORE = 80 分` · `ALB = 31.2 g/L`（门冬酶抑制肝脏合成白蛋白，补充人血白蛋白后回升）
    - `2026-07-05`（贝林妥欧单抗清零 MRD 后）：`KPS_SCORE = 90 分` · `ALB = 41.5 g/L`
    - `2026-09-12`（allo-HSCT +30 天出仓恢复期）：`KPS_SCORE = 80 分` · `ALB = 38.6 g/L`
    - `2026-11-18`（allo-HSCT +90 天门诊随访）：`KPS_SCORE = 90 分`（居家恢复良好，准备明年春季返校完成研究生学业）· `ALB = 42.4 g/L`

---

## 4. 真实成人急性淋巴细胞白血病代表性治疗方案库

供 `treatment_courses` 表、治疗泳道与新增治疗 `<dialog>` 弹窗预设下拉及演示数据使用：

| 方案类别 (`courseKind`) | 代表性方案名称 | 适用人群与分子分层 | 核心给药剂量与标准时序 | 关键毒性监测与随访重点 |
|---|---|---|---|---|
| `ph_plus_chemo_free_tki_blina` | **Ph+ B-ALL 无化疗靶向免疫双联方案：三代/二代 TKI（普纳替尼/奥雷巴替尼/达沙替尼）+ 贝林妥欧单抗（Blinatumomab）+ 12–15 次预防性三联鞘注** | **Ph+ B-ALL（`BCR::ABL1` p190/p210 阳性）全年龄段成人一线首选方案**（MDACC / GIMEMA D-ALBA 范式） | • **预减瘤期（d-7 ~ d0）**：泼尼松 `60 mg/m²/d` 或地塞米松 `10 mg/m²/d` + TKI 启动；<br>• **连续口服 TKI**：**普纳替尼（Ponatinib）** `30 mg qd`（达 CMR 后即降阶至 `15 mg qd`）、或**奥雷巴替尼（Olverembatinib）** `40 mg qod`、或**达沙替尼（Dasatinib）** `140 mg qd`（老年 `70–100 mg qd`）；<br>• **贝林妥欧单抗（Blinatumomab）× 4–5 周期**：C1 采用 `9 μg/d`（d1–7）→ `28 μg/d`（d8–28）28 天持续静脉泵入，间歇 14 天；C2–C5 直接 `28 μg/d` × 28 天；<br>• **高密度中枢预防**：全程严格完成 **12–15 次预防性三联鞘内注射（IT：MTX `12–15 mg` + Ara-C `40–50 mg` + 地塞米松 `5 mg`）** | • **双抗开机及 d8 爬坡前地塞米松 `20 mg` IV 预激**，每日监测体温、血压、指脉氧与 ICE 神经认知评分（防 CRS / ICANS）；<br>• **3 个月（90 天）必查 `BCR::ABL1` RQ-PCR 与 `IGH` NGS-MRD**：达 CMR（`<0.01%`）且无 `IKZF1` plus 者豁免移植，进入 TKI 维持治疗；若 `BCR::ABL1` 反弹即测 `ABL1` 激酶域 `T315I` 突变 |
| `aya_calgb10403_blina_e1910` | **AYA 儿童启发式强化方案（CALGB 10403 / GRAALL，含培门冬酶 PEG-Asp）+ 贝林妥欧单抗（E1910 模式）巩固序列** | **15–39 岁青少年与年轻成人（AYA）Ph- B-ALL 及 Ph-like B-ALL** 一线标准方案 | • **诱导期（Course I，4 周）**：长春新碱 `1.5 mg/m²`（最大 2 mg）d1,8,15,22 + 柔红霉素 `25 mg/m²` d1,8,15,22 + **培门冬酶（PEG-Asp）`2500 IU/m²`** d4 + 泼尼松 `60 mg/m²/d` d1–28 + 鞘内注射；<br>• **巩固强化与 E1910 双抗整合**：诱导达 CR 后，無論 EOI MRD 阴性或阳性，在巩固化疗（环磷酰胺+Ara-C+6-MP / HD-MTX）序列中**穿插 4 周期贝林妥欧单抗（`28 μg/d` × 28d）**；<br>• **Ph-like 精准叠加**：若为 `ABL`-class 融合联用达沙替尼/普纳替尼；若为 `CRLF2/JAK2` 重排在双抗清零 MRD 后桥接 allo-HSCT | • **培门冬酶四大防线（用药后第 3–14 天每 2–3 天必查）**：<br>  1) **纤维蛋白原 `FIB <1.0 g/L` 即输冷沉淀**；<br>  2) **抗凝血酶 `AT-III <60%` 补 AT-III + 低分子肝素防颅内静脉窦血栓（CVST）**；<br>  3) **甘油三酯 `TG`**（严格低脂饮食 `<20 g/d`）与**血清脂肪酶**（`>3×ULN` 伴腹痛确诊胰腺炎即永久停门冬酶） |
| `adult_hyper_cvad_ino_mini_cvd` | **成人 Hyper-CVAD / MA 交替方案（CD20+ 联用利妥昔单抗）或老年 Mini-Hyper-CVD + 奥加伊妥珠单抗（InO）+ 贝林妥欧单抗方案** | **≥40 岁成人 Ph- B-ALL**（Hyper-CVAD ± Rituximab + 双抗）或 **≥60 岁老年/不耐受强化疗 B-ALL**（Mini-Hyper-CVD + InO + 双抗） | • **经典/改良 Hyper-CVAD（4 周期）+ 贝林妥欧单抗（4 周期）**：A 疗程（分次环磷酰胺 `300 mg/m²` q12h d1–3 + 长春新碱 + 多柔比星 `50 mg/m²` + 地塞米松）与 B 疗程（大剂量 MTX `1000 mg/m²` d1 + 大剂量 Ara-C `3000 mg/m²` q12h d2–3）交替；**若流式 `CD20 ≥20%` 阳性，前 4 周期每疗程 d1, d11 联用利妥昔单抗 `375 mg/m²`（共 8 剂）**；随后序贯 4 周期贝林妥欧单抗 + POMP 维持；<br>• **老年 Mini-Hyper-CVD + InO**：去多柔比星、减半环磷酰胺/MTX/Ara-C，联用**分次低剂量奥加伊妥珠单抗（InO，C1 总量 `0.9 mg/m²`，C2–C4 `0.6 mg/m²`）** + 贝林妥欧单抗 | • **奥加伊妥珠单抗（InO）肝窦阻塞综合征（SOS/VOD）硬性防控**：分次低剂量给药，全程口服**熊去氧胆酸（UDCA）**，拟行 allo-HSCT 者 InO **严禁超过 2 周期**，严密监测 `TBIL`、肝区疼痛、腹水与每日体重；<br>• **B 疗程 HD-Ara-C / HD-MTX**：激素滴眼液防结膜炎，24h 亚叶酸钙解救防肾损与黏膜炎 |
| `t_all_etp_nelarabine_venetoclax` | **T-ALL / ETP-ALL 靶向强化方案：儿童启发含门冬化疗 + 奈拉滨（Nelarabine）巩固 / 维奈克拉（Venetoclax）联合方案** | **T 细胞急淋（T-ALL，伴 `NOTCH1/FBXW7`）** 与 **高危早期前体 T 急淋（ETP-ALL，`CD1a-/CD8-/CD5weak` 伴髓系标志）** | • **经典 T-ALL**：采用含培门冬酶 + **大剂量 MTX（`3–5 g/m²`，T 细胞对高浓度 MTX 聚谷氨酸化要求更高）** 的儿童启发方案，并在巩固期穿插 **奈拉滨（Nelarabine `1500 mg/m²` IV d1, d3, d5，每 21 天 1 周期）** 清除纵隔及中枢微残留；<br>• **ETP-ALL / 原发耐药 T-ALL**：因高表达 `BCL2`，采用 **维奈克拉（Venetoclax `400 mg` d1–14）联合化疗（或阿扎胞苷/地西他滨）** 诱导达 MRD 阴性 CR1 后桥接 **allo-HSCT**（复发/难治可入组 **CD7 CAR-T** 临床试验） | • **奈拉滨（Nelarabine）剂量限制性神经毒性监测**：给药期间每日排查嗜睡、头痛、共济失调、周围神经麻木或肌无力（一旦出现 `≥2 级` 中枢/周围神经毒性须立即停药）；<br>• 首诊伴前纵隔巨块及高 WBC 者需在激素预减瘤下严防急性肿瘤溶解综合征（TLS）与气道压迫 |
| `cart_cd19_allo_hsct_salvage` | **异基因造血干细胞移植（allo-HSCT）与靶向 CD19 CAR-T（Brexu-cel / Obe-cel / 纳基奥仑赛）细胞免疫治疗** | • **allo-HSCT（CR1 期）**：Ph-like、ETP-ALL、`KMT2A` 重排、低亚二倍体/`TP53`、`IKZF1` plus 或诱导/巩固后 MRD 持续阳性经双抗转阴者；<br>• **CD19 CAR-T**：复发/难治成人 B-ALL 或 MRD 复发挽救 | • **CD19 CAR-T（纳基奥仑赛 Inaticabtagene autoleucel / Brexucabtagene autoleucel / Obecabtagene autoleucel）**：单采自体 T 细胞制备 → **FC 清淋预处理（氟达拉滨 `30 mg/m²/d` + 环磷酰胺 `300–500 mg/m²/d` × 3d）** → 单次或根据骨髓负荷分次（d1 & d10，Obe-cel 模式）回输 CAR-T 细胞；<br>• **allo-HSCT**：清髓预处理（TBI/Cy 或 Bu/Flu/Cy）后回输同胞全相合（MSD）、无关全相合（MUD）或单倍体相合（Haplo，北京方案/PTCy）造血干细胞 | • **CAR-T 后第 1–14 天**：ICU/层流病房严密监测 **ASTCT CRS 与 ICANS 分级、铁蛋白、IL-6**，备足托珠单抗与地塞米松；长期输注 IVIG 防低丙球蛋白血症；<br>• **allo-HSCT 后**：+30/+60/+90/+180 天监测 **STR-PCR 供者嵌合度（目标 `≥99%–100%`）与骨髓流式/NGS MRD**；Ph+ 患者移植后 +30~+60 天重启 **TKI 维持治疗至少 2 年**；来特莫韦防 CMV，监测 aGVHD/cGVHD |

---

## 5. 精准临床试验快照与粗筛入排匹配规则（4–6 项真实代表性试验 + 硬性排除规则）

### 5.1 六项代表性临床试验快照（供 `TRIAL_SAMPLES` 与 `research/trials-snapshot.json` 对齐）

| 序号 | NCT 编号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预方案 (`interventions`) | 分期与类型 | 中国中心 | 核心入排关注点 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT02003222` | **贝林妥欧单抗（Blinatumomab）联合巩固化疗对比标准巩固化疗用于成人初诊 Ph 阴性 B 细胞急性淋巴细胞白血病（Ph- B-ALL）达到 MRD 阴性缓解后的随机对照 III 期临床研究（ECOG-ACRIN E1910）**<br>*Phase III Randomized Trial of Blinatumomab for Newly Diagnosed BCR-ABL-Negative B Lineage Acute Lymphoblastic Leukemia in Adults (ECOG-ACRIN E1910)* | `Adult B-Cell Acute Lymphoblastic Leukemia`、`Ph-Negative B-ALL`、`MRD-Negative Complete Remission` | `Blinatumomab (28 mcg/day × 28d × 4 cycles) + Consolidation Chemotherapy` vs `Consolidation Chemotherapy Alone` | `PHASE3` · `INTERVENTIONAL` | 国际多中心协作组 (`hasChinaSite: false`) | **入组**：30–70 岁初诊 Ph 阴性（`BCR::ABL1` 阴性）前体 B 细胞 ALL，经诱导及强化化疗达到形态学 CR 且多参数流式 MRD 阴性（`<0.01%`）或阳性分层，ECOG 0–2（KPS ≥60）；**里程碑结论**：MRD 阴性组加用 4 周期贝林妥欧单抗将 3 年 OS 提升至 85% |
| **2** | `NCT05594784` | **奥雷巴替尼（Olverembatinib，三代 BCR::ABL1 TKI）联合贝林妥欧单抗（Blinatumomab）「无化疗（Chemo-free）」一线诱导与巩固治疗成人新诊断费城染色体阳性急性淋巴细胞白血病（Ph+ ALL）的中国多中心 II 期临床研究**<br>*Olverembatinib Combined With Blinatumomab as Chemotherapy-Free Frontline Treatment in Adult Patients With Newly Diagnosed Philadelphia Chromosome-Positive Acute Lymphoblastic Leukemia (Ph+ ALL)* | `Philadelphia Chromosome Positive Acute Lymphoblastic Leukemia (Ph+ ALL)`、`BCR::ABL1 Positive B-ALL`、`T315I Mutation` | `Olverembatinib (40 mg QOD) + Blinatumomab (28-day continuous infusion × 4–5 cycles) + 12 doses Triple Intrathecal Prophylaxis` | `PHASE2` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：≥18 岁成人初诊或复发 Ph+ B-ALL（`BCR::ABL1` p190 或 p210 阳性，涵盖伴 `T315I` 突变或 `IKZF1` plus 患者），KPS ≥60 分，QTcF `<450 ms`，无需接受传统细胞毒化疗；**排除**：活动性 CNS3 未控制或重度胰腺炎病史；`healthyVolunteers: false` |
| **3** | `NCT03263572` | **普纳替尼（Ponatinib）或达沙替尼联合贝林妥欧单抗（Blinatumomab）无化疗方案治疗成人初诊及复发/难治性 Ph+ 急性淋巴细胞白血病（Ph+ ALL）并追踪 NGS-MRD `<10⁻⁶` 豁免移植的 II 期临床研究**<br>*Phase II Study of Blinatumomab and Ponatinib (or Dasatinib) in Adults With Newly Diagnosed or Relapsed/Refractory Philadelphia Chromosome-Positive Acute Lymphoblastic Leukemia* | `Ph+ Acute Lymphoblastic Leukemia`、`BCR-ABL1 Positive ALL`、`Minimal Residual Disease (NGS-MRD)` | `Ponatinib (30 mg -> 15 mg QD) + Blinatumomab + 12–15 Intrathecal Chemotherapies` | `PHASE2` · `INTERVENTIONAL` | 国际血液肿瘤中心 (`hasChinaSite: false`) | **入组**：≥18 岁 Ph+ ALL，评估 3 个月完全分子学缓解（CMR，`BCR::ABL1 <0.01%`）与高通量 `IGH/TRG` NGS-MRD（`<10⁻⁶`）达成率，达 CMR 后普纳替尼降阶至 `15 mg qd` 降低心血管事件并豁免一线 allo-HSCT |
| **4** | `NCT04684147` | **纳基奥仑赛注射液（Inaticabtagene Autoleucel / CNCT19，抗 CD19 CAR-T）或 CD19/CD22 双靶点 CAR-T 治疗成人复发/难治性或 MRD 持续阳性 B 细胞急性淋巴细胞白血病（r/r B-ALL）的中国多中心注册 II 期临床研究**<br>*Phase II Multicenter Study of Inaticabtagene Autoleucel (CNCT19, Anti-CD19 CAR-T) in Adult Patients With Relapsed or Refractory B-Cell Acute Lymphoblastic Leukemia* | `Relapsed or Refractory Adult B-Cell Acute Lymphoblastic Leukemia`、`MRD-Positive B-ALL`、`Ph-like B-ALL` | `Inaticabtagene Autoleucel (Anti-CD19 CAR-T Cells) following Fludarabine/Cyclophosphamide Lymphodepletion` | `PHASE2` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：18–70 岁成人复发/难治性或巩固后 MRD 持续阳性（`≥0.01%`）的 CD19+ B-ALL（含 Ph-like `CRLF2/JAK2`、`KMT2A` 重排或 TKI 耐药的 Ph+ B-ALL），KPS ≥60 分，无活动性 ≥2 级 GVHD；`healthyVolunteers: false` |
| **5** | `NCT01371630` | **奥加伊妥珠单抗（Inotuzumab Ozogamicin，抗 CD22 ADC）联合低强度 Mini-Hyper-CVD 及序贯贝林妥欧单抗治疗老年初诊（≥60 岁）或成人复发/难治性 B 细胞急性淋巴细胞白血病并监测 SOS/VOD 的临床研究**<br>*Inotuzumab Ozogamicin Plus Mini-Hyper-CVD Followed by Blinatumomab in Older Adults With Newly Diagnosed or Relapsed/Refractory B-Cell Acute Lymphoblastic Leukemia* | `Older Adult B-Cell Acute Lymphoblastic Leukemia`、`Relapsed/Refractory CD22+ B-ALL` | `Fractionated Low-Dose Inotuzumab Ozogamicin (InO) + Mini-Hyper-CVD + Blinatumomab + Ursodiol SOS/VOD Prophylaxis` | `PHASE2` · `INTERVENTIONAL` | 国际及亚太合作中心 (`hasChinaSite: true`) | **入组**：成人及老年（≥60 岁）CD22 阳性（流式 `≥20%`）B-ALL，采用分次低剂量 InO 降低肝窦阻塞综合征（SOS/VOD）风险，要求基线总胆红素 `TBIL ≤1.5×ULN` 且无既往 VOD 或严重慢性肝硬化病史 |
| **6** | `NCT05268003` | **维奈克拉（Venetoclax，BCL-2 抑制剂）联合奈拉滨（Nelarabine）或高强度儿童启发式含培门冬酶方案治疗成人及 AYA 早期前体 T 细胞急淋（ETP-ALL）与高危 T-ALL 的多中心前瞻性临床研究**<br>*Multicenter Trial of Venetoclax Combined With Pediatric-Inspired Pegaspargase Regimen or Nelarabine in Adolescent and Adult Early T-Cell Precursor ALL (ETP-ALL) and High-Risk T-ALL* | `T-Cell Acute Lymphoblastic Leukemia (T-ALL)`、`Early T-Cell Precursor ALL (ETP-ALL)`、`AYA Acute Lymphoblastic Leukemia` | `Venetoclax + Pegaspargase-Based Chemotherapy / Nelarabine Consolidation -> Allo-HSCT` | `PHASE2` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：15–65 岁 AYA 及成人 T-ALL 或 ETP-ALL（`cCD3+/CD7+/CD1a-/CD8-/CD5weak` 伴髓系/干细胞标志或 `NOTCH1/FBXW7/FLT3` 突变），追踪 EOI 流式/NGS MRD 转阴率、培门冬酶凝血/AT-III/血脂安全性及桥接 allo-HSCT 后供者嵌合度 |

---

### 5.2 临床试验粗筛纯函数规范（`public/trial-match.js` & `prototypes/v0.1/trial-match.js`）

`@all-builder` 实现 `trial-match.js` 时，必须挂载到 `globalThis.TRIAL_MATCH`（并同时兼容 `globalThis.AllTrialMatch`），满足以下 **6 条硬性契约**（直接对齐 `test/trial-match.test.mjs`）：

1. **疾病相关性正则（硬性条件 `hard: true`）**：
   ```js
   var RELEVANT = /acute\s+lymphoblastic\s+leuk(?:emia|aemia)|b[-\s]?all\b|t[-\s]?all\b|etp[-\s]?all|ph(?:\+|[-]|\s+positive|\s+negative|\s*like)\s+all|bcr[-\s:/]*abl1?|philadelphia\s+chromosome|blinatumomab|inotuzumab|ponatinib|olverembatinib|dasatinib|nelarabine|pegaspargase|calgb\s*10403|hyper[-\s]?cvad|mini[-\s]?hyper[-\s]?cvd|e1910|inaticabtagene|brexucabtagene|obecabtagene|crlf2|ikzf1|kmt2a|急性淋巴细胞白血病|急淋|费城染色体|贝林妥欧单抗|奥加伊妥珠单抗|奥雷巴替尼|普纳替尼|达沙替尼|培门冬酶|奈拉滨|纳基奥仑赛/i
   ```
   若 `!facts.isAllSpecific && !RELEVANT.test(haystack)`，该硬性条目判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性疫苗硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/适应症命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i`，或命中预防性疫苗研究（`/vaccin|疫苗/i` 且含 `/immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i` 且不含 `/therapeutic|treatment of|leukemia|leukaemia|lymphoblastic|治疗性|白血病/i`）时：
   - 推入硬性失败项 `{ state: '✕', hard: true, label: '受试人群为成人急性淋巴细胞白血病患者（非健康人群 / 预防性疫苗试验）', ... }`；
   - **`score()` 必须直接返回 `{ pct: 0, tier: '硬性条件不满足', ... }`**！
3. **研究类型（`prefs.type`）与地区偏好（`prefs.region === 'china'`）**：
   - 对照 `INTERVENTIONAL` / `OBSERVATIONAL` 与 `facts.hasChinaSite`。
4. **成人 ALL 分子亚型与治疗线数精准偏好（`prefs.subtype`）**：
   - `'all_ph_plus_chemo_free'`：匹配 Ph+ B-ALL（`BCR::ABL1` / `T315I`）与 TKI + 贝林妥欧单抗无化疗方案（`ph\+|ph\s+positive|philadelphia|bcr[-\s:/]*abl|olverembatinib|ponatinib|dasatinib|t315i|chemo[-\s]?free|奥雷巴替尼|普纳替尼|达沙替尼|费城染色体`）；
   - `'all_aya_ph_like_b'`：匹配 Ph- / Ph-like B-ALL、AYA 儿童启发方案与 E1910 贝林妥欧单抗巩固（`ph[-\s]?negative|ph[-\s]?like|crlf2|jak2|e1910|calgb|pegaspargase|blinatumomab|consolidation|培门冬酶|贝林妥欧`）；
   - `'all_t_etp'`：匹配 T-ALL / ETP-ALL、奈拉滨与维奈克拉方案（`t[-\s]?all|etp[-\s]?all|t[-\s]?cell|early\s+t[-\s]?cell|nelarabine|venetoclax|notch1|奈拉滨|维奈克拉|前体\s*t`）；
   - `'all_relapsed_cart_ino'`：匹配复发/难治或 MRD 阳性挽救、CD19 CAR-T、奥加伊妥珠单抗（InO）与 allo-HSCT（`relapsed|refractory|car[-\s]?t|cd19|cd22|inotuzumab|mini[-\s]?hyper[-\s]?cvd|inaticabtagene|brexucabtagene|obecabtagene|cnct19|allo[-\s]?hsct|复发|难治|奥加伊妥珠|纳基奥仑赛`）。
5. **待确认项（`state: '?'`）与分母规则**：
   - 实时招募与入排资格始终推入 `state: '?'`（不计入已对照分母 `checked`）；
   - 已对照项 `checked < 2` 且无硬性失败时，`pct: null, tier: '需补充信息'`。
6. **`score` 函数双调用签名兼容**：
   - 无论调用方传入 `TRIAL_MATCH.score(facts, prefs)`，还是传入 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`，都能自动识别参数是否为 `Array` 并返回包含 `{ items, pct, tier, ok, matched, m, checked, unknown, reason, note }` 的统一结果对象！

---

## 6. 双演示患者档案（供 SQLite 种子与 `prototypes/v0.1/demo-data.js` 落地）

1. **档案 A：`profile-a` · 林建国（52 岁男性 · 模拟档案 A）**
   - **诊断与分子病理**：费城染色体阳性 B 细胞急性淋巴细胞白血病（**Ph+ B-ALL**，WHO 5th / ICC `B-lymphoblastic leukemia with BCR::ABL1 fusion`）。初诊外周血 `WBC 34.2×10⁹/L`、`HB 82 g/L`、`PLT 28×10⁹/L`，骨髓涂片原始+幼稚淋系细胞占 **`84.5%`**；流式免疫分型：`CD19(+ 98%)`、`CD10(强+)`、`CD22(+ 95%)`、`CD34(+)`、`TdT(+)`、`cCD79a(+)`、`CD20(- 8%)`，伴髓系抗原 `CD13(+)` 共表达；核型 `46,XY,t(9;22)(q34;q11.2)[18]/46,XY[2]`；多重定量 PCR 证实 **`BCR::ABL1` e1a2（p190 型）融合转录本阳性（基线 `86.400%`）**；MLPA 与二代测序确认 **不伴 `IKZF1` plus 高危缺失**（`CDKN2A/2B`、`PAX5`、`TP53` 均野生型），`ABL1` 激酶域无 `T315I` 突变；诊断性腰穿脑脊液流式阴性（**`CNS1`**）。
   - **危险度与免化疗/免移植策略**：**NCCN 成人 Ph+ B-ALL 标危分子亚组（p190 阳性，非 `IKZF1` plus，CNS1）**。一线采用 **「三代 TKI（奥雷巴替尼 `40 mg qod` / 普纳替尼 `30 mg→15 mg qd`）+ 贝林妥欧单抗（Blinatumomab `28 μg/d` × 28d 持续静脉泵入，共 4 周期）+ 全程 12 次高密度预防性三联鞘内注射（IT：MTX 15mg + Ara-C 40mg + 地塞米松 5mg）」的全无化疗（Chemo-free）方案**。
   - **治疗与随访主线**：
     1) **诱导期极速缓解与 1 级 CRS 平稳过渡**：C1 贝林妥欧单抗采用 `9 μg/d`（d1–7）→ `28 μg/d`（d8–28）阶梯泵入，Day 8 爬坡当晚出现 **ASTCT `1 级` CRS（一过性发热 `38.6℃`，血压氧合正常，ICE 神经认知评分 `10/10 分`，血清 IL-6 `64.0 pg/mL`、铁蛋白 `1260 ng/mL`）**，予地塞米松 `10 mg` IV 后 6 小时热退无需停泵；**Day 28（EOI）复查骨髓原始细胞降至 `1.5%`（CR），10 色流式 MRD `<0.01%`（`0.00%`）转阴，`BCR::ABL1` p190 骤降至 `0.042%`（首月即达 MMR）**。
     2) **3 个月里程碑达 CMR + NGS-MRD `<10⁻⁶` 豁免移植**：第 2 周期贝林妥欧单抗结束后（3 个月里程碑，`2026-07`），骨髓 **`BCR::ABL1` IS 定量降至 `0.000%`（`<0.001%` 不可检出，达深度完全分子学缓解 CMR / MR5.0）**，同时 **`IGH` 高通量测序 NGS-MRD `<10⁻⁶` 阴性（`MRD_STATUS_GRADE = 0 级`）**；鉴于患者无 `IKZF1` plus 且在 90 天内实现深度 CMR + NGS-MRD 阴性，MDT 会诊决定 **豁免一线异基因造血干细胞移植（allo-HSCT）**！
     3) **全周期安全防线与高质量回归社会**：因全程未使用培门冬酶与传统蒽环/烷化剂化疗，患者纤维蛋白原（`2.85–3.15 g/L`）、AT-III（`94%–101%`）、甘油三酯（`1.25–1.42 mmol/L`）与脂肪酶（`28–35 U/L`）始终维持正常；严格完成 **12 次预防性三联鞘注**，脑脊液全程保持 `CNS1`（`1 级`）；达 CMR 后 TKI 维持剂量下总胆红素 `12.8 μmol/L`、ALT `22 U/L`、心电图 `QTcF 420 ms`；`2026-11` 随访血清 IgG 回升至 `5.85 g/L`，`KPS 100 分` 正常回归日常工作。

2. **档案 B：`profile-b` · 苏晓航（24 岁男性 · 模拟档案 B）**
   - **诊断与分子病理**：青少年与年轻成人（AYA）**Ph 样 B 细胞急性淋巴细胞白血病（Ph-like / `BCR::ABL1`-like B-ALL，WHO 5th）**。初诊高白细胞 `WBC 68.5×10⁹/L`、`HB 76 g/L`、`PLT 22×10⁹/L`，骨髓原始+幼稚淋系细胞占 **`89.0%`**；流式细胞术：`CD19(+ 99%)`、`CD10(+)`、`CD22(+)`、`CD34(+)`、**表面 `CRLF2（TSLPR）` 强阳性**；`BCR::ABL1` PCR 阴性（`0.000%`）；FISH 与转录组测序（RNA-seq）证实 **`IGH::CRLF2` 重排阳性**，合并 **`JAK2` p.R683G 激酶域激活突变** 与 **`IKZF1` 外显子 4–7 缺失**；首诊诊断性腰穿脑脊液 WBC `3 cells/μL`，但离心涂片与流式检出 `1.2%` `CD19+/CRLF2+` 原始细胞，定为 **`CNS2`（`CNS_LEUKEMIA_GRADE = 2 级`）**。
   - **危险度与「儿童启发诱导 → 双抗精准清零 MRD → allo-HSCT」策略**：**NCCN AYA 高危 B-ALL（Ph-like `IGH::CRLF2` + `JAK2` 突变 + `IKZF1` 缺失，合并初诊高 WBC 与 `CNS2`）**。一线采用 **CALGB 10403 儿童启发式含培门冬酶（PEG-Asp `2500 IU/m²`）方案诱导 + 每周 2 次强化三联鞘注**。
   - **治疗与随访主线**：
     1) **培门冬酶凝血/高凝/血脂危机成功化解与 CNS2 清零**：诱导期培门冬酶给药后第 10 天（`2026-04-24`），血浆纤维蛋白原跌至 **`0.86 g/L`（`<1.0 g/L`）**、抗凝血酶 III（AT-III）活性跌至 **`54%`（`<60%`）**、甘油三酯升至 **`4.85 mmol/L`**，血清脂肪酶 `46 U/L` 正常；临床团队立即输注 **冷沉淀 10 单位** 补充纤维蛋白原、补充 AT-III 并予 **依诺肝素预防颅内静脉窦血栓（CVST）**，同时执行极低脂饮食（`<20 g/d`）+ 非诺贝特降脂，安全度过门冬酶毒性高峰；经 6 次强化三联鞘注后，脑脊液流式连续 3 次阴性，由 `CNS2`（`2 级`）彻底转为 **`CNS1`（`1 级`）**。
     2) **EOI MRD 持续阳性触发贝林妥欧单抗精准破局**：诱导结束 Day 33（`2026-05-06`）骨髓形态学达 CR（原始细胞 `2.5%`），但 10 色流式检出 **`FLOW_MRD_PCT = 0.18%`（`≥0.01%`，`MRD_STATUS_GRADE = 2 级`，符合 Ph-like 传统化疗后高 MRD 残留特征）**；团队果断停止常规细胞毒化疗硬顶，即刻切入 **贝林妥欧单抗（Blinatumomab `28 μg/d` × 28d）靶向清除 MRD**：仅 C1 Day 2 出现 `1 级` 轻度发热（`38.3℃`），1 周期结束后（`2026-07-05`）复查骨髓 **流式 MRD 降至 `0.00%`（`<10⁻⁴`）且 `IGH` NGS-MRD `<10⁻⁶` 彻底清零（`MRD_STATUS_GRADE = 0 级`）**！
     3) **同胞全相合 allo-HSCT 100% 完全供者嵌合**：在深度 MRD 阴性状态下，于 `2026-08` 顺利完成胞姐 HLA 10/10 全相合异基因造血干细胞移植（allo-HSCT），移植期间全程熊去氧胆酸预防未发生 SOS/VOD（+30 天 `TBIL 16.2 μmol/L`）；移植后 +30 天（`2026-09`）与 +90 天（`2026-11`）骨髓流式/NGS MRD 持续 `0.00%`（`0 级`），**STR-PCR 供者嵌合度达 `99.8% → 100.0%` 完全供者嵌合**，三系造血稳健（`ANC 3.25×10⁹/L`、`PLT 185×10⁹/L`、`HB 130 g/L`），血清 IgG `7.50 g/L`，`KPS 90 分`。
