import type { RouteRecordRaw } from 'vue-router';

const Layout = () => import('@/layout/index.vue');

const systemRoutes: RouteRecordRaw = {
  path: '/system-center',
  component: Layout,
  redirect: '/base-data',
  meta: { title: '基础与系统', icon: 'Setting' },
  children: [
    { path: '/base-data', name: 'BaseData', component: () => import('@/views/base-data/index.vue'), meta: { title: '基础资料', group: 'ProSysMainDataMg' } },
    { path: '/system', name: 'System', component: () => import('@/views/system/index.vue'), meta: { title: '系统管理', group: 'ProSysMg' } }
  ]
};

export default systemRoutes;
