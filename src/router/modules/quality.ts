import type { RouteRecordRaw } from 'vue-router';

const Layout = () => import('@/layout/index.vue');

const qualityRoutes: RouteRecordRaw = {
  path: '/quality-center',
  component: Layout,
  redirect: '/quality',
  meta: { title: '质量与报表', icon: 'DataAnalysis' },
  children: [
    { path: '/quality', name: 'Quality', component: () => import('@/views/quality/index.vue'), meta: { title: '质量管理', group: 'ProQualityMg' } },
    { path: '/reports', name: 'Reports', component: () => import('@/views/reports/index.vue'), meta: { title: '报表中心', group: 'ProReportMg' } },
    { path: '/announcement', name: 'Announcement', component: () => import('@/views/announcement/index.vue'), meta: { title: '公告与通知', group: 'ProAnnouncement/ProNotice' } }
  ]
};

export default qualityRoutes;
