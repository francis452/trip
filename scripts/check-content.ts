/**
 * 内容完整性校验 + 数据生成脚本
 *
 *   npm run content:check   仅校验（R1–R12），不写文件
 *   npm run content:gen     校验通过后生成 src/content/generated/attractions.json
 *
 * 校验规则见 docs/旅行攻略网站需求文档.md §6.3
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { attractionSchema, type Attraction } from '../src/types/attraction';
import { TIP_CATEGORY_ORDER } from '../src/lib/constants';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'src/content/attractions');
const OUT_DIR = path.join(ROOT, 'src/content/generated');
const OUT_FILE = path.join(OUT_DIR, 'attractions.json');

const shouldGenerate = process.argv.includes('--gen');

const C = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
};

const errors: string[] = [];
const warnings: string[] = [];

function fail(file: string, rule: string, message: string) {
  errors.push(`${file}  [${rule}] ${message}`);
}
function warn(file: string, rule: string, message: string) {
  warnings.push(`${file}  [${rule}] ${message}`);
}

/* ------------------------------------------------------------------ */
/* 读取                                                               */
/* ------------------------------------------------------------------ */

function readContentFiles(): { file: string; raw: string }[] {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`${C.red}找不到内容目录：${CONTENT_DIR}${C.reset}`);
    process.exit(1);
  }
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .sort()
    .map((f) => ({
      file: f,
      raw: fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8'),
    }));
}

/* ------------------------------------------------------------------ */
/* R1–R12 校验                                                        */
/* ------------------------------------------------------------------ */

function validate(file: string, a: Attraction, allSlugs: Set<string>): void {
  const name = a.slug || file;

  // R2 亮点速览恰好 5 条
  if (a.highlights.length !== 5) {
    fail(file, 'R2', `${name}：highlights 必须恰好 5 条，实际 ${a.highlights.length} 条`);
  }

  // R3 月度适宜度 12 个月，不重不漏
  if (a.bestTime.monthly.length !== 12) {
    fail(file, 'R3', `${name}：monthly 必须 12 项，实际 ${a.bestTime.monthly.length} 项`);
  } else {
    const months = a.bestTime.monthly.map((m) => m.month).sort((x, y) => x - y);
    const expected = Array.from({ length: 12 }, (_, i) => i + 1);
    if (months.join(',') !== expected.join(',')) {
      fail(file, 'R3', `${name}：月份序列异常，实际 [${months.join(',')}]`);
    }
  }

  // R4 四季详解 4 项
  if (a.bestTime.seasons.length !== 4) {
    fail(file, 'R4', `${name}：seasons 必须 4 项，实际 ${a.bestTime.seasons.length} 项`);
  } else {
    const seasons = a.bestTime.seasons.map((s) => s.season).sort();
    if (new Set(seasons).size !== 4) {
      fail(file, 'R4', `${name}：四季存在重复，实际 [${seasons.join(',')}]`);
    }
  }

  // R5 至少 2 套路线，且天数与日程一致
  if (a.itineraries.length < 2) {
    fail(file, 'R5', `${name}：itineraries 至少 2 套，实际 ${a.itineraries.length} 套`);
  }
  for (const it of a.itineraries) {
    if (it.dayPlans.length !== it.days) {
      fail(
        file,
        'R5',
        `${name}：路线「${it.name}」声明 ${it.days} 天，但 dayPlans 有 ${it.dayPlans.length} 天`,
      );
    }
    it.dayPlans.forEach((d, i) => {
      if (d.day !== i + 1) {
        fail(file, 'R5', `${name}：路线「${it.name}」第 ${i + 1} 个日程 day=${d.day}，应为 ${i + 1}`);
      }
    });
  }

  // R6 打卡点 3–8 个
  if (a.checkpoints.length < 3 || a.checkpoints.length > 8) {
    fail(file, 'R6', `${name}：checkpoints 需为 3–8 个，实际 ${a.checkpoints.length} 个`);
  }

  // R7 图集 ≥ 6 张，且 alt 非空
  if (a.gallery.length < 6) {
    fail(file, 'R7', `${name}：gallery 至少 6 张，实际 ${a.gallery.length} 张`);
  }
  a.gallery.forEach((img, i) => {
    if (!img.alt || !img.alt.trim()) {
      fail(file, 'R7', `${name}：第 ${i + 1} 张图缺少 alt`);
    }
  });
  if (!a.cover.alt || !a.cover.alt.trim()) {
    fail(file, 'R7', `${name}：封面图缺少 alt`);
  }

  for (const img of [a.cover, ...a.gallery]) {
    if (!img.src.startsWith('/images/') || img.src.includes('..') || img.src.includes('\\')) {
      fail(file, 'R7', `${name}：图片必须使用有效的本地 /images/ 路径：${img.src}`);
      continue;
    }
    const localPath = path.join(ROOT, 'public', img.src.slice(1));
    if (!fs.existsSync(localPath) || fs.statSync(localPath).size === 0) {
      fail(file, 'R7', `${name}：图片文件不存在或为空：${img.src}`);
    }
    if (!img.credit?.url || !img.credit?.license) {
      fail(file, 'R7', `${name}：照片缺少来源链接或许可：${img.src}`);
    }
  }

  // R8 贴士覆盖 5 个分类，每类 ≥ 2 条
  for (const cat of TIP_CATEGORY_ORDER) {
    const count = a.tips.filter((t) => t.category === cat).length;
    if (count < 2) {
      fail(file, 'R8', `${name}：贴士分类「${cat}」需 ≥ 2 条，实际 ${count} 条`);
    }
  }

  // R9 美食 ≥ 5 条，且至少 1 条避坑
  if (a.food.length < 5) {
    fail(file, 'R9', `${name}：food 至少 5 条，实际 ${a.food.length} 条`);
  }
  if (!a.food.some((f) => f.isAvoid)) {
    fail(file, 'R9', `${name}：food 至少 1 条 isAvoid 避坑提示`);
  }

  // R10 核对日期合法且不晚于今天
  const verified = new Date(`${a.lastVerified}T00:00:00Z`);
  if (Number.isNaN(verified.getTime())) {
    fail(file, 'R10', `${name}：lastVerified「${a.lastVerified}」不是合法日期`);
  } else {
    const today = new Date();
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    if (verified.getTime() > todayUtc) {
      fail(file, 'R10', `${name}：lastVerified「${a.lastVerified}」晚于今天`);
    }
  }

  // R11 经纬度范围（Zod 已覆盖，这里做二次确认以便给出更明确的报错）
  if (a.geo.lat < -90 || a.geo.lat > 90 || a.geo.lng < -180 || a.geo.lng > 180) {
    fail(file, 'R11', `${name}：经纬度超出合法范围`);
  }

  // R12 引用的关联景点必须存在
  for (const rel of a.related) {
    if (!allSlugs.has(rel.slug)) {
      fail(file, 'R12', `${name}：related 引用了不存在的 slug「${rel.slug}」`);
    }
  }

  // 补充建议：住宿建议至少 1 条
  if (a.hotels.length < 1) {
    warn(file, 'W1', `${name}：缺少住宿建议`);
  }
  // 补充建议：导语字数
  if (a.intro.length < 150 || a.intro.length > 250) {
    warn(file, 'W2', `${name}：导语 ${a.intro.length} 字，建议控制在 150–250 字`);
  }
}

