import type {
  AnnouncementItem,
  BaseDataItem,
  OrderItem,
  OrderPlanItem,
  ProductModelItem,
  ProductionItem,
  QualityItem,
  ReportItem,
  StatCard,
  SystemUserItem,
  WorkshopItem
} from '@/types/mes';

export const getDashboardStats = async (): Promise<StatCard[]> => {
  return [
    { title: '待处理订单', value: 128, trend: '订单录入待跟进 12 单' },
    { title: '在制工单', value: 36, trend: '当前 5 条产线运行中' },
    { title: '质量预警', value: 5, trend: '2 条工艺异常待闭环' },
    { title: '今日报表', value: 12, trend: '日报/质量报表已生成' }
  ];
};

export const getOrders = async (): Promise<OrderItem[]> => [
  { orderNo: 'ORD-202603-001', contractNo: 'SC-001', customerName: '华东客户A', managerName: '王工', shippingDate: '2026-04-02', status: '新录入', quantity: 1200 },
  { orderNo: 'ORD-202603-002', contractNo: 'SC-002', customerName: '海外客户B', managerName: '李工', shippingDate: '2026-04-08', status: '已审核', quantity: 600 },
  { orderNo: 'ORD-202603-003', contractNo: 'SC-003', customerName: '南方客户C', managerName: '陈工', shippingDate: '2026-04-10', status: '已下达', quantity: 800 }
];

export const getOrderPlans = async (): Promise<OrderPlanItem[]> => [
  { planNo: 'PLAN-202603-001', orderNo: 'ORD-202603-001', customerName: '华东客户A', planDate: '2026-03-29', status: '待分解', quantity: 1200 },
  { planNo: 'PLAN-202603-002', orderNo: 'ORD-202603-002', customerName: '海外客户B', planDate: '2026-03-30', status: '已分解', quantity: 600 }
];

export const getProductions = async (): Promise<ProductionItem[]> => [
  { produceOrderName: 'MO-202603-001', orderNo: 'ORD-202603-001', productModel: 'DTZY-3P', productType: '三相表', technicsFlow: '三相总装流程', status: '生产中', quantity: 1200 },
  { produceOrderName: 'MO-202603-002', orderNo: 'ORD-202603-002', productModel: 'DDSY-1P', productType: '单相表', technicsFlow: '单相校表流程', status: '已下达', quantity: 600 },
  { produceOrderName: 'MO-202603-003', orderNo: 'ORD-202603-003', productModel: 'DTSD-3P', productType: '三相表', technicsFlow: '封印检验流程', status: '已审核', quantity: 800 }
];

export const getProductModels = async (): Promise<ProductModelItem[]> => [
  { modelCode: 'PM-001', modelName: 'DTZY-3P', meterType: '三相表', voltageSpec: '3x220/380V', currentSpec: '10(60)A', accuracy: '1级', technicsFlow: '三相总装流程' },
  { modelCode: 'PM-002', modelName: 'DDSY-1P', meterType: '单相表', voltageSpec: '220V', currentSpec: '5(60)A', accuracy: '1级', technicsFlow: '单相校表流程' }
];

export const getWorkshops = async (): Promise<WorkshopItem[]> => [
  { lineCode: 'LINE-01', lineName: '一线总装', equipmentCount: 14, workerCount: 26, status: '运行中' },
  { lineCode: 'LINE-02', lineName: '二线校表', equipmentCount: 11, workerCount: 18, status: '待排产' }
];

export const getQualities = async (): Promise<QualityItem[]> => [
  { issueCode: 'Q-24001', issueType: '工艺异常', productModel: 'DTZY-3P', lineName: '一线', status: '待处理', owner: '赵质检', foundAt: '2026-03-28 07:50' },
  { issueCode: 'Q-24002', issueType: '物料异常', productModel: 'DDSY-1P', lineName: '二线', status: '处理中', owner: '孙工艺', foundAt: '2026-03-28 09:10' }
];

export const getReports = async (): Promise<ReportItem[]> => [
  { reportName: '生产日报', reportType: '日报', period: '2026-03-28', creator: '系统', createdAt: '2026-03-28 08:10', status: '已生成' },
  { reportName: '质量汇总', reportType: '质量', period: '2026-W13', creator: '系统', createdAt: '2026-03-28 09:00', status: '已发布' }
];

export const getAnnouncements = async (): Promise<AnnouncementItem[]> => [
  { title: '订单评审会议通知', type: '通知', publisher: '计划部', publishTime: '2026-03-28 08:00', status: '已发布' },
  { title: '质量异常闭环要求', type: '公告', publisher: '质量部', publishTime: '2026-03-28 09:30', status: '已发布' }
];

export const getBaseData = async (): Promise<BaseDataItem[]> => [
  { category: '工艺流程', code: 'TF-001', name: '三相总装流程', remark: '适用于 DTZY 系列' },
  { category: '物料编码', code: 'MAT-001', name: '主板组件A', remark: '用于单相表' },
  { category: '故障现象', code: 'QC-001', name: '通讯失败', remark: '质量分类字典' }
];

export const getSystemUsers = async (): Promise<SystemUserItem[]> => [
  { username: 'admin', realName: '系统管理员', deptName: '信息部', roleName: '管理员', status: '启用' },
  { username: 'planner01', realName: '张计划', deptName: '计划部', roleName: '计划员', status: '启用' },
  { username: 'quality01', realName: '李质检', deptName: '质量部', roleName: '质检员', status: '启用' }
];
