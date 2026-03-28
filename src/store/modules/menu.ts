import { defineStore } from 'pinia';
import { Monitor, Tickets, DataAnalysis, Setting } from '@element-plus/icons-vue';

export interface MenuItem {
  title: string;
  path: string;
  icon: any;
  children?: MenuItem[];
}

export const useMenuStore = defineStore('menu', {
  state: () => ({
    menus: [
      { title: '首页看板', path: '/dashboard', icon: Monitor },
      {
        title: '业务管理',
        path: '/business',
        icon: Tickets,
        children: [
          { title: '订单管理', path: '/orders/input', icon: Tickets },
          { title: '订单计划管理', path: '/order-plan', icon: Tickets },
          { title: '生产管理', path: '/production', icon: Tickets },
          { title: '产品型号管理', path: '/product-model', icon: Tickets },
          { title: '车间管理', path: '/workshop', icon: Tickets }
        ]
      },
      {
        title: '质量与报表',
        path: '/quality-center',
        icon: DataAnalysis,
        children: [
          { title: '质量管理', path: '/quality', icon: DataAnalysis },
          { title: '报表中心', path: '/reports', icon: DataAnalysis },
          { title: '公告与通知', path: '/announcement', icon: DataAnalysis }
        ]
      },
      {
        title: '基础与系统',
        path: '/system-center',
        icon: Setting,
        children: [
          { title: '基础资料', path: '/base-data', icon: Setting },
          { title: '系统管理', path: '/system', icon: Setting }
        ]
      }
    ] as MenuItem[]
  })
});
