// 源码文件行数门槛：超过 limit 行就报错。已超长的文件登记在 file-length.config.json 的 files 里：
//   "files": { "src/big.ts": { "max": 820, "split_in": "#12 拆分" } }
// 登记的文件只许变短不许变长；拆到上限以内或删掉后必须移除条目，否则报错。
// 用法：node scripts/check-file-length.mjs [根目录]（默认仓库根）。只依赖 Node 自带模块。
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, relative, extname, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(process.argv[2] ?? join(here, '..'))
const cfg = JSON.parse(readFileSync(join(here, 'file-length.config.json'), 'utf8'))
const { limit, scanDirs, files: whitelist } = cfg
const EXTS = new Set(cfg.exts)
const SKIP = new Set(cfg.skip)

const lines = (path) => {
  const text = readFileSync(path, 'utf8')
  return text === '' ? 0 : text.split('\n').length - (text.endsWith('\n') ? 1 : 0)
}
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    SKIP.has(e.name) ? [] : e.isDirectory() ? walk(join(dir, e.name)) : EXTS.has(extname(e.name)) ? [join(dir, e.name)] : [])

const errors = []
const seen = new Set()
for (const d of scanDirs) {
  if (!existsSync(join(root, d))) continue
  for (const file of walk(join(root, d))) {
    const rel = relative(root, file).split('\\').join('/')
    const n = lines(file)
    const entry = whitelist[rel]
    if (entry) seen.add(rel)
    if (n <= limit) {
      if (entry) errors.push(`${rel}：${n} 行，已在 ${limit} 行以内，请从白名单移除`)
    } else if (!entry) {
      errors.push(`${rel}：${n} 行，超过 ${limit} 行，请拆分（或写明理由后登记白名单）`)
    } else if (n > entry.max) {
      errors.push(`${rel}：${n} 行，白名单上限 ${entry.max}，超长文件不许再变长（${entry.split_in ?? ''}）`)
    }
  }
}
for (const rel of Object.keys(whitelist)) {
  if (!seen.has(rel)) errors.push(`${rel}：白名单里的文件已不存在，请从白名单移除`)
}

if (errors.length) {
  console.error(`文件长度检查未通过（上限 ${limit} 行）：\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`文件长度检查通过：源码文件均在 ${limit} 行以内，白名单 ${Object.keys(whitelist).length} 个`)
