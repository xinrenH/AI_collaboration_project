<template>
  <div class="dashboard-page">
    <div class="dashboard-container">
      <!-- 侧边栏 -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <span class="logo-icon">🌍</span>
          <span class="logo-text">Climate</span>
        </div>
        <div class="sidebar-menu">
          <router-link v-for="item in navItems" :key="item.key" :to="item.path" class="menu-item" :class="{ active: isActive(item.path) }">
            <span class="menu-icon">{{ item.icon }}</span>
            <span class="menu-label">{{ item.label }}</span>
          </router-link>
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="main-content">
        <!-- 顶部指标卡 -->
        <div class="metrics-row">
          <div class="metric-card" v-for="metric in metrics" :key="metric.id">
            <div class="metric-icon" :style="{ background: metric.color }">{{ metric.icon }}</div>
            <div class="metric-info">
              <div class="metric-value">{{ metric.value }}</div>
              <div class="metric-label">{{ metric.label }}</div>
              <div class="metric-change" :class="metric.trend > 0 ? 'up' : 'down'">{{ metric.trend > 0 ? '↑' : '↓' }} {{ Math.abs(metric.trend) }}% 较上月</div>
            </div>
          </div>
        </div>

        <!-- 图表区域 -->
        <div class="charts-grid">
          <div class="chart-card large">
            <div class="chart-header">
              <h3>全球温度异常趋势</h3>
              <el-radio-group v-model="tempTimeRange" size="small">
                <el-radio-button label="1year">1年</el-radio-button>
                <el-radio-button label="10years">10年</el-radio-button>
                <el-radio-button label="100years">100年</el-radio-button>
              </el-radio-group>
            </div>
            <v-chart class="chart" :option="tempChartOption" autoresize />
          </div>

          <div class="chart-card">
            <div class="chart-header"><h3>CO₂ 浓度变化</h3></div>
            <v-chart class="chart" :option="co2ChartOption" autoresize />
          </div>

          <div class="chart-card">
            <div class="chart-header"><h3>极端天气事件</h3></div>
            <v-chart class="chart" :option="extremeWeatherOption" autoresize />
          </div>

          <div class="chart-card">
            <div class="chart-header"><h3>各大洲温度异常</h3></div>
            <v-chart class="chart" :option="regionTempOption" autoresize />
          </div>

          <div class="chart-card">
            <div class="chart-header"><h3>海平面上升趋势</h3></div>
            <v-chart class="chart" :option="seaLevelOption" autoresize />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const tempTimeRange = ref('100years')

const navItems = [
  { key: 'dashboard', label: '数据大屏', path: '/', icon: '📊' },
  { key: 'platform', label: '数据探索', path: '/platform', icon: '🔍' },
  { key: 'trend', label: '趋势分析', path: '/trend', icon: '📈' },
  { key: 'region', label: '区域对比', path: '/region', icon: '🌍' },
  { key: 'predict', label: '预测模型', path: '/predict', icon: '🔮' },
  { key: 'bigscreen', label: '全屏大屏', path: '/bigscreen', icon: '🖥️' },
]

const isActive = (path) => route.path === path

const metrics = ref([
  { id: 1, icon: '🌡️', label: '全球平均温度', value: '+1.18°C', trend: 2.3, color: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)' },
  { id: 2, icon: '☁️', label: 'CO₂ 浓度', value: '421.5 ppm', trend: 0.8, color: 'linear-gradient(135deg, #ffa502 0%, #ffc048 100%)' },
  { id: 3, icon: '⛈️', label: '极端天气事件', value: '156', trend: 15.2, color: 'linear-gradient(135deg, #3498db 0%, #5dade2 100%)' },
  { id: 4, icon: '🌊', label: '海平面上升', value: '3.7 mm/年', trend: 1.2, color: 'linear-gradient(135deg, #00d4aa 0%, #00b894 100%)' }
])

