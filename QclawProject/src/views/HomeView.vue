<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <div class="globe-container">
          <div class="globe">
            <div class="globe-inner"></div>
            <div class="orbit orbit-1"></div>
            <div class="orbit orbit-2"></div>
            <div class="orbit orbit-3"></div>
          </div>
        </div>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">
          探索<span class="highlight">气候变化</span>的未来
        </h1>
        <p class="hero-subtitle">
          全球温度、碳排放、极端天气数据的实时可视化平台
        </p>
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-value">+1.18°C</div>
            <div class="stat-label">全球升温</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">421.5<span class="stat-unit">ppm</span></div>
            <div class="stat-label">CO₂ 浓度</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">3.4<span class="stat-unit">mm/年</span></div>
            <div class="stat-label">海平面上升</div>
          </div>
        </div>
        <div class="hero-actions">
          <el-button type="primary" size="large" @click="$router.push('/dashboard')">
            开始探索
            <el-icon class="el-icon--right"><ArrowRight /></el-icon>
          </el-button>
          <el-button size="large" plain @click="$router.push('/bigscreen')">
            <el-icon><Monitor /></el-icon>
            查看大屏
          </el-button>
        </div>
      </div>
    </section>

    <!-- 核心功能 -->
    <section class="features">
      <h2 class="section-title">核心功能</h2>
      <div class="features-grid">
        <div class="feature-card" v-for="feature in features" :key="feature.id">
          <div class="feature-icon" :style="{ background: feature.gradient }">
            <el-icon size="32" color="#fff">
              <component :is="feature.icon" />
            </el-icon>
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-desc">{{ feature.desc }}</p>
          <div class="feature-data">
            <span class="data-value">{{ feature.value }}</span>
            <span class="data-trend" :class="feature.trend > 0 ? 'up' : 'down'">
              {{ feature.trend > 0 ? '↑' : '↓' }} {{ Math.abs(feature.trend) }}%
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据预览 -->
    <section class="data-preview">
      <h2 class="section-title">全球温度趋势</h2>
      <div class="chart-container">
        <v-chart class="chart" :option="tempChartOption" autoresize />
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <p>Climate Explorer © 2024 - 全球气候变化数据可视化平台</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight, Monitor, TrendCharts, Sunny, Pouring, Warning } from '@element-plus/icons-vue'

const features = ref([
  {
    id: 1,
    icon: 'TrendCharts',
    title: '温度监测',
    desc: '追踪全球平均气温变化趋势，分析历史数据',
    value: '+1.18°C',
    trend: 0.18,
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)'
  },
  {
    id: 2,
    icon: 'Sunny',
    title: '碳排放追踪',
    desc: '监控全球CO₂排放量及各国排放数据',
    value: '36.8Gt',
    trend: 1.1,
    gradient: 'linear-gradient(135deg, #ffa502 0%, #ffc048 100%)'
  },
  {
    id: 3,
    icon: 'Pouring',
    title: '极端天气',
    desc: '记录洪水、干旱、飓风等极端天气事件',
    value: '847',
    trend: 12.5,
    gradient: 'linear-gradient(135deg, #3498db 0%, #5dade2 100%)'
  },
  {
    id: 4,
    icon: 'Warning',
    title: '海平面监测',
    desc: '监测全球海平面上升速度及沿海风险',
    value: '3.4mm',
    trend: 0.3,
    gradient: 'linear-gradient(135deg, #00d4aa 0%, #00b894 100%)'
  }
])

