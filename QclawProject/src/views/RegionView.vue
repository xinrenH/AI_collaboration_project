<template>
  <div class="region-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header fade-in">
        <h1>区域对比分析</h1>
        <p>对比分析不同国家和地区的气候变化数据</p>
      </div>

      <!-- 国家/地区选择 -->
      <div class="country-selector fade-in">
        <div class="selector-label">选择国家/地区 (可多选)</div>
        <div class="country-list">
          <div 
            v-for="country in countries" 
            :key="country.code"
            class="country-btn"
            :class="{ active: selectedCountries.includes(country.code) }"
            @click="toggleCountry(country.code)"
          >
            {{ country.name }}
          </div>
        </div>
      </div>

      <!-- 对比图表 -->
      <div class="comparison-charts" v-if="selectedCountries.length > 0">
        <div class="chart-card fade-in">
          <div class="chart-header">
            <h3>温度异常对比</h3>
            <div class="chart-actions">
              <button class="action-btn" @click="switchChart('temp')" :class="{ active: chartType === 'temp' }">温度</button>
              <button class="action-btn" @click="switchChart('co2')" :class="{ active: chartType === 'co2' }">CO₂</button>
              <button class="action-btn" @click="switchChart('emission')" :class="{ active: chartType === 'emission' }">排放</button>
            </div>
          </div>
          <div ref="comparisonChartRef" class="chart"></div>
        </div>
      </div>

      <!-- 数据表格 -->
      <div class="data-tables" v-if="selectedCountries.length > 0">
        <div class="table-card fade-in">
          <h3>详细数据对比</h3>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>国家/地区</th>
                  <th>温度异常</th>
                  <th>CO₂浓度</th>
                  <th>碳排放(Gt)</th>
                  <th>海平面变化</th>
                  <th>排名</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in comparisonData" :key="row.code">
                  <td>
                    <span class="country-flag">{{ row.flag }}</span>
                    {{ row.name }}
                  </td>
                  <td :class="row.temp > 1 ? 'danger' : 'warning'">
                    +{{ row.temp }}°C
                  </td>
                  <td>{{ row.co2 }}ppm</td>
                  <td>{{ row.emission }}Gt</td>
                  <td>{{ row.seaChange > 0 ? '+' : ''}}{{ row.seaChange }}mm</td>
                  <td>
                    <span class="rank-badge" :class="'rank-' + row.rank">{{ row.rank }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div class="empty-state fade-in" v-else>
        <div class="empty-icon">🌍</div>
        <h3>选择国家/地区开始对比</h3>
        <p>请从上方选择至少 2 个国家/地区进行数据对比分析</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import * as echarts from 'echarts'

const comparisonChartRef = ref(null)
let chartInstance = null
const selectedCountries = ref(['CN', 'US', 'EU'])
const chartType = ref('temp')

const countries = [
  { code: 'CN', name: '中国', flag: '🇨🇳' },
  { code: 'US', name: '美国', flag: '🇺🇸' },
  { code: 'EU', name: '欧盟', flag: '🇪🇺' },
  { code: 'IN', name: '印度', flag: '🇮🇳' },
  { code: 'RU', name: '俄罗斯', flag: '🇷🇺' },
  { code: 'JP', name: '日本', flag: '🇯🇵' },
  { code: 'BR', name: '巴西', flag: '🇧🇷' },
  { code: 'AU', name: '澳大利亚', flag: '🇦🇺' },
  { code: 'CA', name: '加拿大', flag: '🇨🇦' },
  { code: 'DE', name: '德国', flag: '🇩🇪' },
]

const countryData = {
  CN: { name: '中国', temp: 1.35, co2: 421, emission: 10.6, seaChange: 35, flag: '🇨🇳' },
  US: { name: '美国', temp: 1.28, co2: 418, emission: 4.8, seaChange: 28, flag: '🇺🇸' },
  EU: { name: '欧盟', temp: 1.42, co2: 415, emission: 2.9, seaChange: 22, flag: '🇪🇺' },
  IN: { name: '印度', temp: 0.85, co2: 420, emission: 2.8, seaChange: 18, flag: '🇮🇳' },
  RU: { name: '俄罗斯', temp: 1.65, co2: 412, emission: 1.9, seaChange: 15, flag: '🇷🇺' },
  JP: { name: '日本', temp: 1.22, co2: 416, emission: 1.1, seaChange: 32, flag: '🇯🇵' },
  BR: { name: '巴西', temp: 0.95, co2: 414, emission: 0.5, seaChange: 12, flag: '🇧🇷' },
  AU: { name: '澳大利亚', temp: 1.38, co2: 413, emission: 0.4, seaChange: 25, flag: '🇦🇺' },
  CA: { name: '加拿大', temp: 1.52, co2: 411, emission: 0.6, seaChange: 20, flag: '🇨🇦' },
  DE: { name: '德国', temp: 1.45, co2: 408, emission: 0.7, seaChange: 18, flag: '🇩🇪' },
}

const comparisonData = computed(() => {
  return selectedCountries.value.map(code => {
    const data = countryData[code]
    return { code, ...data }
  }).sort((a, b) => b.temp - a.temp)
    .map((item, index) => ({ ...item, rank: index + 1 }))
})

const toggleCountry = (code) => {
  const idx = selectedCountries.value.indexOf(code)
  if (idx > -1) {
    selectedCountries.value.splice(idx, 1)
  } else if (selectedCountries.value.length < 5) {
    selectedCountries.value.push(code)
  }
}

const switchChart = (type) => {
  chartType.value = type
}

const initChart = () => {
  if (!comparisonChartRef.value) return
  
  chartInstance = echarts.init(comparisonChartRef.value)
  updateChart()
  
  window.addEventListener('resize', () => chartInstance?.resize())
}

const updateChart = () => {
  if (!chartInstance) return
  
  const data = comparisonData.value
  const colors = ['#00D4AA', '#FF6B6B', '#FFA502', '#3498DB', '#9B59B6']
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(16, 30, 50, 0.95)',
      borderColor: 'rgba(0, 212, 170, 0.3)',
      textStyle: { color: '#fff' },
    },
    legend: {
      data: data.map(d => d.name),
      textStyle: { color: 'rgba(255,255,255,0.7)' },
      top: 10,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.name),
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
    },
    yAxis: {
      type: 'value',
      name: chartType.value === 'temp' ? '°C' : chartType.value === 'co2' ? 'ppm' : 'Gt',
      nameTextStyle: { color: 'rgba(255,255,255,0.7)' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: chartType.value === 'temp' ? '温度异常' : chartType.value === 'co2' ? 'CO₂' : '碳排放',
        type: 'bar',
        data: data.map((d, i) => ({
          value: chartType.value === 'temp' ? d.temp : chartType.value === 'co2' ? d.co2 : d.emission,
          itemStyle: { color: colors[i % colors.length] }
        })),
        barWidth: '50%',
      }
    ],
  }
  
  chartInstance.setOption(option, true)
}

