# 全球气候变化探索平台 - 技术规格文档

---

## 1. 技术栈

### 1.1 核心技术

| 类别 | 技术 | 版本 |
|------|------|------|
| 前端框架 | Vue 3 | ^3.4.0 |
| 构建工具 | Vite | ^5.0.0 |
| 路由 | Vue Router | ^4.2.0 |
| 状态管理 | Pinia | ^2.1.0 |
| UI 组件 | Element Plus | ^2.5.0 |
| 图表库 | ECharts | ^5.4.0 |
| 3D 渲染 | Three.js | ^0.160.0 |
| 样式 | SCSS | ^1.70.0 |

### 1.2 开发工具

| 工具 | 用途 |
|------|------|
| VS Code | 代码编辑器 |
| Chrome DevTools | 调试 |
| Figma | 设计稿（可选） |
| Git | 版本控制 |

---

## 2. 项目结构

```
climate-explorer/
├── public/                      # 静态资源
│   └── favicon.svg
├── src/
│   ├── assets/                 # 资源文件
│   │   ├── styles/            # 全局样式
│   │   │   ├── _variables.scss
│   │   │   ├── _reset.scss
│   │   │   └── _animations.scss
│   │   └── fonts/             # 字体文件
│   ├── components/             # 公共组件
│   │   ├── common/            # 通用组件
│   │   │   ├── AppCard.vue
│   │   │   ├── AppButton.vue
│   │   │   └── AppHeader.vue
│   │   ├── charts/            # 图表组件
│   │   │   ├── TempChart.vue
│   │   │   ├── Co2Chart.vue
│   │   │   └── SeaLevelChart.vue
│   │   └── globe/             # 3D 地球组件
│   │       └── Globe3D.vue
│   ├── views/                  # 页面视图
│   │   ├── HomeView.vue       # 首页
│   │   ├── DashboardView.vue   # 数据面板
│   │   ├── ComparisonView.vue  # 对比分析
│   │   └── BigScreenView.vue  # 可视化大屏
│   ├── router/                 # 路由配置
│   │   └── index.js
│   ├── stores/                 # Pinia 状态
│   │   ├── climate.js         # 气候数据
│   │   └── ui.js              # UI 状态
│   ├── composables/            # 组合式函数
│   │   ├── useClimate.js
│   │   └── useAnimation.js
│   ├── utils/                  # 工具函数
│   │   ├── api.js             # API 请求
│   │   └── format.js          # 格式化
│   ├── data/                   # 静态数据
│   │   └── climate.json        # 模拟数据
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 3. 组件设计

### 3.1 目录结构

```
components/
├── common/
│   ├── AppCard.vue          # 卡片组件
│   ├── AppButton.vue        # 按钮组件
│   ├── AppHeader.vue        # 顶部导航
│   ├── AppSidebar.vue       # 侧边栏
│   ├── AppFooter.vue        # 页脚
│   └── StatCard.vue         # 指标卡片
├── charts/
│   ├── LineChart.vue        # 折线图
│   ├── BarChart.vue         # 柱状图
│   ├── PieChart.vue         # 饼图
│   ├── AreaChart.vue        # 面积图
│   └── MapChart.vue         # 地图
└── globe/
    ├── Globe3D.vue          # 3D 地球主组件
    ├── GlobeSphere.vue      # 地球球体
    ├── GlobeOrbit.vue       # 轨道
    └── GlobeHotspot.vue     # 热点标记
```

### 3.2 组件接口示例

```vue
// StatCard.vue
<script setup>
defineProps({
  title: String,
  value: [String, Number],
  unit: String,
  trend: Number,        // 变化百分比
  trendDirection: {     // 趋势方向
    type: String,
    default: 'up'       // 'up' | 'down'
  },
  color: String         // 主题色
})
</script>
```

---

## 4. 数据设计

### 4.1 数据类型

```typescript
// 气候数据
interface ClimateData {
  // 温度数据
  temperature: {
    globalAnomaly: number;    // 全球温度异常 (°C)
    yearly: YearlyTemp[];      // 年度数据
    byContinent: ContinentTemp[];
  };

  // CO₂ 数据
  co2: {
    concentration: number;    // 浓度 (ppm)
    yearly: YearlyCO2[];
  };

  // 海平面
  seaLevel: {
    rise: number;             // 上升高度 (mm)
    rate: number;              // 年上升速度 (mm/年)
    yearly: YearlySeaLevel[];
  };

  // 极端天气
  extreme: {
    total: number;            // 总事件数
    byType: ExtremeType[];    // 分类统计
    recent: ExtremeEvent[];   // 最近事件
  };
}

// 年度数据
interface YearlyTemp {
  year: number;
  anomaly: number;
}

