import { createRouter, createWebHistory } from 'vue-router'
import { ROUTE_TITLES, getDocumentTitle } from '@/constants/site'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { title: ROUTE_TITLES.dashboard },
    },
    {
      path: '/platform',
      name: 'platform',
      component: () => import('@/views/PlatformView.vue'),
      meta: { title: ROUTE_TITLES.platform },
    },
    {
      path: '/trend',
      name: 'trend',
      component: () => import('@/views/TrendView.vue'),
      meta: { title: ROUTE_TITLES.trend },
    },
    {
      path: '/region',
      name: 'region',
      component: () => import('@/views/RegionView.vue'),
      meta: { title: ROUTE_TITLES.region },
    },
    {
      path: '/predict',
      name: 'predict',
      component: () => import('@/views/PredictView.vue'),
      meta: { title: ROUTE_TITLES.predict },
    },
    {
      path: '/bigscreen',
      name: 'bigscreen',
      component: () => import('@/views/BigScreenView.vue'),
      meta: { title: ROUTE_TITLES.bigscreen, fullscreen: true },
    },
  ],
})

router.afterEach((to) => {
  document.title = getDocumentTitle(to.meta?.title)
})

export default router
