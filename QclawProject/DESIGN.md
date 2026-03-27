# 全球气候变化探索平台 - 设计规范

> 本设计规范遵循 frontend-design 技能指南，采用 **Eco-Futurism（生态未来主义）** 美学方向。

---

## 1. 设计理念

### 1.1 美学定位

**核心理念**: 「流动的数据 · 有机的洞察」

气候变化本质上是大自然的流动与循环。我们将数据可视化与自然元素融合，创造一个既科学严谨又富有生命力的界面体验。

### 1.2 设计风格

| 维度 | 选择 | 说明 |
|------|------|------|
| 主基调 | Eco-Futurism | 融合自然元素与未来感数据可视化 |
| 氛围 | 冷静但温暖 | 深色背景营造沉浸感，暖色点缀带来希望 |
| 记忆点 | 流体动画 + 呼吸感 | 模拟自然界的水流、气流运动 |

### 1.3 差异化设计

**为什么让人难忘**：
- 🌊 流体动效贯穿全站，模拟气候流动
- 🌡️ 温度可视化采用「冷暖渐变」而非传统红蓝
- 🌍 3D 地球带有「呼吸」动画，象征生命脉动

---

## 2. 色彩系统

### 2.1 主色板

```css
:root {
  /* 核心色 - 深海蓝 */
  --color-primary: #0A1628;      /* 主背景 - 深夜海洋 */
  --color-primary-light: #162438; /* 卡片背景 */
  --color-primary-dark: #050D17;  /* 更深背景 */

  /* 强调色 - 极光青 */
  --color-accent: #00D4AA;       /* 主强调色 */
  --color-accent-light: #00F5C4; /* 浅色强调 */
  --color-accent-dim: #00A88A;   /* 暗色强调 */

  /* 语义色 */
  --color-danger: #FF6B6B;       /* 危险/高温 */
  --color-warning: #FFA502;      /* 警告 */
  --color-info: #3498DB;         /* 信息 */
  --color-success: #00D4AA;      /* 正常/安全 */

  /* 渐变色 */
  --gradient-accent: linear-gradient(135deg, #00D4AA 0%, #00B894 100%);
  --gradient-danger: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  --gradient-bg: linear-gradient(135deg, #0A1628 0%, #1A2A3A 50%, #0D1F30 100%);
}
```

### 2.2 温度色阶

```
温度异常可视化（替代传统红蓝）：

+3°C    ████████████████  #FF6B6B (珊瑚红)
+2°C    ██████████████    #FF8E72 (暖橙)
+1°C    ███████████       #FFA502 (琥珀)
 0°C    ████████          #FDCB6E (金黄)
-0.5°C  █████             #00D4AA (极光青 - 基准)
-1°C    ███               #00B894 (深青)
```

### 2.3 语义色彩

| 场景 | 颜色 | 用途 |
|------|------|------|
| 正常/安全 | `#00D4AA` | 正向指标、安全状态 |
| 警告/注意 | `#FFA502` | 中等风险、需关注 |
| 危险/紧急 | `#FF6B6B` | 高温、极端事件、告警 |
| 信息/中性 | `#3498DB` | 提示信息、非敏感数据 |

### 2.4 透明度层级

```css
/* 背景层级 */
--bg-overlay: rgba(10, 22, 40, 0.9);     /* 弹窗背景 */
--bg-card: rgba(22, 36, 56, 0.8);       /* 卡片背景 */
--bg-glass: rgba(255, 255, 255, 0.05);   /* 毛玻璃效果 */

/* 边框 */
--border-subtle: rgba(255, 255, 255, 0.08);
--border-default: rgba(255, 255, 255, 0.12);
--border-accent: rgba(0, 212, 170, 0.3);
```

---

## 3. 字体系统

### 3.1 字体选择

**为什么选择这些字体**：