const tempChartOption = ref({
  backgroundColor: 'transparent',
  grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
  xAxis: { type: 'category', data: ['1920', '1940', '1960', '1980', '1990', '2000', '2010', '2020', '2024'], axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' } },
  yAxis: { type: 'value', name: '温度异常 (°C)', nameTextStyle: { color: 'rgba(255,255,255,0.7)' }, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{ name: '温度异常', type: 'line', smooth: true, data: [-0.27, 0.12, -0.03, 0.26, 0.45, 0.54, 0.72, 1.02, 1.18], lineStyle: { color: '#ff6b6b', width: 3 }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(255, 107, 107, 0.4)' }, { offset: 1, color: 'rgba(255, 107, 107, 0.05)' }] } }, itemStyle: { color: '#ff6b6b' } }],
  tooltip: { trigger: 'axis', backgroundColor: 'rgba(16, 30, 50, 0.9)', borderColor: 'rgba(255, 107, 107, 0.3)', textStyle: { color: '#fff' } }
})

const co2ChartOption = ref({
  backgroundColor: 'transparent',
  grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['2019', '2020', '2021', '2022', '2023', '2024'], axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' } },
  yAxis: { type: 'value', min: 400, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{ type: 'bar', data: [411, 414, 417, 419, 421, 422], itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#ffa502' }, { offset: 1, color: '#ff6348' }] }, borderRadius: [4, 4, 0, 0] }],
  tooltip: { trigger: 'axis', backgroundColor: 'rgba(16, 30, 50, 0.9)', borderColor: 'rgba(255, 165, 2, 0.3)', textStyle: { color: '#fff' } }
})

const extremeWeatherOption = ref({
  backgroundColor: 'transparent',
  series: [{ type: 'pie', radius: ['40%', '70%'], center: ['50%', '50%'], data: [{ value: 45, name: '洪水', itemStyle: { color: '#3498db' } }, { value: 32, name: '干旱', itemStyle: { color: '#f39c12' } }, { value: 28, name: '飓风', itemStyle: { color: '#e74c3c' } }, { value: 24, name: '热浪', itemStyle: { color: '#e67e22' } }, { value: 18, name: '暴雪', itemStyle: { color: '#ecf0f1' } }, { value: 9, name: '其他', itemStyle: { color: '#95a5a6' } }], label: { color: 'rgba(255,255,255,0.8)', formatter: '{b}\n{c}次' } }],
  tooltip: { trigger: 'item', backgroundColor: 'rgba(16, 30, 50, 0.9)', borderColor: 'rgba(255,255,255,0.1)', textStyle: { color: '#fff' } }
})

const regionTempOption = ref({
  backgroundColor: 'transparent',
  grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['北美', '欧洲', '亚洲', '南美', '非洲', '大洋洲'], axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' } },
  yAxis: { type: 'value', axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)', formatter: '+{value}°C' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{ type: 'bar', data: [{ value: 1.35, itemStyle: { color: '#ff6b6b' } }, { value: 1.52, itemStyle: { color: '#ff4757' } }, { value: 1.28, itemStyle: { color: '#ff6348' } }, { value: 1.15, itemStyle: { color: '#ffa502' } }, { value: 1.08, itemStyle: { color: '#ffc048' } }, { value: 1.22, itemStyle: { color: '#ff7f50' } }], barWidth: '50%', itemStyle: { borderRadius: [4, 4, 0, 0] }, label: { show: true, position: 'top', color: '#fff', formatter: '+{c}°C' } }],
  tooltip: { trigger: 'axis', backgroundColor: 'rgba(16, 30, 50, 0.9)', borderColor: 'rgba(255,255,255,0.1)', textStyle: { color: '#fff' } }
})

const seaLevelOption = ref({
  backgroundColor: 'transparent',
  grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
  xAxis: { type: 'category', data: ['1993', '2000', '2005', '2010', '2015', '2020', '2024'], axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' } },
  yAxis: { type: 'value', name: '上升高度 (mm)', nameTextStyle: { color: 'rgba(255,255,255,0.7)' }, axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } }, axisLabel: { color: 'rgba(255,255,255,0.7)' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{ type: 'line', smooth: true, data: [0, 15, 28, 42, 58, 75, 91], lineStyle: { color: '#00d4aa', width: 3 }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(0, 212, 170, 0.4)' }, { offset: 1, color: 'rgba(0, 212, 170, 0.05)' }] } }, itemStyle: { color: '#00d4aa' } }],
  tooltip: { trigger: 'axis', backgroundColor: 'rgba(16, 30, 50, 0.9)', borderColor: 'rgba(0, 212, 170, 0.3)', textStyle: { color: '#fff' } }
})
</script>

<style lang="scss" scoped>
.dashboard-page { min-height: calc(100vh - var(--navbar-height)); background: var(--gradient-bg); }
.dashboard-container { display: flex; min-height: calc(100vh - var(--navbar-height)); }
.sidebar { width: 240px; background: rgba(16, 30, 50, 0.8); border-right: 1px solid var(--border-default); padding: var(--space-5); position: sticky; top: var(--navbar-height); height: calc(100vh - var(--navbar-height)); }
.sidebar-logo { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-4); margin-bottom: var(--space-6); .logo-icon { font-size: var(--text-2xl); } .logo-text { font-size: var(--text-xl); font-weight: 700; color: var(--color-accent); } }
.sidebar-menu { display: flex; flex-direction: column; gap: var(--space-2); }
.menu-item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); color: rgba(255, 255, 255, 0.7); text-decoration: none; transition: all var(--duration-normal) ease; &:hover { background: rgba(0, 212, 170, 0.1); color: var(--color-accent); } &.active { background: rgba(0, 212, 170, 0.15); color: var(--color-accent); border-left: 3px solid var(--color-accent); } .menu-icon { font-size: var(--text-lg); } .menu-label { font-size: var(--text-sm); } }
.main-content { flex: 1; padding: var(--space-6); overflow-y: auto; }
.metrics-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-5); margin-bottom: var(--space-6); }
.metric-card { background: var(--bg-card); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: var(--space-5); display: flex; align-items: center; gap: var(--space-4); transition: all var(--duration-normal) ease; &:hover { border-color: var(--border-accent); transform: translateY(-2px); } }
.metric-icon { width: 50px; height: 50px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: var(--text-2xl); }
.metric-info { flex: 1; }
.metric-value { font-size: var(--text-2xl); font-weight: 700; color: #fff; margin-bottom: var(--space-1); }
.metric-label { font-size: var(--text-sm); color: rgba(255, 255, 255, 0.7); margin-bottom: var(--space-2); }
.metric-change { font-size: var(--text-xs); font-weight: 500; &.up { color: var(--color-danger); } &.down { color: var(--color-success); } }
.charts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-5); }
.chart-card { background: var(--bg-card); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: var(--space-5); &.large { grid-column: span 2; } }
.chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-5); h3 { font-size: var(--text-lg); font-weight: 600; } }
.chart { width: 100%; height: 280px; }
.chart-card.large .chart { height: 350px; }
@media (max-width: 1400px) { .charts-grid { grid-template-columns: repeat(2, 1fr); } .chart-card.large { grid-column: span 2; } }
@media (max-width: 1024px) { .sidebar { width: 80px; .logo-text, .menu-label { display: none; } .menu-item { justify-content: center; } } .metrics-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 768px) { .sidebar { display: none; } .main-content { padding: var(--space-4); } .metrics-row { grid-template-columns: 1fr; } .charts-grid { grid-template-columns: 1fr; } .chart-card.large { grid-column: span 1; } }
</style>
