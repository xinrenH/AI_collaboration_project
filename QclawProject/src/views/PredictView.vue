<template>
  <div class="predict-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header fade-in">
        <h1>气候预测模型</h1>
        <p>基于历史数据预测未来气候变化趋势</p>
      </div>

      <!-- 预测控制面板 -->
      <div class="predict-controls fade-in">
        <div class="control-group">
          <label>预测目标</label>
          <select v-model="predictTarget">
            <option value="temp">全球温度</option>
            <option value="co2">CO₂ 浓度</option>
            <option value="sea">海平面</option>
          </select>
        </div>
        <div class="control-group">
          <label>预测年份</label>
          <select v-model="predictYear">
            <option value="2050">2050年</option>
            <option value="2100">2100年</option>
          </select>
        </div>
        <div class="control-group">
          <label>情景模式</label>
          <select v-model="scenario">
            <option value="low">低碳情景 (RCP2.6)</option>
            <option value="medium">中等情景 (RCP4.5)</option>
            <option value="high">高排放情景 (RCP8.5)</option>
          </select>
        </div>
        <button class="predict-btn" @click="runPrediction">运行预测</button>
      </div>

      <!-- 预测结果图表 -->
      <div class="predict-result fade-in">
        <div class="result-card">
          <div class="result-header">
            <h3>预测结果</h3>
            <div class="result-info">
              <span class="scenario-badge" :class="scenario">{{ scenarioText }}</span>
            </div>
          </div>
          <div ref="predictChartRef" class="chart"></div>
        </div>
      </div>

      <!-- 预测数据卡片 -->
      <div class="predict-cards">
        <div class="predict-card fade-in">
          <div class="card-icon">🌡️</div>
          <div class="card-content">
            <div class="card-value">{{ predictionResult.temp }}</div>
            <div class="card-label">预测温度变化</div>
            <div class="card-note">较工业化前</div>
          </div>
        </div>
        <div class="predict-card fade-in">
          <div class="card-icon">☁️</div>
          <div class="card-content">
            <div class="card-value">{{ predictionResult.co2 }}</div>
            <div class="card-label">预测 CO₂</div>
            <div class="card-note">ppm</div>
          </div>
        </div>
        <div class="predict-card fade-in">
          <div class="card-icon">🌊</div>
          <div class="card-content">
            <div class="card-value">{{ predictionResult.sea }}</div>
            <div class="card-label">海平面上升</div>
            <div class="card-note">mm</div>
          </div>
        </div>
        <div class="predict-card fade-in">
          <div class="card-icon">⚠️</div>
          <div class="card-content">
            <div class="card-value danger">{{ predictionResult.risk }}</div>
            <div class="card-label">风险等级</div>
            <div class="card-note">综合评估</div>
          </div>
        </div>
      </div>

      <!-- 模型说明 -->
      <div class="model-info fade-in">
        <div class="info-card">
          <h3>📊 预测模型说明</h3>
          <p>本预测基于以下气候模型和数据源：</p>
          <ul>
            <li><strong>IPCC AR6</strong> - 政府间气候变化专门委员会第六次评估报告</li>
            <li><strong>NASA GISS</strong> - 全球温度数据</li>
            <li><strong>NOAA</strong> - CO₂ 浓度数据</li>
            <li><strong>CSIRO</strong> - 海平面变化数据</li>
          </ul>
        </div>
        <div class="info-card">
          <h3>🎯 情景模式</h3>
          <div class="scenario-list">
            <div class="scenario-item">
              <span class="scenario-name">RCP2.6 (低碳)</span>
              <span class="scenario-desc">积极减排，全球升温控制在2°C以内</span>
            </div>
            <div class="scenario-item">
              <span class="scenario-name">RCP4.5 (中等)</span>
              <span class="scenario-desc">现有政策下，升温约2-3°C</span>
            </div>
            <div class="scenario-item">
              <span class="scenario-name">RCP8.5 (高排放)</span>
              <span class="scenario-desc">不采取行动，升温可能超过4°C</span>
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

const predictChartRef = ref(null)
let chartInstance = null

