import type { RouteRecordRaw } from 'vue-router';

const Layout = () => import('@/layout/index.vue');

const coreRoutes: RouteRecordRaw = {
  path: '/',
  component: Layout,
  redirect: '/dashboard',
  children: [
    {
      path: 'dashboard',
      name: 'Dashboard',
      component: () => import('@/views/dashboard/index.vue'),
      meta: { title: '首页看板', icon: 'Monitor' }
    }
  ]
};

export default coreRoutes;
