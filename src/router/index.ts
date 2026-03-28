import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useUserStore } from '@/store/modules/user';
import coreRoutes from './modules/core';
import businessRoutes from './modules/business';
import qualityRoutes from './modules/quality';
import systemRoutes from './modules/system';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  coreRoutes,
  businessRoutes,
  qualityRoutes,
  systemRoutes
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const userStore = useUserStore();
  if (to.path !== '/login' && !userStore.isLogin) {
    return '/login';
  }
  if (to.path === '/login' && userStore.isLogin) {
    return '/dashboard';
  }
  return true;
});

router.afterEach((to) => {
  document.title = `${String(to.meta.title ?? 'MES Vue Admin')} - MES Vue Admin`;
});

export default router;
