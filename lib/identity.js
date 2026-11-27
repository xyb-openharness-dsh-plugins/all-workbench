/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（成人急性淋巴细胞白血病 · 小急淋宝 AllPal · NCCN #22）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（all-main）。
 * `API_PREFIX` 必须为包名 slug（all-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'all-main'
export const PACKAGE_NAME = '@xyb-community/all-workbench'
export const API_PREFIX = 'all'
export const HOME_DIR = 'all'
export const DB_FILE = 'all_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7863
