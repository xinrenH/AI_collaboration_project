<template>
  <div class="bigscreen-page">
    <!-- 大屏头部 -->
    <header class="bigscreen-header">
      <div class="header-decoration">
        <div class="header-line"></div>
        <div class="header-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
      <h1 class="header-title">
        <span class="title-icon">🌍</span>
        全球气候变化监测大屏
        <span class="title-icon">🌍</span>
      </h1>
      <div class="header-decoration right">
        <div class="header-dots">
          <span></span><span></span><span></span>
        </div>
        <div class="header-line"></div>
      </div>
      <div class="header-time">{{ currentTime }}</div>
      <el-button class="back-btn" @click="$router.push('/')">
        <el-icon><ArrowLeft /></el-icon>
        返回
      </el-button>
    </header>

    <!-- 大屏主体 -->
    <main class="bigscreen-main">
      <!-- 左侧栏 -->
      <aside class="screen-left">
        <!-- 全球温度 -->
        <div class="panel">
          <div class="panel-header">
            <span class="panel-icon">🌡️</span>
            <h3>全球温度监测</h3>
          </div>
          <div class="panel-content">
            <div class="temp-display">
              <div class="temp-value">+1.18</div>
              <div class="temp-unit">°C</div>
            </div>
            <div class="temp-label">较工业化前上升</div>
            <div class="temp-trend">
              <span class="trend-up">↑ 2.3%</span>
              <span class="trend-text">较去年同期</span>
            </div>
          </div>
        </div>

        <!-- CO2 浓度 -->
        <div class="panel">
          <div class="panel-header">
            <span class="panel-icon">☁️</span>
            <h3>CO₂ 浓度</h3>
          </div>
          <div class="panel-content">
            <div class="co2-display">
              <div class="co2-value">421.5</div>
              <div class="co2-unit">ppm</div>
            </div>
            <div class="co2-bar">
              <div class="co2-progress" style="width: 85%"></div>
            </div>
            <div class="co2-label">历史最高值</div>
          </div>
        </div>

        <!-- 海平面上升 -->
        <div class="panel">
          <div class="panel-header">
            <span class="panel-icon">🌊</span>
            <h3>海平面上升</h3>
          </div>
          <div class="panel-content">
            <div class="sea-display">
              <div class="sea-value">91</div>
              <div class="sea-unit">mm</div>
            </div>
            <div class="sea-label">自1993年以来</div>
            <div class="sea-rate">
              <span class="rate-value">3.7 mm/年</span>
            </div>
          </div>
        </div>
      </aside>

      <!-- 中间主视觉 -->
      <section class="screen-center">
        <!-- 3D 地球效果 -->
        <div class="globe-container">
          <div class="globe-3d">
            <div class="globe-sphere"></div>
            <div class="globe-ring ring-1"></div>
            <div class="globe-ring ring-2"></div>
            <div class="globe-ring ring-3"></div>
          </div>
          <div class="globe-data">
            <div class="data-item">
              <div class="data-value">195</div>
              <div class="data-label">国家/地区</div>
            </div>
            <div class="data-item">
              <div class="data-value">36.8</div>
              <div class="data-label">碳排放(Gt)</div>
            </div>
            <div class="data-item">
              <div class="data-value">847</div>
              <div class="data-label">监测站点</div>
            </div>
          </div>
        </div>

        <!-- 底部统计 -->
        <div class="bottom-stats">
          <div class="stat-box">
            <span class="stat-icon">🔥</span>
            <div>
              <div class="stat-value">47.4°C</div>
              <div class="stat-label">最高温度</div>
            </div>
          </div>
          <div class="stat-box">
            <span class="stat-icon">❄️</span>
            <div>
              <div class="stat-value">-62.8°C</div>
              <div class="stat-label">最低温度</div>
            </div>
          </div>
          <div class="stat-box">
            <span class="stat-icon">💨</span>
            <div>
              <div class="stat-value">407 km/h</div>
              <div class="stat-label">最大风速</div>
            </div>
          </div>
          <div class="stat-box">
            <span class="stat-icon">🌧️</span>
            <div>
              <div class="stat-value">1,825mm</div>
              <div class="stat-label">最大降雨</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 右侧栏 -->
      <aside class="screen-right">
        <!-- 极端天气 -->
        <div class="panel">
          <div class="panel-header">
            <span class="panel-icon">⛈️</span>
            <h3>极端天气事件</h3>
          </div>
          <div class="panel-content">
            <div class="weather-total">
              <span class="total-num">156</span>
              <span class="total-unit">起</span>
            </div>
            <div class="weather-list">
              <div class="weather-item" v-for="item in weatherList" :key="item.name">
                <span class="weather-icon">{{ item.icon }}</span>
                <span class="weather-name">{{ item.name }}</span>
                <div class="weather-bar">
                  <div class="weather-progress" :style="{ width: item.percent + '%', background: item.color }"></div>
                </div>
                <span class="weather-count">{{ item.count }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 区域温度排行 -->
        <div class="panel">
          <div class="panel-header">
            <span class="panel-icon">🗺️</span>
            <h3>区域温度异常排行</h3>
          </div>
          <div class="panel-content">
            <div class="region-list">
              <div class="region-item" v-for="(region, index) in regionList" :key="region.name">
                <span class="region-rank" :class="'rank-' + (index + 1)">{{ index + 1 }}</span>
                <span class="region-name">{{ region.name }}</span>
                <div class="region-bar">
                  <div class="region-progress" :style="{ width: region.percent + '%' }"></div>
                </div>
                <span class="region-value">+{{ region.value }}°C</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 实时预警 -->
        <div class="panel alert-panel">
          <div class="panel-header">
            <span class="panel-icon">⚠️</span>
            <h3>实时预警</h3>
          </div>
          <div class="panel-content">
            <div class="alert-list">
              <div class="alert-item" v-for="alert in alertList" :key="alert.id" :class="'alert-' + alert.level">
                <div class="alert-time">{{ alert.time }}</div>
                <div class="alert-content">
                  <span class="alert-badge">{{ alert.levelText }}</span>
                  <span class="alert-text">{{ alert.text }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowLeft } from '@element-plus/icons-vue'

const currentTime = ref('')
let timer = null

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})