// 大陆温度
interface ContinentTemp {
  continent: string;
  anomaly: number;
  rank: number;
}
```

### 4.2 模拟数据结构 (data/climate.json)

```json
{
  "temperature": {
    "globalAnomaly": 1.18,
    "baseline": "1850-1900",
    "yearly": [
      { "year": 2024, "anomaly": 1.18 },
      { "year": 2023, "anomaly": 1.17 }
    ]
  },
  "co2": {
    "concentration": 421.5,
    "yearly": [
      { "year": 2024, "value": 422 },
      { "year": 2023, "value": 421 }
    ]
  },
  "seaLevel": {
    "totalRise": 91,
    "ratePerYear": 3.7,
    "since": 1993
  },
  "extreme": {
    "total": 156,
    "byType": [
      { "type": "flood", "count": 45 },
      { "type": "drought", "count": 32 }
    ]
  }
}
```

---

## 5. API 设计

### 5.1 内部 API（模拟）

```javascript
// utils/api.js

// 获取气候数据
export async function getClimateData() {
  return climateData;
}

// 获取温度趋势
export async function getTemperatureTrend(range = '100years') {
  // range: '1year' | '10years' | '100years'
  return filteredData;
}

// 获取国家列表
export async function getCountries() {
  return countryList;
}

// 获取国家对比数据
export async function getCountryComparison(countryCodes) {
  return comparisonData;
}
```

---

## 6. 路由设计

### 6.1 路由配置

```javascript
// router/index.js
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: '数据面板' }
  },
  {
    path: '/comparison',
    name: 'Comparison',
    component: () => import('@/views/ComparisonView.vue'),
    meta: { title: '对比分析' }
  },
  {
    path: '/bigscreen',
    name: 'BigScreen',
    component: () => import('@/views/BigScreenView.vue'),
    meta: { title: '可视化大屏', fullscreen: true }
  }
];
```

---

## 7. 状态管理

### 7.1 Pinia Stores

```javascript
// stores/climate.js
import { defineStore } from 'pinia';

export const useClimateStore = defineStore('climate', {
  state: () => ({
    data: null,
    loading: false,
    error: null,
    timeRange: '100years'
  }),

  getters: {
    temperature: (state) => state.data?.temperature,
    co2: (state) => state.data?.co2,
    seaLevel: (state) => state.data?.seaLevel,
    extreme: (state) => state.data?.extreme
  },

  actions: {
    async fetchData() {
      this.loading = true;
      try {
        this.data = await getClimateData();
      } catch (e) {
        this.error = e.message;
      } finally {
        this.loading = false;
      }
    }
  }
});
```

---

## 8. ECharts 配置

### 8.1 主题配置

```javascript
// utils/echartsTheme.js
export const climateTheme = {
  color: [
    '#00D4AA', '#FF6B6B', '#FFA502', '#3498DB',
    '#9B59B6', '#E74C3C', '#2ECC71', '#F39C12'
  ],
  backgroundColor: 'transparent',
  textStyle: {
    fontFamily: 'DM Sans, sans-serif'
  },
  title: {
    textStyle: {
      color: '#FFFFFF',
      fontFamily: 'Outfit, sans-serif'
    }
  },
  tooltip: {
    backgroundColor: 'rgba(16, 30, 50, 0.9)',
    borderColor: 'rgba(0, 212, 170, 0.3)',
    textStyle: { color: '#FFFFFF' }
  }
};
```

---

## 9. 3D 地球实现

### 9.1 Three.js 场景

```javascript
// components/globe/Globe3D.vue
<script setup>
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const initScene = () => {
  // 场景
  const scene = new THREE.Scene();

  // 相机
  const camera = new THREE.PerspectiveCamera(
    75, window.innerWidth / window.innerHeight, 0.1, 1000
  );
  camera.position.z = 5;

  // 渲染器
  const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true 
  });

  // 地球球体
  const geometry = new THREE.SphereGeometry(2, 64, 64);
  const material = new THREE.MeshPhongMaterial({
    color: 0x0a1628,
    emissive: 0x001020,
    specular: 0x111111,
    shininess: 10
  });
  const earth = new THREE.Mesh(geometry, material);

  // 轨道
  const orbitGeometry = new THREE.RingGeometry(3, 3.1, 64);
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: 0x00D4AA,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide
  });
  
  return { scene, camera, renderer, earth };
};
</script>
```

---

## 10. 性能优化

### 10.1 优化策略

| 优化项 | 方案 |
|--------|------|
| 代码分割 | 路由懒加载 |
| 图片优化 | WebP 格式、懒加载 |
| 图表渲染 | 虚拟滚动、大数据采样 |
| 3D 性能 | LOD、按需渲染 |
| 缓存 | Service Worker |

### 10.2 Vite 配置

```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three': ['three'],
          'echarts': ['echarts']
        }
      }
    }
  }
});
```

---

## 11. 环境配置

### 11.1 环境变量

```bash
# .env
VITE_APP_TITLE=Climate Explorer
VITE_API_BASE_URL=/api

# 生产环境
# VITE_API_BASE_URL=https://api.climate-explorer.com
```

---

## 12. 部署

### 12.1 构建命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 预览
npm run preview
```

### 12.2 部署目标

- **静态部署**: Vercel / Netlify / Cloudflare Pages
- **Node 服务**: PM2 + Nginx

---

## 13. 浏览器支持

| 浏览器 | 最低版本 |
|--------|----------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

---

## 14. 测试策略

### 14.1 测试覆盖

- 单元测试: Vitest
- 组件测试: Vue Test Utils
- E2E 测试: Playwright（可选）

### 14.2 CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v1
```
