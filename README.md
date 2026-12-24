# 露格尼卡王国 · 异世界档案馆

《Re:从零开始的异世界生活》沉浸式主题网站 —— 纯静态前端，可作为 GitHub Pages 项目站点直接部署。

> 非官方粉丝向作品。角色立绘、主视觉、动画剧照与系列 Logo 均取自官方动画网站，仅用于展示与介绍；著作权归原作者与制作委员会所有。详见文末「素材与版权」。

## 预览

```bash
npm install
npm run dev        # http://localhost:5173
```

生产构建与本地预览：

```bash
npm run build      # tsc -b && vite build → dist/
npm run preview    # http://localhost:4173
```

## 技术栈

| 领域 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript + Vite 8 |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`，设计变量写在 `src/index.css` 的 `@theme` 中） |
| 动效 | GSAP 3 + ScrollTrigger（固定式滚动叙事、横向王选卷轴、视差、逐字显影） |
| 平滑滚动 | Lenis（接入 GSAP ticker 与 ScrollTrigger） |
| 图标 | lucide-react |
| 字体 | 自托管子集字体：Cinzel、Cormorant Garamond、Noto Serif SC、Noto Sans SC |

未使用 Three.js / Rive / Lottie —— 粒子与纹章全部用 Canvas 2D 与内联 SVG 实现，包体更小、维护更简单。

## 板块结构

1. **首屏 Hero** —— 艾米莉亚主视觉、逐字入场、鼠标视差、漂浮光尘、磁吸按钮、滚动提示。
2. **卷一 · 世界观** —— 编辑式导语 + 四条「档案条目」（王国 / 王选 / 七大罪魔女 / 魔法与契约），悬停或点击切换右侧粘性图版。
3. **卷二 · 角色档案** —— 9 位角色（菜月昴、艾米莉亚、帕克、蕾姆、拉姆、贝阿特丽丝、罗兹瓦尔、莱因哈鲁特、莎缇拉）。名录切换、3D 倾斜立绘、官方表情差分条、完整档案弹窗（ESC / 点击遮罩关闭）。莎缇拉官方未公开立绘，采用「封存档案」剪影方案。
4. **卷三 · 死亡回归** —— 全屏固定式滚动叙事（4 段：死亡 → 回归 → 代价 → 改写）。画面由 9 块扇形碎片从散落状态「倒转重组」，配色由暗红经魔女紫过渡到黎明金；HUD 轮回收数、进度条与分段跳转。移动端 / 减少动态偏好下自动降级为纵向堆叠。
5. **卷四 · 王选** —— 桌面端固定横向卷轴（5 个阵营 + 引言，按滚动进度横移）；移动端纵向卡片。每个阵营有独立纹章、立绘、政见与成员。
6. **卷五 · 世界地图** —— 手绘 SVG 幻想地图（王都、罗兹瓦尔宅邸、圣域、普利斯特拉、普莱阿德斯监视塔、大瀑布），路线描线动画，点击光点切换右侧地点档案。
7. **卷六 · 故事时间线** —— 四季 / 六章；默认开启「剧透保护」，深度剧透以模糊 + 遮罩隐藏，可逐条揭晓或一键关闭保护。
8. **卷七 · 视觉档案（画廊）** —— 瀑布流画廊 + 全屏灯箱（键盘 ← → / ESC、邻图预加载）。
9. **Footer** —— 收尾文案、卷宗目录、官方资料链接、返回顶部、素材版权说明。

全局：加载动画、自定义拖尾光标（仅桌面精确指针）、顶部滚动进度条、玻璃拟态导航（滚动变色 + 当前章节高亮）、移动端全屏菜单。

## 响应式与可访问性

- 断点：手机（<768）、平板（768–1023）、笔记本（≥1024，启用固定滚动/横向卷轴）、桌面（≥1280）。
- `prefers-reduced-motion`：关闭 Lenis、视差、倾斜、粒子、固定滚动，所有内容静态可见。
- 触屏 / 粗指针设备自动隐藏自定义光标；`focus-visible` 焦点环；弹窗与灯箱支持 ESC，带 `aria-modal` / `role="dialog"`。
- 图片全部 `loading="lazy"`（首屏图 `fetchpriority="high"` 并 preload），统一 WebP；动画仅使用 transform / opacity / clip-path。

## 目录

```
rezero-archive/
├─ public/
│  ├─ favicon.svg
│  └─ img/                 # 由 scripts/prepare_assets.py 生成
│     ├─ chars/            # 角色立绘 + 表情差分（face-*.webp）
│     ├─ royal/            # 王选候选者与阵营成员立绘
│     ├─ scenes/           # 主视觉 / 场景
│     └─ timeline/         # 各季代表剧照
├─ scripts/
│  ├─ prepare_assets.py    # 素材压缩为 WebP（读取 ../_research/raw）
│  └─ build_fonts.py       # 生成自托管字体子集（中文字体按源码用字裁剪）
├─ src/
│  ├─ data/                # 角色 / 世界观 / 王选 / 地图 / 时间线 / 画廊 文案数据
│  ├─ components/          # 预加载、光标、导航、纹章 SVG、粒子、角色弹窗等
│  ├─ sections/            # 9 个页面板块
│  ├─ lib/                 # gsap 注册、资源路径、Lenis 与滚动工具
│  ├─ styles/fonts.css     # @font-face（指向 src/assets/fonts 的子集文件）
│  ├─ assets/fonts/        # 生成的 woff2 子集
│  └─ index.css            # Tailwind v4 主题变量 + 组件样式 + 动效
├─ vite.config.ts          # base: './'（相对路径，适配 GitHub Pages 子路径）
└─ dist/                   # npm run build 产物
```

同级的 `../_research/` 是资料调研目录：官方站点抓取的 HTML、原始图片（`raw/`）与字体源文件（`fonts/`），不参与构建，可按需删除（重新生成素材/字体时需要）。

## 修改内容后需要做的事

- **新增 / 修改中文文案后重新生成字体子集**（否则新字会回退到系统字体）：
  ```bash
  python scripts/build_fonts.py
  ```
- **更换图片**：把原图放进 `../_research/raw/` 并更新 `scripts/prepare_assets.py` 映射后执行：
  ```bash
  python scripts/prepare_assets.py
  ```

## 部署到 GitHub Pages

- 线上地址：<https://ker0el.github.io/rezero-archive/>
- 仓库：<https://github.com/Ker0el/rezero-archive>（`main` 为源码，`gh-pages` 分支为构建产物，Pages 从 `gh-pages` 的根目录发布）

站点是纯静态单页，无后端、无路由（使用锚点导航），刷新不会 404。`vite.config.ts` 已设置 `base: './'`，所以同一份构建既可在根域名也可在 `https://<user>.github.io/<repo>/` 子路径下工作。

更新线上版本：

```bash
npm run deploy     # build 后把 dist/ 推送到 gh-pages 分支，Pages 会自动重新构建
```

注意：CSS 自定义属性里若出现相对 `url()`，会相对样式表文件而不是页面解析（子路径部署时会 404）；需要用 `new URL(path, document.baseURI).href` 转成绝对地址（`Characters.tsx` 的表情差分条即如此处理）。

## 素材与版权

- 官方来源：<https://re-zero-anime.jp/tv/>（角色页 `character/`、故事页 `story/`、特别页 `special/`、首页主视觉）与 <https://kadokawa-animation.jp/lineup/re-zero-anime>。
- 版权声明：©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活製作委員会。
- 站内图片为官方站点公开资源经压缩后的本地副本，仅用于粉丝展示。**若要公开上线（例如 GitHub Pages），请自行确认素材使用范围；必要时改为外链官方资源或替换为已获授权的素材。** 页脚已保留来源与版权说明。
- 莎缇拉无官方立绘，角色卡与地图/画廊中未使用任何 AI 生成的仿官方角色图。