const weatherList = ref([
  { name: '洪水', icon: '🌊', count: 45, percent: 90, color: '#3498db' },
  { name: '干旱', icon: '🏜️', count: 32, percent: 65, color: '#f39c12' },
  { name: '飓风', icon: '🌀', count: 28, percent: 55, color: '#e74c3c' },
  { name: '热浪', icon: '🔥', count: 24, percent: 48, color: '#e67e22' },
  { name: '暴雪', icon: '❄️', count: 18, percent: 35, color: '#ecf0f1' }
])

const regionList = ref([
  { name: '欧洲', value: 1.52, percent: 100 },
  { name: '北美', value: 1.35, percent: 89 },
  { name: '大洋洲', value: 1.28, percent: 84 },
  { name: '亚洲', value: 1.22, percent: 80 },
  { name: '南美', value: 1.15, percent: 76 },
  { name: '非洲', value: 1.08, percent: 71 }
])

const alertList = ref([
  { id: 1, time: '10:23', level: 'high', levelText: '高危', text: '北极圈温度异常升高' },
  { id: 2, time: '09:45', level: 'medium', levelText: '中危', text: '太平洋厄尔尼诺现象增强' },
  { id: 3, time: '08:12', level: 'low', levelText: '低危', text: '南极冰架融化加速' },
  { id: 4, time: '07:30', level: 'medium', levelText: '中危', text: '亚马逊雨林火灾频发' }
])
</script>

<style lang="scss" scoped>
.bigscreen-page {
  min-height: 100vh;
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(0, 100, 150, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(0, 212, 170, 0.1) 0%, transparent 50%),
    linear-gradient(135deg, #050a10 0%, #0a1628 50%, #0d1f30 100%);
  overflow: hidden;
}

.bigscreen-header {
  position: relative;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, rgba(0, 212, 170, 0.1) 0%, transparent 100%);
  border-bottom: 1px solid rgba(0, 212, 170, 0.2);
}

.header-decoration {
  display: flex;
  align-items: center;
  gap: var(--space-3);

  &.right {
    position: absolute;
    right: 0;
    transform: none;
  }
}