const tempChartOption = ref({
  backgroundColor: 'transparent',
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['1880', '1900', '1920', '1940', '1960', '1980', '2000', '2020'],
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
    axisLabel: { color: 'rgba(255,255,255,0.7)' }
  },
  yAxis: {
    type: 'value',
    name: '温度异常 (°C)',
    nameTextStyle: { color: 'rgba(255,255,255,0.7)' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
    axisLabel: { color: 'rgba(255,255,255,0.7)' },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
  },
  series: [
    {
      name: '全球温度异常',
      type: 'line',
      smooth: true,
      data: [-0.16, -0.08, -0.27, 0.12, -0.03, 0.26, 0.54, 1.02],
      lineStyle: {
        color: '#00d4aa',
        width: 3
      },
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
      itemStyle: { color: '#00d4aa' }
    }
  ],
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(16, 30, 50, 0.9)',
    borderColor: 'rgba(0, 212, 170, 0.3)',
    textStyle: { color: '#fff' }
  }
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
}

.hero {
  position: relative;
  min-height: calc(100vh - var(--navbar-height));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-16) var(--container-padding);
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.globe-container {
  position: relative;
  width: 600px;
  height: 600px;
}

.globe {
  position: relative;
  width: 100%;
  height: 100%;
  animation: float 6s ease-in-out infinite;
}

.globe-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 300px;
  height: 300px;
  background: radial-gradient(circle at 30% 30%, rgba(0, 212, 170, 0.3), rgba(0, 100, 150, 0.1));
  border-radius: 50%;
  box-shadow: 0 0 60px rgba(0, 212, 170, 0.3), inset 0 0 60px rgba(0, 212, 170, 0.1);
}

.orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid rgba(0, 212, 170, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.orbit-1 { width: 400px; height: 400px; animation: rotate 20s linear infinite; }
.orbit-2 { width: 500px; height: 500px; animation: rotate 30s linear infinite reverse; }
.orbit-3 { width: 600px; height: 600px; animation: rotate 40s linear infinite; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 800px;
}

.hero-title {
  font-size: var(--text-5xl);
  font-weight: 700;
  margin-bottom: var(--space-5);
  line-height: 1.2;
}

.highlight {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: var(--text-xl);
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--space-10);
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: var(--space-12);
  margin-bottom: var(--space-10);
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: var(--text-4xl);
  font-weight: 700;
  color: var(--color-accent);
}

.stat-unit {
  font-size: var(--text-lg);
  color: rgba(255, 255, 255, 0.7);
}

.stat-label {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.5);
  margin-top: var(--space-2);
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-5);
}

.features {
  padding: var(--space-16) var(--container-padding);
  background: linear-gradient(180deg, transparent 0%, rgba(0, 212, 170, 0.05) 50%, transparent 100%);
}

.section-title {
  text-align: center;
  font-size: var(--text-3xl);
  font-weight: 700;
  margin-bottom: var(--space-12);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
  max-width: 1400px;
  margin: 0 auto;
}

.feature-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  transition: all var(--duration-normal) ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    border-color: var(--border-accent);
    box-shadow: var(--shadow-glow);
  }
}

.feature-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-5);
}

.feature-title {
  font-size: var(--text-xl);
  font-weight: 600;
  margin-bottom: var(--space-3);
}

.feature-desc {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: var(--space-5);
  line-height: 1.6;
}

.feature-data {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.data-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-accent);
}

.data-trend {
  font-size: var(--text-sm);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);

  &.up {
    color: var(--color-danger);
    background: rgba(255, 107, 107, 0.1);
  }

  &.down {
    color: var(--color-success);
    background: rgba(0, 212, 170, 0.1);
  }
}

.data-preview {
  padding: var(--space-16) var(--container-padding);
}

.chart-container {
  max-width: 1200px;
  margin: 0 auto;
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-10);
}

.chart {
  width: 100%;
  height: 400px;
}

.footer {
  padding: var(--space-10);
  text-align: center;
  border-top: 1px solid var(--border-default);
  color: rgba(255, 255, 255, 0.5);
  font-size: var(--text-sm);
}

// 响应式
@media (max-width: 1200px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: var(--space-10) var(--space-4);
  }

  .hero-title {
    font-size: var(--text-3xl);
  }

  .hero-stats {
    flex-direction: column;
    gap: var(--space-6);
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .features,
  .data-preview {
    padding: var(--space-12) var(--space-4);
  }
}
</style>