| 字体 | 用途 | 理由 |
|------|------|------|
| **Outfit** | 标题/Display | 现代几何感，带有柔和圆角，适合科技感 |
| **DM Sans** | 正文/UI | 清晰易读，数字表现优秀 |
| **JetBrains Mono** | 代码/数据 | 等宽字体，适合数据展示 |

### 3.2 字体层级

```css
/* 字体栈 */
--font-display: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
--font-body: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'SF Mono', monospace;

/* 字号系统 */
--text-xs: 0.75rem;      /* 12px - 标签、小字 */
--text-sm: 0.875rem;     /* 14px - 辅助文字 */
--text-base: 1rem;       /* 16px - 正文 */
--text-lg: 1.125rem;     /* 18px - 强调 */
--text-xl: 1.25rem;      /* 20px - 副标题 */
--text-2xl: 1.5rem;      /* 24px - 卡片标题 */
--text-3xl: 1.875rem;    /* 30px - 章节标题 */
--text-4xl: 2.25rem;      /* 36px - Hero 标题 */
--text-5xl: 3rem;         /* 48px - 大屏数字 */

/* 行高 */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### 3.3 数字展示

数字（大屏/关键指标）使用 **Outfit**，字重 700-800，突出显示。

---

## 4. 布局规范

### 4.1 栅格系统

```css
/* 12 栏栅格 */
--grid-gap: 1.5rem;      /* 栏间距 */
--container-max: 1440px;  /* 最大宽度 */
--container-padding: 3.75rem;  /* 60px 页面边距 */
```

### 4.2 响应式断点

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

### 4.3 布局模式

| 页面 | 布局 | 说明 |
|------|------|------|
| 首页 | Hero + Grid | 大幅 Hero + 4 列功能卡片 |
| 数据面板 | Sidebar + Main | 左侧导航 + 右侧 3 列图表 |
| 对比分析 | Header + Content | 顶部筛选 + 主体对比表格 |
| 大屏 | 3-Column | 左侧 320px + 中间 flex + 右侧 320px |

### 4.4 间距系统

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

---

## 5. 组件规范

### 5.1 卡片组件

```css
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 1rem;           /* 16px 圆角 */
  padding: 1.5rem;               /* 24px 内边距 */
  backdrop-filter: blur(12px);   /* 毛玻璃效果 */
  transition: all 0.3s ease;
}

.card:hover {
  border-color: var(--border-accent);
  box-shadow: 0 0 30px rgba(0, 212, 170, 0.15);
  transform: translateY(-4px);
}
```

### 5.2 按钮组件

```css
/* 主要按钮 */
.btn-primary {
  background: var(--gradient-accent);
  color: #fff;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  box-shadow: 0 0 20px rgba(0, 212, 170, 0.4);
  transform: translateY(-2px);
}

/* 次要按钮 */
.btn-secondary {
  background: transparent;
  border: 1px solid var(--border-default);
  color: var(--text-primary);
}

.btn-secondary:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
```

### 5.3 导航栏

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: rgba(10, 22, 40, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-subtle);
  z-index: 1000;
}
```

### 5.4 图表容器

```css
.chart-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 0.75rem;
  padding: 1.25rem;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.chart {
  width: 100%;
  height: 300px;  /* 标准图表高度 */
}
```

---

## 6. 动效规范

### 6.1 全局动效原则

> **核心概念**: 「流动感」—— 模拟自然界的水流、气流运动

### 6.2 基础动画