.header-line {
  width: 200px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00d4aa, transparent);
}

.header-dots {
  display: flex;
  gap: var(--space-2);

  span {
    width: 6px;
    height: 6px;
    background: #00d4aa;
    border-radius: 50%;
    animation: pulse 1.5s ease-in-out infinite;

    &:nth-child(2) { animation-delay: 0.5s; }
    &:nth-child(3) { animation-delay: 1s; }
  }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}

.header-title {
  font-size: var(--text-2xl);
  font-weight: 700;
  margin: 0 var(--space-10);
  background: linear-gradient(90deg, #00d4aa, #00b894, #00d4aa);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 3s linear infinite;
}

@keyframes shimmer {
  to { background-position: 200% center; }
}

.title-icon {
  font-size: var(--text-xl);
  margin: 0 var(--space-3);
}

.header-time {
  position: absolute;
  right: 120px;
  font-size: var(--text-base);
  color: #00d4aa;
  font-family: var(--font-mono);
  letter-spacing: 2px;
}

.back-btn {
  position: absolute;
  right: var(--space-6);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 20px;
  color: #00d4aa;
  cursor: pointer;
  transition: all var(--duration-normal) ease;

  &:hover {
    background: rgba(0, 212, 170, 0.2);
    box-shadow: 0 0 15px rgba(0, 212, 170, 0.3);
  }
}

.bigscreen-main {
  display: grid;
  grid-template-columns: 320px 1fr 320px;
  gap: var(--space-5);
  padding: var(--space-5);
  height: calc(100vh - 80px);
}

.panel {
  background: linear-gradient(135deg, rgba(16, 30, 50, 0.8) 0%, rgba(10, 22, 40, 0.9) 100%);
  border: 1px solid rgba(0, 212, 170, 0.2);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-5);
}

.panel-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  background: linear-gradient(90deg, rgba(0, 212, 170, 0.1), transparent);
  border-bottom: 1px solid rgba(0, 212, 170, 0.1);
}

.panel-icon {
  font-size: var(--text-xl);
}

.panel-header h3 {
  font-size: var(--text-base);
  font-weight: 600;
  color: #00d4aa;
}

.panel-content {
  padding: var(--space-5);
}

// 左侧面板样式
.temp-display, .co2-display, .sea-display {
  text-align: center;
}

.temp-value {
  font-size: 56px;
  font-weight: 700;
  color: #ff6b6b;
  display: inline;
}

.temp-unit {
  font-size: var(--text-2xl);
  color: #ff6b6b;
}

.temp-label, .sea-label, .co2-label {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.6);
  margin-top: var(--space-2);
}

.temp-trend, .sea-rate {
  margin-top: var(--space-3);
  color: #ff6b6b;
  font-weight: 600;
}

.trend-text {
  font-size: var(--text-xs);
  color: rgba(255, 255, 255, 0.5);
  margin-left: var(--space-2);
}

.co2-value {
  font-size: 48px;
  font-weight: 700;
  color: #ffa502;
}

.co2-unit {
  font-size: var(--text-xl);
  color: #ffa502;
}

.co2-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  margin: var(--space-4) 0 var(--space-2);
  overflow: hidden;
}