const predictTarget = ref('temp')
const predictYear = ref('2050')
const scenario = ref('medium')

const scenarioText = computed(() => {
  const map = {
    low: '低碳情景',
    medium: '中等情景', 
    high: '高排放情景'
  }
  return map[scenario.value]
})

const predictionResult = ref({
  temp: '+2.1°C',
  co2: '485ppm',
  sea: '320mm',
  risk: '中高'
})

const scenarioData = {
  low: {
    temp: { 2050: [0.8, 1.0, 1.2, 1.4, 1.6], 2100: [1.0, 1.3, 1.5, 1.8, 2.0] },
    co2: { 2050: [440, 450, 458, 465, 472], 2100: [450, 480, 500, 520, 540] },
    sea: { 2050: [25, 35, 45, 55, 65], 2100: [30, 50, 70, 90, 110] }
  },
  medium: {
    temp: { 2050: [1.2, 1.5, 1.8, 2.1, 2.4], 2100: [2.0, 2.5, 3.0, 3.5, 4.0] },
    co2: { 2050: [450, 470, 490, 510, 530], 2100: [500, 580, 650, 720, 800] },
    sea: { 2050: [35, 50, 65, 80, 95], 2100: [50, 100, 150, 200, 250] }
  },
  high: {
    temp: { 2050: [1.5, 2.0, 2.5, 3.0, 3.5], 2100: [3.0, 4.0, 5.0, 6.0, 7.0] },
    co2: { 2050: [460, 500, 540, 580, 620], 2100: [600, 800, 1000, 1200, 1500] },
    sea: { 2050: [45, 65, 85, 105, 125], 2100: [80, 160, 240, 320, 400] }
  }
}

const runPrediction = () => {
  const target = predictTarget.value
  const year = predictYear.value
  const scen = scenario.value
  
  // 更新预测结果
  if (target === 'temp') {
    predictionResult.value.temp = scen === 'low' ? '+1.8°C' : scen === 'medium' ? '+2.4°C' : '+3.5°C'
    predictionResult.value.co2 = scen === 'low' ? '472ppm' : scen === 'medium' ? '530ppm' : '620ppm'
    predictionResult.value.sea = scen === 'low' ? '65mm' : scen === 'medium' ? '95mm' : '125mm'
    predictionResult.value.risk = scen === 'low' ? '中' : scen === 'medium' ? '中高' : '极高'
  } else if (target === 'co2') {
    predictionResult.value.temp = scen === 'low' ? '+2.0°C' : scen === 'medium' ? '+2.6°C' : '+3.8°C'
    predictionResult.value.co2 = scen === 'low' ? '485ppm' : scen === 'medium' ? '560ppm' : '680ppm'
    predictionResult.value.sea = scen === 'low' ? '70mm' : scen === 'medium' ? '105mm' : '140mm'
    predictionResult.value.risk = scen === 'low' ? '中' : scen === 'medium' ? '高' : '极高'
  } else {
    predictionResult.value.temp = scen === 'low' : '+1.9°C' : '+2.3°C' : '+3.2°C'
    predictionResult.value.co2 = scen === 'low' ? '465ppm' : scen === 'medium' ? '515ppm' : '580ppm'
    predictionResult.value.sea = scen === 'low' : '55mm' : '+85mm' : '+145mm'
    predictionResult.value.risk = scen === 'low' ? '中低' : scen === 'medium' : '中高' : '极高'
  }
  
  updateChart()
}

const initChart = () => {
  if (!predictChartRef.value) return
  
  chartInstance = echarts.init(predictChartRef.value)
  updateChart()
  
  window.addEventListener('resize', () => chartInstance?.resize())
}