```css
/* 淡入上移动画 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 呼吸动画（用于大屏地球） */
@keyframes breathe {
  0%, 100% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.02);
    opacity: 1;
  }
}

/* 旋转轨道 */
@keyframes orbit {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* 脉冲警告 */
@keyframes pulseWarning {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

### 6.3 动画时长

```css
--duration-fast: 150ms;    /* 微交互 */
--duration-normal: 300ms;  /* 标准过渡 */
--duration-slow: 500ms;   /* 页面元素 */
--duration-slower: 1s;     /* 大屏动画 */
```

### 6.4 缓动函数

```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);  /* 弹性退出 */
--ease-in-out-sine: cubic-bezier(0.37, 0, 0.63, 1);  /* 柔和进 */
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);  /* 回弹效果 */
```

### 6.5 典型场景动画

| 场景 | 动画 | 时长 |
|------|------|------|
| 页面加载 | 依次淡入 (stagger 0.1s) | 0.5s |
| 卡片悬停 | 上浮 + 发光 | 0.3s |
| 数字变化 | 计数动画 | 1s |
| 大屏地球 | 浮动 + 呼吸 | 6s 循环 |
| 轨道旋转 | 线性旋转 | 20-40s |
| 告警闪烁 | 脉冲 | 1.5s 循环 |

---

## 7. 背景与视觉细节

### 7.1 背景层次

```css
/* 首页背景 */
.hero-bg {
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(0, 150, 200, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(0, 212, 170, 0.1) 0%, transparent 50%),
    var(--gradient-bg);
}

/* 大屏背景 */
.bigscreen-bg {
  background: 
    radial-gradient(ellipse at 30% 30%, rgba(0, 100, 150, 0.2) 0%, transparent 40%),
    radial-gradient(ellipse at 70% 70%, rgba(0, 212, 170, 0.15) 0%, transparent 40%),
    linear-gradient(180deg, #050A10 0%, #0A1628 50%, #0D1F30 100%);
}
```

### 7.2 纹理与叠加

```css
/* 可选：添加微妙的噪点纹理 */
.noise-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,...");
}
```

---

## 8. 大屏专项规范

### 8.1 大屏布局

```
┌─────────────────────────────────────────────────────────┐
│                    顶部标题栏 (80px)                     │
├──────────┬─────────────────────────────┬──────────────┤
│          │                             │              │
│ 左侧面板  │      中央 3D 地球           │   右侧面板   │
│ (320px)  │      (flex: 1)              │   (320px)    │
│          │                             │              │
│ 温度监测  │   ┌─────────────┐          │  极端天气    │
│ CO₂浓度  │   │   🌍 3D     │          │  区域排行    │
│ 海平面    │   │   地球动画   │          │  实时预警    │
│          │   └─────────────┘          │              │
├──────────┴─────────────────────────────┴──────────────┤
│                    底部统计条                         │
└─────────────────────────────────────────────────────────┘
```

### 8.2 大屏标题

- 字体：Outfit, 32px, 700 weight
- 渐变文字效果
- 副标题装饰线

### 8.3 大屏时钟

- JetBrains Mono
- 实时更新（每秒）
- 极光青色

---

## 9. 响应式设计

### 9.1 移动端适配

```css
@media (max-width: 768px) {
  /* 导航简化 */
  .navbar { padding: 0 1rem; }
  .nav-links { display: none; }  /* 改用汉堡菜单 */

  /* 卡片单列 */
  .features-grid { grid-template-columns: 1fr; }

  /* 大屏转为纵向 */
  .bigscreen-main {
    grid-template-columns: 1fr;
  }

  /* 字体缩小 */
  :root {
    --text-4xl: 2rem;
    --text-5xl: 2.5rem;
  }
}
```

---

## 10. 可访问性

### 10.1 对比度

- 文本与背景对比度 ≥ 4.5:1
- 大文本对比度 ≥ 3:1
- 交互元素有明确的焦点状态

### 10.2 焦点状态

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

### 10.3 减少动画

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 11. 实现检查清单

### 设计实施

- [ ] 安装 Outfit, DM Sans, JetBrains Mono 字体
- [ ] 建立 CSS 变量系统
- [ ] 实现组件库（卡片、按钮、导航）
- [ ] 添加动效库
- [ ] 大屏 3D 地球效果
- [ ] 响应式适配
- [ ] 可访问性优化

### 预期效果

- ✅ 深色沉浸式界面
- ✅ 极光青色点缀贯穿全站
- ✅ 流体动效模拟气候流动
- ✅ 3D 地球成为视觉焦点
- ✅ 清晰的数字层级
- ✅ 专业但有温度的数据展示
