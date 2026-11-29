# Trip 旅行攻略

中国十大目的地的响应式攻略站，使用 Next.js 15、React 19、TypeScript 和 Tailwind CSS，构建后输出静态网站。

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm ci
npm run dev
```

开发预览默认地址为 http://localhost:3000 。启动前会自动生成并校验内容数据。

生产预览：

```bash
npm run build
npm start
```

生产预览地址为 http://localhost:4173 。也可使用 `npm start -- --port 4174` 指定端口。静态发布目录为 `out/`，托管服务须支持目录内的 `index.html`。

## 已实现

- 首页、十大景点榜单、10 个独立攻略页、收藏页、关于页、位置示意页和照片来源页。
- 每个攻略提供概览、亮点、月份/季节建议、交通、门票预约、行程时间轴、打卡点、美食、住宿、贴士、实用信息及关联目的地。
- 搜索、类型/省份/季节筛选与排序；筛选条件保存在 URL 中。
- 攻略 Tab 与地址 hash 同步、页内导航、图片灯箱、复制链接与系统分享。
- 收藏保存在本机 localStorage；各页面与页头数量同步。
- 70 张本地实景照片（每个目的地 1 张封面 + 6 张图集），首页背景同样使用实拍。
- 内容结构与图片路径校验、静态导出、页面 metadata、JSON-LD、sitemap 和 robots。

## 检查命令

```bash
npm run content:check
npm run typecheck
npm run lint
npm test
npm run build
npm run test:export
```

`content:check` 会拦截不存在的图片、缺失的来源/许可、模块字段缺失，以及错误的景点关联。`test:export` 检查实际导出的 10 个详情页、70 处照片引用、首页封面和 sitemap。

## 内容维护

- 需求文档：[旅行攻略网站需求文档](docs/旅行攻略网站需求文档.md)。
- 攻略源文件：`src/content/attractions/*.mdx`，采用 YAML frontmatter 和 Markdown 正文。
- 类型与字段规则：`src/types/attraction.ts`；构建时读取 frontmatter 并生成 JSON，生成文件不纳入 Git。
- 公共组件位于 `src/components/`；站点路由位于 `src/app/`。
- 票价、开放时间、预约规则等属于攻略参考草稿，尚未完成逐项官方核验，正式发布前需复核。
- 地图当前为位置示意和导航链接；未接入实时地图 API。离线缓存与用户账户尚未实现。

## 照片与授权

实景照片来自 Wikimedia Commons。每张照片的作者、作品页、许可链接与裁剪说明在攻略图集下方的「照片来源与授权」中列出，也可集中访问 `/photo-credits/`。

完整来源记录位于 `scripts/image-sources.json` 与 `public/images/credits.json`。图片已裁剪、缩放并转换为 WebP；各照片按原 CC BY、CC BY-SA、CC0 或公共领域状态使用，不适用代码许可。

如需重新生成图片：

```bash
python -m pip install Pillow
npm run images:prepare
```

原图缓存于被 Git 忽略的 `.tmp-commons/`，缓存缺失时会按来源记录下载。日常开发与构建使用已随项目保存的本地 WebP，不需要访问外部图床。

## 验收说明

当前版本可在本地构建、预览和交互。完整 Lighthouse 性能评分、所有浏览器兼容性与公网部署需在最终部署环境继续验收；不把本地通过构建等同于全部 PRD 验收完成。
