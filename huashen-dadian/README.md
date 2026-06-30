<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/修仙-化神大典-gold?style=for-the-badge">
  <img alt="化神大典" src="https://img.shields.io/badge/Xianxia-Ascension-gold?style=for-the-badge">
</picture>

# 化神大典 · 凡人修仙贺寿

> 凡人之躯 · 逆天修行 · 从黄枫谷到星海 · 自炼气至化神

致敬《凡人修仙传》的沉浸式修仙贺寿网站。灵气粒子、青竹蜂云剑、竹海远山、3D 仙帖、仙烛烟花——用浏览器渲染修真世界。

---

## ✦ 效果预览

| 启帖 | 赐福 | 飞升 |
|------|------|------|
| 3D 仙帖 · 视差灵光 | 祝福灵笺 · 悬停观灵 | 点燃仙烛 · 烟花齐放 |
| 鼠标移动卡片倾斜 | 自定义输入祝福 | 72 口飞剑掠阵 |

```
┌────────────────────────────────────────────────────┐
│                                                    │
│         🦅            ─── 凡 人 修 仙 ───          │
│                                                        │
│                   惠  道  友                            │
│                恭贺 · 化神大典                          │
│                                                        │
│          凡人之躯 · 逆天修行                            │
│     从黄枫谷到星海 · 自炼气至化神                       │
│                                                        │
│              [ 启 封 仙 帖 → ]                         │
│                                                        │
│   ─────────────── 远山竹海 ───────────────             │
│   🎋  🎋  🎋  🎋  🎋  🎋  🎋  🎋                    │
└────────────────────────────────────────────────────┘
```

---

## 🏗️ 技术架构

```
huashen-dadian/
├── index.html                    # SPA 入口
├── vite.config.ts                # Vite 5 + Tailwind v4 插件
├── src/
│   ├── main.tsx                  # React 18 挂载
│   ├── App.tsx                   # 三屏路由 + 全局视觉层
│   ├── components/
│   │   ├── ErrorBoundary.tsx     # 修仙风错误降级
│   │   ├── ParticleBackground.tsx # tsparticles 粒子引擎
│   │   ├── BambooLandscape.tsx   # SVG 远山竹海
│   │   ├── FlyingSwords.tsx      # 72 口青竹蜂云剑
│   │   └── BambooLeaves.tsx      # 竹叶飘落物理
│   ├── pages/
│   │   ├── SplashScreen.tsx      # 第一屏 · 启帖
│   │   ├── BlessingWall.tsx      # 第二屏 · 赐福
│   │   └── AscensionCeremony.tsx # 第三屏 · 飞升
│   ├── styles/
│   │   ├── tokens.css            # Design Token
│   │   └── globals.css           # 全局样式 + 关键帧
│   └── data/
│       └── wishes.ts             # 仙门祝福语料
```

### 技术选型

| 层 | 方案 | 选择理由 |
|----|------|---------|
| 框架 | React 18 + TypeScript | 组件化 + 类型安全 |
| 构建 | Vite 5 | HMR 极快，ESBuild 预构建 |
| 样式 | Tailwind CSS v4 | CSS-first 配置，`@tailwindcss/vite` 插件 |
| 粒子 | @tsparticles/react v4 | 400 粒子 + 连线 + 鼠标引力 + 闪烁 |
| 动画 | Framer Motion v12 | AnimatePresence 退出动画 CSS 做不到 |
| 烟花 | canvas-confetti | 12 波次金紫烟花 + 终局粒子堆叠 |
| 可视化 | SVG + Canvas 2D | 飞剑矢量化 + 粒子像素级控制 |

### 设计 Token

```css
--gold:        #C9A86C;  /* 仙金 · 主色 */
--gold-light:  #E8D5A8;  /* 浅金 · 高光 */
--purple:      #6C3CE1;  /* 紫气 · 辅色 */
--jade:        #5B8C5A;  /* 翡翠 · 灵玉 */
--cyan:        #4A9E9E;  /* 道韵青 */
--void:        #08041A;  /* 玄天 · 背景 */
```

---

## 🚀 本地运行

