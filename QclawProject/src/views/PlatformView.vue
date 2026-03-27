<template>
  <div class="platform-page">
    <div class="container">
      <!-- 关键指标卡片 -->
      <div class="indicators-grid fade-in">
        <div v-for="card in indicatorCards" :key="card.label" class="indicator-card">
          <div class="indicator-icon">{{ card.icon }}</div>
          <div class="indicator-value" :class="card.valueClass">{{ card.value }}</div>
          <div class="indicator-label">{{ card.label }}</div>
          <div class="indicator-trend" :class="card.trendClass">{{ card.trend }}</div>
        </div>
      </div>

      <!-- 选择器栏 -->
      <div class="selector-bar fade-in">
        <div v-for="group in selectorGroups" :key="group.key" class="selector-group">
          <div class="selector-label">{{ group.label }}</div>
          <div class="selector-options">
            <div
              v-for="option in group.options"
              :key="option.value"
              class="selector-btn"
              :class="{ active: isSelectorOptionActive(group.key, option.value) }"
              @click="handleSelectorChange(group.key, option.value)"
            >
              {{ option.label }}
            </div>
          </div>
        </div>
      </div>

      <!-- 主内容区 -->
      <div class="main-content">
        <!-- 图表区域 -->
        <div class="chart-card fade-in">
          <div class="chart-header">
            <div class="chart-title">{{ chartTitle }}</div>
            <div class="chart-actions">
              <button class="chart-btn" @click="exportChart">导出</button>
              <button class="chart-btn" @click="fullscreenChart">全屏</button>
            </div>
          </div>
          <div class="chart-body">
            <div ref="chartRef" class="chart"></div>
          </div>
        </div>

        <!-- 侧边栏 -->
        <div class="sidebar">
          <!-- 控制面板 -->
          <div class="control-card fade-in">
            <div class="control-title">图表设置</div>

            <div class="control-group">
              <div class="control-label">图表类型</div>
              <select v-model="chartType" class="control-select" @change="refreshChart">
                <option value="line">折线图</option>
                <option value="area">面积图</option>
                <option value="bar">柱状图</option>
                <option value="scatter">散点图</option>
              </select>
            </div>

            <div class="control-group">
              <div class="control-label">数据来源</div>
              <select v-model="dataSource" class="control-select" @change="refreshChart">
                <option value="nasa">NASA GISS</option>
                <option value="noaa">NOAA</option>
                <option value="era5">ERA5</option>
                <option value="crutem">CRUTEM</option>
              </select>
            </div>

            <div class="control-group">
              <div class="control-label">时间粒度</div>
              <select v-model="timeGranularity" class="control-select" @change="refreshChart">
                <option value="year">年度数据</option>
                <option value="month">月度数据</option>
              </select>
            </div>

            <div class="control-group">
              <div class="control-label">显示选项</div>
              <div class="checkbox-group">
                <label class="checkbox-item">
                  <input type="checkbox" v-model="showGrid" @change="refreshChart" />
                  <span>显示网格</span>
                </label>
                <label class="checkbox-item">
                  <input type="checkbox" v-model="showLegend" @change="refreshChart" />
                  <span>显示图例</span>
                </label>
                <label class="checkbox-item">
                  <input type="checkbox" v-model="smoothLine" @change="refreshChart" />
                  <span>平滑曲线</span>
                </label>
              </div>
            </div>

            <el-button type="primary" class="refresh-btn" @click="refreshChart">
              刷新图表
            </el-button>
          </div>

          <!-- 数据摘要 -->
          <div class="summary-card fade-in">
            <div class="summary-title">数据摘要</div>
            <div class="summary-content">
              <div class="summary-item">
                <span class="summary-label">数据点数</span>
                <span class="summary-value">{{ dataSummary.count }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">时间范围</span>
                <span class="summary-value">{{ dataSummary.range }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">最大值</span>
                <span class="summary-value">{{ dataSummary.max }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">最小值</span>
                <span class="summary-value">{{ dataSummary.min }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">平均值</span>
                <span class="summary-value">{{ dataSummary.avg }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)
let chartInstance = null

// 指标卡片数据
const indicatorCards = ref([
  { icon: '🌡️', value: '+1.18°C', label: '全球温度异常', trend: '较去年 +0.02°C', valueClass: 'danger', trendClass: 'danger' },
  { icon: '☁️', value: '421.5ppm', label: 'CO₂ 浓度', trend: '较去年 +2.1ppm', valueClass: 'warning', trendClass: 'danger' },
  { icon: '🌊', value: '101.2mm', label: '海平面变化', trend: '较去年 +3.4mm', valueClass: 'info', trendClass: 'danger' },
  { icon: '⛈️', value: '847次', label: '极端天气事件', trend: '较去年 +12.5%', valueClass: 'danger', trendClass: 'danger' },
])

// 选择器配置
const selectorGroups = ref([
  {
    key: 'category',
    label: '数据类型',
    options: [
      { value: 'temp', label: '温度' },
      { value: 'co2', label: 'CO₂' },
      { value: 'sea', label: '海平面' },
      { value: 'extreme', label: '极端天气' },
    ]
  },
  {
    key: 'region',
    label: '区域范围',
    options: [
      { value: 'global', label: '全球' },
      { value: 'northern', label: '北半球' },
      { value: 'southern', label: '南半球' },
    ]
  },
])

// 图表状态
const chartType = ref('line')
const dataSource = ref('nasa')
const timeGranularity = ref('year')
const showGrid = ref(true)
const showLegend = ref(true)
const smoothLine = ref(true)
const selectors = ref({
  category: 'temp',
  region: 'global',
})

// 图表标题
const chartTitle = computed(() => {
  const titles = {
    temp: '全球温度异常变化',
    co2: '大气 CO₂ 浓度变化',
    sea: '海平面上升趋势',
    extreme: '极端天气事件统计',
  }
  return titles[selectors.value.category] || '数据可视化'
})

// 数据摘要
const dataSummary = computed(() => {
  return {
    count: '174',
    range: '1880-2024',
    max: '+1.18°C',
    min: '-0.27°C',
    avg: '+0.42°C',
  }
})

// 判断选择器是否激活
const isSelectorOptionActive = (groupKey, value) => {
  return selectors.value[groupKey] === value
}

// 处理选择器变化
const handleSelectorChange = (groupKey, value) => {
  selectors.value[groupKey] = value
  refreshChart()
}

// 刷新图表
const refreshChart = () => {
  if (!chartInstance) return
  
  const option = getChartOption()
  chartInstance.setOption(option, true)
}

// 获取图表配置
const getChartOption = () => {
  const categoryData = getCategoryData()
  
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(16, 30, 50, 0.95)',
      borderColor: 'rgba(0, 212, 170, 0.3)',
      textStyle: { color: '#fff' },
    },
    legend: {
      show: showLegend.value,
      textStyle: { color: 'rgba(255,255,255,0.7)' },
      top: 10,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: showLegend.value ? '15%' : '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: categoryData.years,
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
    },
    yAxis: {
      type: 'value',
      name: categoryData.unit,
      nameTextStyle: { color: 'rgba(255,255,255,0.7)' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: categoryData.name,
        type: chartType.value === 'scatter' ? 'scatter' : (chartType.value === 'bar' ? 'bar' : 'line'),
        smooth: smoothLine.value,
        data: categoryData.values,
        lineStyle: { color: '#00D4AA', width: 3 },
        itemStyle: { color: '#00D4AA' },
        areaStyle: chartType.value === 'area' ? {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 212, 170, 0.4)' },
              { offset: 1, color: 'rgba(0, 212, 170, 0.05)' }
            ]
          }
        } : undefined,
        barWidth: '40%',
      }
    ],
  }
}

