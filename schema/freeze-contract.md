# Schema 冻结契约（小急淋宝 AllPal · 成人急性淋巴细胞白血病 · NCCN #22）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`e04e8a58b724ab087393d648f8f520d79dbb9980bbe5604893b436eabc4be9f6`
- 冻结日期：`2026-11-27`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 25 张表严禁出现任何判读类、分期推算类、危险度推算类或入选资格类列名；WHO 5th 骨髓免疫分型、BCR::ABL1 / Ph-like / IKZF1 plus / TP53 / NOTCH1 分子遗传与 MRD 里程碑结论仅原话照录。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
