import type { RouteRecordRaw } from 'vue-router';

const Layout = () => import('@/layout/index.vue');

export const appRoutes: RouteRecordRaw[] = [
  {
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
  },
  {
    path: '/business',
    component: Layout,
    redirect: '/orders/input',
    meta: { title: '业务管理', icon: 'Tickets' },
    children: [
      { path: '/orders/input', name: 'OrderInput', component: () => import('@/views/orders/index.vue'), meta: { title: '订单管理', group: 'ProOrderMg' } },
      { path: '/order-plan', name: 'OrderPlan', component: () => import('@/views/order-plan/index.vue'), meta: { title: '订单计划管理', group: 'ProOrderPlanMg' } },
      { path: '/production', name: 'Production', component: () => import('@/views/production/index.vue'), meta: { title: '生产管理', group: 'ProProduceMg' } },
      { path: '/product-model', name: 'ProductModel', component: () => import('@/views/product-model/index.vue'), meta: { title: '产品型号管理', group: 'ProProductModelMg' } },
      { path: '/workshop', name: 'Workshop', component: () => import('@/views/workshop/index.vue'), meta: { title: '车间管理', group: 'ProWorkshopMg' } }
    ]
  },
  {
    path: '/quality-center',
    component: Layout,
    redirect: '/quality',
    meta: { title: '质量与报表', icon: 'DataAnalysis' },
    children: [
      { path: '/quality', name: 'Quality', component: () => import('@/views/quality/index.vue'), meta: { title: '质量管理', group: 'ProQualityMg' } },
      { path: '/reports', name: 'Reports', component: () => import('@/views/reports/index.vue'), meta: { title: '报表中心', group: 'ProReportMg' } },
      { path: '/announcement', name: 'Announcement', component: () => import('@/views/announcement/index.vue'), meta: { title: '公告与通知', group: 'ProAnnouncement/ProNotice' } }
    ]
  },
  {
    path: '/system-center',
    component: Layout,
    redirect: '/base-data',
    meta: { title: '基础与系统', icon: 'Setting' },
    children: [
      { path: '/base-data', name: 'BaseData', component: () => import('@/views/base-data/index.vue'), meta: { title: '基础资料', group: 'ProSysMainDataMg' } },
      { path: '/system', name: 'System', component: () => import('@/views/system/index.vue'), meta: { title: '系统管理', group: 'ProSysMg' } }
    ]
  }
];