// 获取分类数据
const getCategoryData = () => {
  const dataMap = {
    temp: {
      years: ['1880', '1900', '1920', '1940', '1960', '1980', '2000', '2010', '2020', '2024'],
      values: [-0.16, -0.08, -0.27, 0.12, -0.03, 0.26, 0.54, 0.85, 1.02, 1.18],
      unit: '温度异常 (°C)',
      name: '全球温度异常',
    },
    co2: {
      years: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
      values: [400, 404, 406, 408, 411, 414, 417, 419, 421, 422],
      unit: 'CO₂ (ppm)',
      name: 'CO₂ 浓度',
    },
    sea: {
      years: ['1993', '2000', '2005', '2010', '2015', '2020', '2024'],
      values: [0, 15, 28, 42, 58, 75, 91],
      unit: '上升高度 (mm)',
      name: '海平面变化',
    },
    extreme: {
      years: ['2020', '2021', '2022', '2023', '2024'],
      values: [425, 512, 698, 753, 847],
      unit: '事件次数',
      name: '极端天气',
    },
  }
  return dataMap[selectors.value.category] || dataMap.temp
}

// 导出图表
const exportChart = () => {
  if (!chartInstance) return
  const url = chartInstance.getDataURL({ type: 'png', pixelRatio: 2 })
  const link = document.createElement('a')
  link.download = 'chart.png'
  link.href = url
  link.click()
}

