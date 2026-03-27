<template>
  <div class="trend-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header fade-in">
        <h1>趋势分析</h1>
        <p>分析全球气候变化的历史趋势和未来预测</p>
      </div>

      <!-- 时间范围选择 -->
      <div class="time-selector fade-in">
        <button 
          v-for="range in timeRanges" 
          :key="range.value"
          class="time-btn"
          :class="{ active: selectedRange === range.value }"
          @click="selectedRange = range.value"
        >
          {{ range.label }}
        </button>
      </div>

      <!-- 趋势图表 -->
      <div class="trend-chart fade-in">
        <div class="chart-card">
          <div class="chart-header">
            <h3>{{ currentChartTitle }}</h3>
            <div class="chart-actions">
              <button class="action-btn" @click="compareData">数据对比</button>
              <button class="action-btn" @click="exportData">导出数据</button>
            </div>
          </div>
          <div ref="trendChartRef" class="chart"></div>
        </div>
      </div>

      <!-- 详细数据面板 -->
      <div class="data-panels">
        <div class="data-panel fade-in">
          <h3>温度趋势详情</h3>
          <div class="data-table">
            <table>
              <thead>
                <tr>
                  <th>年份</th>
                  <th>温度异常</th>
                  <th>变化</th>
                  <th>趋势</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in temperatureData" :key="row.year">
                  <td>{{ row.year }}</td>
                  <td :class="row.value > 0 ? 'positive' : 'negative'">
                    {{ row.value > 0 ? '+' : '' }}{{ row.value }}°C
                  </td>
                  <td>{{ row.change > 0 ? '+' : '' }}{{ row.change }}°C</td>
                  <td>
                    <span class="trend-icon">{{ row.change > 0 ? '📈' : '📉' }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="data-panel fade-in">
          <h3>关键发现</h3>
          <div class="insights">
            <div class="insight-item">
              <span class="insight-icon">🔴</span>
              <div class="insight-content">
                <div class="insight-title">升温加速</div>
                <div class="insight-desc">近40年全球平均温度上升速度明显加快</div>
              </div>
            </div>
            <div class="insight-item">
              <span class="insight-icon">🟡</span>
              <div class="insight-content">
                <div class="insight-title">CO₂ 浓度创新高</div>
                <div class="insight-desc">大气中二氧化碳浓度已达 421.5ppm</div>
              </div>
            </div>
            <div class="insight-item">
              <span class="insight-icon">🔵</span>
              <div class="insight-content">
                <div class="insight-title">海平面上升</div>
                <div class="insight-desc">自1993年以来海平面上升约 91mm</div>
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

const trendChartRef = ref(null)
let chartInstance = null
const selectedRange = ref('100years')

const timeRanges = [
  { value: '50years', label: '50年' },
  { value: '100years', label: '100年' },
  { value: '150years', label: '150年' },
]

const currentChartTitle = computed(() => {
  return '全球温度异常变化趋势 (1880-2024)'
})

const temperatureData = ref([
  { year: 2024, value: 1.18, change: 0.16 },
  { year: 2020, value: 1.02, change: 0.08 },
  { year: 2010, value: 0.72, change: 0.06 },
  { year: 2000, value: 0.54, change: 0.02 },
  { year: 1990, value: 0.45, change: 0.03 },
  { year: 1980, value: 0.26, change: 0.02 },
  { year: 1970, value: 0.03, change: -0.02 },
  { year: 1960, value: -0.03, change: 0.00 },
])

const initChart = () => {
  if (!trendChartRef.value) return
  
  chartInstance = echarts.init(trendChartRef.value)
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(16, 30, 50, 0.95)',
      borderColor: 'rgba(0, 212, 170, 0.3)',
      textStyle: { color: '#fff' },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['1880', '1900', '1920', '1940', '1960', '1980', '2000', '2020', '2024'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
    },
    yAxis: {
      type: 'value',
      name: '温度异常 (°C)',
      nameTextStyle: { color: 'rgba(255,255,255,0.7)' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)', formatter: '{value}°C' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: '温度异常',
        type: 'line',
        smooth: true,
        data: [-0.16, -0.08, -0.27, 0.12, -0.03, 0.26, 0.54, 1.02, 1.18],
        lineStyle: { color: '#00D4AA', width: 3 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 212, 170, 0.4)' },
              { offset: 1, color: 'rgba(0, 212, 170, 0.05)' }
            ]
          }
        },
        itemStyle: { color: '#00D4AA' },
        markLine: {
          data: [{ yAxis: 0, lineStyle: { color: '#fff', type: 'dashed' }, label: { formatter: '工业化前基准' } }]
        }
      }
    ],
  }
  
  chartInstance.setOption(option)
  window.addEventListener('resize', () => chartInstance?.resize())
}

const compareData = () => {
  alert('对比功能开发中...')
}

const exportData = () => {
  alert('导出功能开发中...')
}

onMounted(async () => {
  await nextTick()
  initChart()
})
</script>

<style lang="scss" scoped>
.trend-page {
  min-height: calc(100vh - var(--navbar-height));
  background: var(--gradient-bg);
  padding: var(--space-6) 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--space-6);
}

.page-header {
  text-align: center;
  margin-bottom: var(--space-8);
  
  h1 {
    font-size: var(--text-3xl);
    margin-bottom: var(--space-2);
  }
  
  p {
    color: rgba(255, 255, 255, 0.6);
  }
}

.time-selector {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.time-btn {
  padding: var(--space-3) var(--space-6);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--text-base);
  cursor: pointer;
  transition: all var(--duration-normal) ease;
  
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

.trend-chart {
  margin-bottom: var(--space-8);
}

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
  
  h3 {
    font-size: var(--text-lg);
  }
}

.chart-actions {
  display: flex;
  gap: var(--space-2);
}

.action-btn {
  padding: var(--space-2) var(--space-4);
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

.chart {
  width: 100%;
  height: 450px;
  padding: var(--space-4);
}

.data-panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
}

.data-panel {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  
  h3 {
    font-size: var(--text-lg);
    margin-bottom: var(--space-4);
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--border-default);
  }
}

.data-table {
  overflow-x: auto;
  
  table {
    width: 100%;
    border-collapse: collapse;
    
    th, td {
      padding: var(--space-3) var(--space-4);
      text-align: left;
      border-bottom: 1px solid var(--border-default);
    }
    
    th {
      font-size: var(--text-sm);
      color: rgba(255, 255, 255, 0.6);
      font-weight: 500;
    }
    
    td {
      font-size: var(--text-sm);
      
      &.positive { color: var(--color-danger); }
      &.negative { color: var(--color-success); }
    }
  }
}

.trend-icon {
  font-size: var(--text-lg);
}

.insights {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.insight-item {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
}

.insight-icon {
  font-size: var(--text-xl);
}

.insight-title {
  font-weight: 600;
  margin-bottom: var(--space-1);
}

.insight-desc {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.6);
}

.fade-in {
  animation: fadeIn 0.5s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 1024px) {
  .data-panels {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .time-selector {
    flex-wrap: wrap;
  }
  
  .chart {
    height: 350px;
  }
}
</style>