watch(selectedCountries, updateChart, { deep: true })
watch(chartType, updateChart)

onMounted(async () => {
  await nextTick()
  initChart()
})
</script>

<style lang="scss" scoped>
.region-page {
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

.country-selector {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  margin-bottom: var(--space-6);
}

.selector-label {
  font-size: var(--text-base);
  font-weight: 600;
  margin-bottom: var(--space-4);
}

.country-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.country-btn {
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--text-sm);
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

.comparison-charts {
  margin-bottom: var(--space-6);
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
  
  &:hover, &.active {
    background: rgba(0, 212, 170, 0.15);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
}

.chart {
  width: 100%;
  height: 400px;
  padding: var(--space-4);
}

.data-tables {
  margin-bottom: var(--space-6);
}

.table-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  
  h3 {
    font-size: var(--text-lg);
    margin-bottom: var(--space-4);
  }
}

.table-wrapper {
  overflow-x: auto;
}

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
    
    &.danger { color: var(--color-danger); }
    &.warning { color: var(--color-warning); }
  }
}

.country-flag {
  margin-right: var(--space-2);
}

.rank-badge {
  display: inline-block;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
  font-weight: 600;
  
  &.rank-1 { background: linear-gradient(135deg, #ffd700, #ffaa00); color: #000; }
  &.rank-2 { background: linear-gradient(135deg, #c0c0c0, #a0a0a0); color: #000; }
  &.rank-3 { background: linear-gradient(135deg, #cd7f32, #b87333); color: #fff; }
}

.empty-state {
  text-align: center;
  padding: var(--space-16);
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  
  .empty-icon {
    font-size: 4rem;
    margin-bottom: var(--space-4);
  }
  
  h3 {
    font-size: var(--text-xl);
    margin-bottom: var(--space-2);
    color: var(--color-accent);
  }
  
  p {
    color: rgba(255, 255, 255, 0.6);
  }
}

.fade-in {
  animation: fadeIn 0.5s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