```bash
# 1. 克隆项目
git clone https://github.com/your-username/huashen-dadian.git
cd huashen-dadian

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
# → http://localhost:5173

# 4. 生产构建
npm run build   # → dist/
npm run preview # → http://localhost:4173
```

**环境要求**: Node.js ≥ 18。国内用户无需科学上网——项目已使用系统自带中文字体（华文行楷 / 楷体 / 宋体），CDN 依赖仅 Tailwind 和 canvas-confetti。

---

## 🎯 核心功能

### 粒子引擎
```typescript
// 400 粒子 + 星座连线 + 鼠标漩涡 + 五行色彩
<ParticlesProvider init={loadSlim}>
  <Particles options={{
    particles: { number: 400, links: { distance: 140 } },
    interactivity: { onHover: { mode: 'attract' }, onClick: { mode: 'push' } }
  }} />
</ParticlesProvider>
```

### 3D 卡片视差
```
    鼠标移动
       ↓
  rAF 节流跟踪 (60fps)
       ↓
  setMousePos({ x, y })
       ↓
  perspective(800px) rotateX/Y     ← 外层 motion.div 做入场动画
       ↑                              内层 div 做 3D 旋转
  分层架构避免 framer-motion 覆盖
```

### 飞剑系统
72 口青竹蜂云剑独立飞掠：
- 随机速度 / 高度 / 延迟
- SVG 渐变剑身：青色 → 翠绿 → 透明
- 正弦波飞行轨迹 + 旋转
- `animationend` 自动回收 DOM

### 竹叶飘落
- JS 驱动的独立物理模拟（非 CSS keyframes）
- 每片叶子：随机大小 / 漂移 / 旋转 / 透明度曲线
- `requestAnimationFrame` 驱动，`performance.now()` 计时

### 三屏叙事
```
启帖 ──→ 赐福 ──→ 飞升
  ↑                   │
  └─── 再修仙途 ←─────┘

过渡: Framer Motion AnimatePresence
- 启帖→赐福: slide left
- 赐福→飞升: scale in
- 飞升→启帖: fade
```

---

## 🐛 踩坑记录

| 问题 | 根因 | 解决 |
|------|------|------|
| 所有 className 无效 | Vite 裸模板没装 Tailwind | `npm i -D tailwindcss @tailwindcss/vite` |
| 3D 卡片不旋转 | framer-motion 覆盖 transform | 分层：外层做入场动画，内层做 3D |
| tsparticles v4 不渲染 | 缺少 `ParticlesProvider` + `loadSlim` | 包裹 App 并传 `init={loadSlim}` |
| 卡片宽度只有 270px | `motion.div` 无宽度，flex 子元素收缩 | 加 `w-full max-w-2xl` |
| 祝福卡重复 key | `Date.now()` 毫秒内可能相同 | `useRef(counter)` 自增 ID |
| 烟花内存泄漏 | `setInterval`/`setTimeout` 未清理 | `useRef<timers[]>` + `useEffect` cleanup |
| Google Fonts 阻塞渲染 | 国内被墙 | 系统字体 fallback：华文行楷 / 楷体 |

---

## 📊 性能

| 指标 | 数值 |
|------|------|
| 首屏 JS | 401 KB (Gzip 127 KB) |
| CSS | 27 KB (Gzip 5.5 KB) |
| 粒子 FPS | 60 (桌面)  |
| 模块数 | 683 (tree-shaken) |
| 零运行时错误 | ✅ |
| WCAG 2.2 | prefers-reduced-motion + focus-visible + aria-label |

---

## 🔧 自定义

**修改寿星姓名**: 编辑 `src/App.tsx` 第 37 行
```tsx
<SplashScreen honoreeName="惠 道 友" />  // ← 改为你的名字
```

**修改生辰日期**: 编辑 `src/pages/SplashScreen.tsx`
```tsx
岁次甲辰 · 天降祥瑞    // ← 改为实际年份
```

**替换祝福语**: 编辑 `src/data/wishes.ts`
```ts
{ id: 1, text: '你的祝福语', from: '你的署名' },
```

---

## 📄 License

MIT — 道友请自取，福泽共享，仙缘广结。

---

<p align="center">
  <sub>青竹蜂云剑 · 七十二口飞剑已就绪 ⚔️</sub>
</p>