.co2-progress {
  height: 100%;
  background: linear-gradient(90deg, #ffa502, #ff6348);
  border-radius: 4px;
}

.sea-value {
  font-size: 48px;
  font-weight: 700;
  color: #00d4aa;
}

.sea-unit {
  font-size: var(--text-xl);
  color: #00d4aa;
}

// 中间
.screen-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.globe-container {
  position: relative;
  width: 100%;
  height: 65%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.globe-3d {
  position: relative;
  width: 400px;
  height: 400px;
}

.globe-sphere {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 280px;
  height: 280px;
  background: 
    radial-gradient(circle at 30% 30%, rgba(0, 150, 200, 0.4), transparent 50%),
    radial-gradient(circle at 70% 70%, rgba(0, 212, 170, 0.3), transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(0, 100, 150, 0.2), transparent 70%);
  border-radius: 50%;
  box-shadow: 0 0 100px rgba(0, 212, 170, 0.3), inset 0 0 60px rgba(0, 212, 170, 0.1);
  animation: float 6s ease-in-out infinite;
}

.globe-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.ring-1 { width: 350px; height: 350px; animation: rotate 20s linear infinite; }
.ring-2 { width: 450px; height: 450px; border-color: rgba(0, 212, 170, 0.2); animation: rotate 30s linear infinite reverse; }
.ring-3 { width: 550px; height: 550px; border-color: rgba(0, 212, 170, 0.1); animation: rotate 40s linear infinite; }

@keyframes float {
  0%, 100% { transform: translate(-50%, -50%) translateY(0); }
  50% { transform: translate(-50%, -50%) translateY(-15px); }
}

@keyframes rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.globe-data {
  display: flex;
  gap: var(--space-10);
  margin-top: var(--space-8);
}

.data-item {
  text-align: center;
}

.data-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: #00d4aa;
}

.data-label {
  font-size: var(--text-xs);
  color: rgba(255, 255, 255, 0.6);
  margin-top: var(--space-1);
}

.bottom-stats {
  display: flex;
  justify-content: center;
  gap: var(--space-10);
  padding: var(--space-5);
  background: rgba(16, 30, 50, 0.6);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(0, 212, 170, 0.2);
  margin-top: var(--space-5);
}

.stat-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.stat-icon {
  font-size: var(--text-2xl);
}

.stat-value {
  font-size: var(--text-xl);
  font-weight: 700;
  color: #00d4aa;
}

.stat-label {
  font-size: var(--text-xs);
  color: rgba(255, 255, 255, 0.6);
}

// 右侧面板
.weather-total {
  text-align: center;
  margin-bottom: var(--space-5);
}

.total-num {
  font-size: 48px;
  font-weight: 700;
  color: #e74c3c;
}

.total-unit {
  font-size: var(--text-xl);
  color: rgba(255, 255, 255, 0.6);
}

.weather-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.weather-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.weather-icon {
  font-size: var(--text-lg);
}

.weather-name {
  width: 40px;
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.8);
}

.weather-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.weather-progress {
  height: 100%;
  border-radius: 3px;
}

.weather-count {
  width: 25px;
  text-align: right;
  font-size: var(--text-sm);
  font-weight: 600;
  color: #fff;
}

.region-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.region-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.region-rank {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-size: var(--text-xs);
  font-weight: 700;

  &.rank-1 { background: linear-gradient(135deg, #ffd700, #ffaa00); color: #000; }
  &.rank-2 { background: linear-gradient(135deg, #c0c0c0, #a0a0a0); color: #000; }
  &.rank-3 { background: linear-gradient(135deg, #cd7f32, #b87333); color: #fff; }
  &:not(.rank-1):not(.rank-2):not(.rank-3) { background: rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.6); }
}

.region-name {
  width: 50px;
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.8);
}

.region-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.region-progress {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #ff8e8e);
  border-radius: 3px;
}

.region-value {
  width: 50px;
  text-align: right;
  font-size: var(--text-sm);
  font-weight: 600;
  color: #ff6b6b;
}

.alert-panel {
  border-color: rgba(231, 76, 60, 0.3);
}

.alert-panel .panel-header {
  background: linear-gradient(90deg, rgba(231, 76, 60, 0.2), transparent);
}

.alert-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.alert-item {
  padding: var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);

  &.alert-high { background: rgba(231, 76, 60, 0.2); border-left: 3px solid #e74c3c; }
  &.alert-medium { background: rgba(243, 156, 18, 0.2); border-left: 3px solid #f39c12; }
  &.alert-low { background: rgba(52, 152, 219, 0.2); border-left: 3px solid #3498db; }
}

.alert-time {
  font-size: var(--text-xs);
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: var(--space-1);
}

.alert-badge {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: var(--text-xs);
  margin-right: var(--space-2);
}

.alert-high .alert-badge { background: #e74c3c; }
.alert-medium .alert-badge { background: #f39c12; }
.alert-low .alert-badge { background: #3498db; }

@media (max-width: 1200px) {
  .bigscreen-main {
    grid-template-columns: 1fr;
    overflow-y: auto;
  }
  .screen-center {
    order: -1;
    min-height: 500px;
  }
}
</style>