/* ------------------------------------------------------------------ */
/* 主流程                                                             */
/* ------------------------------------------------------------------ */

const files = readContentFiles();

if (files.length === 0) {
  console.error(`${C.red}内容目录为空：${CONTENT_DIR}${C.reset}`);
  process.exit(1);
}

// 第一遍：解析 + Zod 校验
const parsed: { file: string; data: Attraction }[] = [];

for (const { file, raw } of files) {
  let fm: Record<string, unknown>;
  try {
    fm = matter(raw).data as Record<string, unknown>;
  } catch (err) {
    fail(file, 'PARSE', `frontmatter 解析失败：${(err as Error).message}`);
    continue;
  }

  const result = attractionSchema.safeParse({ ...fm, body: matter(raw).content });
  if (!result.success) {
    for (const issue of result.error.issues) {
      fail(file, 'R1', `${issue.path.join('.') || '(根)'}：${issue.message}`);
    }
    continue;
  }
  parsed.push({ file, data: result.data });
}

// 第二遍：跨文件规则（R12 依赖全量 slug）
const allSlugs = new Set(parsed.map((p) => p.data.slug));

// slug 唯一性
const seen = new Map<string, string>();
for (const { file, data } of parsed) {
  const prev = seen.get(data.slug);
  if (prev) {
    fail(file, 'R12', `slug「${data.slug}」重复（已出现在 ${prev}）`);
  } else {
    seen.set(data.slug, file);
  }
}

// 文件名与 slug 一致
for (const { file, data } of parsed) {
  const expected = `${data.slug}.mdx`;
  if (file !== expected) {
    fail(file, 'R12', `文件名应为 ${expected}，实际 ${file}`);
  }
}

for (const { file, data } of parsed) {
  validate(file, data, allSlugs);
}

/* ------------------------------------------------------------------ */
/* 输出                                                               */
/* ------------------------------------------------------------------ */

console.log('');
console.log(`${C.bold}内容完整性校验${C.reset} ${C.dim}(R1–R12)${C.reset}`);
console.log(`${C.dim}${'─'.repeat(52)}${C.reset}`);

if (warnings.length > 0) {
  for (const w of warnings) console.log(`${C.yellow}⚠${C.reset} ${w}`);
}
if (errors.length > 0) {
  for (const e of errors) console.log(`${C.red}✗${C.reset} ${e}`);
  console.log('');
  console.log(
    `${C.red}${C.bold}校验失败${C.reset}：${parsed.length} 个文件中 ${errors.length} 处问题`,
  );
  process.exit(1);
}

console.log(
  `${C.green}✓${C.reset} ${parsed.length} 个景点全部通过校验${C.dim}（${allSlugs.size} 个唯一 slug）${C.reset}`,
);

if (shouldGenerate) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const ordered = parsed
    .map((p) => p.data)
    .sort((a, b) => a.order - b.order);
  fs.writeFileSync(OUT_FILE, `${JSON.stringify(ordered, null, 2)}\n`, 'utf8');
  console.log(`${C.cyan}→${C.reset} 已生成 ${path.relative(ROOT, OUT_FILE)}`);
}

console.log('');
