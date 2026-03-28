import type { RouteRecordRaw } from 'vue-router';

const Layout = () => import('@/layout/index.vue');

const businessRoutes: RouteRecordRaw = {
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
};

export default businessRoutes;