const updateChart = () => {
  if (!chartInstance) return
  
  const target = predictTarget.value
  const year = predictYear.value
  const scen = scenario.value
  const data = scenarioData[scen][target][year]
  const years = []
  const currentYear = 2024
  for (let i = 0; i < 5; i++) {
    years.push(currentYear + (i * (parseInt(year) - currentYear) / 4))
  }
  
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
      data: years.map(y => Math.round(y)),
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
    },
    yAxis: {
      type: 'value',
      name: target === 'temp' ? '°C' : target === 'co2' ? 'ppm' : 'mm',
      nameTextStyle: { color: 'rgba(255,255,255,0.7)' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
      axisLabel: { color: 'rgba(255,255,255,0.7)' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    },
    series: [
      {
        name: '历史数据',
        type: 'line',
        data: data.slice(0, 2),
        lineStyle: { color: '#3498DB', width: 2, type: 'dashed' },
        itemStyle: { color: '#3498DB' },
      },
      {
        name: '预测数据',
        type: 'line',
        smooth: true,
        data: [data[1], ...data.slice(2)],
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
        markArea: {
          data: [[{ xAxis: years[1] }, { xAxis: years[4] }]],
          itemStyle: { color: 'rgba(0, 212, 170, 0.1)' }
        }
      }
    ],
  }
  
  chartInstance.setOption(option)
}

onMounted(async () => {
  await nextTick()
  initChart()
})
</script>

<style lang="scss" scoped>
.predict-page {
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

.predict-controls {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  margin-bottom: var(--space-6);
  display: flex;
  gap: var(--space-6);
  align-items: flex-end;
  flex-wrap: wrap;
}

.control-group {
  flex: 1;
  min-width: 150px;
  
  label {
    display: block;
    font-size: var(--text-sm);
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: var(--space-2);
  }
  
  select {
    width: 100%;
    padding: var(--space-3);
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-default);
    border-radius: var(--radius-md);
    color: #fff;
    font-size: var(--text-base);
    
    &:focus {
      outline: none;
      border-color: var(--color-accent);
    }
  }
}

.predict-btn {
  padding: var(--space-3) var(--space-8);
  background: var(--gradient-accent);
  border: none;
  border-radius: var(--radius-md);
  color: #fff;
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--duration-normal) ease;
  
  &:hover {
    box-shadow: var(--shadow-glow);
    transform: translateY(-2px);
  }
}

.predict-result {
  margin-bottom: var(--space-6);
}

.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-default);
  
  h3 {
    font-size: var(--text-lg);
  }
}

.scenario-badge {
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  
  &.low { background: rgba(0, 212, 170, 0.2); color: #00D4AA; }
  &.medium { background: rgba(255, 165, 2, 0.2); color: #FFA502; }
  &.high { background: rgba(255, 107, 107, 0.2); color: #FF6B6B; }
}

.chart {
  width: 100%;
  height: 400px;
  padding: var(--space-4);
}

.predict-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-5);
  margin-bottom: var(--space-6);
}

.predict-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  display: flex;
  gap: var(--space-4);
  align-items: center;
  
  .card-icon {
    font-size: 2rem;
  }
  
  .card-value {
    font-size: var(--text-2xl);
    font-weight: 700;
    color: var(--color-accent);
    
    &.danger { color: var(--color-danger); }
  }
  
  .card-label {
    font-size: var(--text-sm);
    color: rgba(255, 255, 255, 0.7);
  }
  
  .card-note {
    font-size: var(--text-xs);
    color: rgba(255, 255, 255, 0.5);
  }
}

.model-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
}

.info-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  
  h3 {
    font-size: var(--text-lg);
    margin-bottom: var(--space-4);
  }
  
  p {
    font-size: var(--text-sm);
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: var(--space-3);
  }
  
  ul {
    list-style: none;
    padding: 0;
    
    li {
      font-size: var(--text-sm);
      color: rgba(255, 255, 255, 0.6);
      padding: var(--space-2) 0;
      border-bottom: 1px solid var(--border-default);
      
      &:last-child { border: none; }
      
      strong { color: var(--color-accent); }
    }
  }
}

.scenario-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.scenario-item {
  padding: var(--space-3);
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  
  .scenario-name {
    display: block;
    font-weight: 600;
    margin-bottom: var(--space-1);
  }
  
  .scenario-desc {
    font-size: var(--text-sm);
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

@media (max-width: 1024px) {
  .predict-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .model-info {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .predict-controls {
    flex-direction: column;
  }
  
  .control-group {
    width: 100%;
  }
  
  .predict-cards {
    grid-template-columns: 1fr;
  }
}
</style>