// 全屏
const fullscreenChart = () => {
  const elem = chartRef.value
  if (elem.requestFullscreen) {
    elem.requestFullscreen()
  }
}

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  const option = getChartOption()
  chartInstance.setOption(option)
  
  window.addEventListener('resize', () => {
    chartInstance?.resize()
  })
}

onMounted(async () => {
  await nextTick()
  initChart()
})
</script>

<style lang="scss" scoped>
.platform-page {
  min-height: calc(100vh - var(--navbar-height));
  background: var(--gradient-bg);
  padding: var(--space-6) 0;
}

.container {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 var(--space-6);
}

// 指标卡片
.indicators-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-5);
  margin-bottom: var(--space-6);
}

.indicator-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  text-align: center;
  transition: all var(--duration-normal) ease;

  &:hover {
    border-color: var(--border-accent);
    transform: translateY(-4px);
    box-shadow: var(--shadow-glow);
  }
}

.indicator-icon {
  font-size: 2rem;
  margin-bottom: var(--space-3);
}

.indicator-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  margin-bottom: var(--space-2);

  &.danger { color: var(--color-danger); }
  &.warning { color: var(--color-warning); }
  &.info { color: var(--color-info); }
  &.success { color: var(--color-success); }
}

.indicator-label {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--space-2);
}

.indicator-trend {
  font-size: var(--text-xs);

  &.danger { color: var(--color-danger); }
  &.warning { color: var(--color-warning); }
  &.success { color: var(--color-success); }
}

// 选择器栏
.selector-bar {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-5);
  margin-bottom: var(--space-6);
  display: flex;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.selector-group {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.selector-label {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
}

.selector-options {
  display: flex;
  gap: var(--space-2);
}

.selector-btn {
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--duration-fast) ease;

  &:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  &.active {
    background: rgba(0, 212, 170, 0.15);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
}

// 主内容区
.main-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--space-5);
}

// 图表卡片
.chart-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-default);
}

.chart-title {
  font-size: var(--text-lg);
  font-weight: 600;
}

.chart-actions {
  display: flex;
  gap: var(--space-2);
}

.chart-btn {
  padding: var(--space-2) var(--space-3);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--duration-fast) ease;

  &:hover {
    background: rgba(0, 212, 170, 0.1);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
}

.chart-body {
  padding: var(--space-4);
}

.chart {
  width: 100%;
  height: 500px;
}

// 侧边栏
.sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

// 控制面板
.control-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.control-title {
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--border-default);
}

.control-group {
  margin-bottom: var(--space-4);
}

.control-label {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--space-2);
}

.control-select {
  width: 100%;
  padding: var(--space-2) var(--space-3);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  color: #fff;
  font-size: var(--text-sm);

  &:focus {
    outline: none;
    border-color: var(--color-accent);
  }
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;

  input {
    accent-color: var(--color-accent);
  }
}

.refresh-btn {
  width: 100%;
  margin-top: var(--space-4);
}

// 数据摘要
.summary-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.summary-title {
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--border-default);
}

.summary-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.summary-item {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
}

.summary-label {
  color: rgba(255, 255, 255, 0.6);
}

.summary-value {
  color: var(--color-accent);
  font-weight: 600;
}

// 动画
.fade-in {
  animation: fadeIn 0.5s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

// 响应式
@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    flex-direction: row;
    flex-wrap: wrap;
    
    > * {
      flex: 1;
      min-width: 280px;
    }
  }
}

@media (max-width: 768px) {
  .indicators-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .selector-bar {
    flex-direction: column;
    gap: var(--space-4);
  }
  
  .chart {
    height: 350px;
  }
}
</style>
