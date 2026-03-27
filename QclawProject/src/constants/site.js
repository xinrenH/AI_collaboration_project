export const APP_NAME = 'Climate Explorer - 全球气候变化探索平台'

export const NAV_ITEMS = [
  {
    key: 'dashboard',
    label: '数据大屏',
    path: '/',
    emphasis: true,
  },
  {
    key: 'platform',
    label: '数据探索',
    path: '/platform',
  },
  {
    key: 'trend',
    label: '趋势分析',
    path: '/trend',
  },
  {
    key: 'region',
    label: '区域对比',
    path: '/region',
  },
  {
    key: 'predict',
    label: '预测模型',
    path: '/predict',
  },
  {
    key: 'bigscreen',
    label: '全屏大屏',
    path: '/bigscreen',
  },
]

export const ROUTE_TITLES = {
  dashboard: '数据大屏',
  platform: '数据探索',
  trend: '趋势分析',
  region: '区域对比',
  predict: '预测模型',
  bigscreen: '全屏大屏',
}

export function getDocumentTitle(title) {
  if (!title) {
    return APP_NAME
  }
  return `${title} - ${APP_NAME}`
}
