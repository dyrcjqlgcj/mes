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

export const getDashboardStats = async (): Promise<StatCard[]> => [
  { title: '待处理订单', value: 128, trend: '订单录入待跟进 12 单' },
  { title: '在制工单', value: 36, trend: '当前 5 条产线运行中' },
  { title: '质量预警', value: 5, trend: '2 条工艺异常待闭环' },
  { title: '今日报表', value: 12, trend: '日报/质量报表已生成' }
];

export const getOrders = async (): Promise<OrderItem[]> => [
  {
    orderNo: 'ORD-202603-001', contractNo: 'SC-001', customerName: '华东客户A', managerName: '王工', shippingDate: '2026-04-02', status: '新录入', saleType: '内销', orderType: '正常单', paymentCondition: '月结30天', technicalRequirementTitle: '三相表技术要求V1', technicalRequirement: '要求完成ESAM参数校验、清零校验、出厂封印检查。', relatedPlanNo: 'PLAN-202603-001', relatedProduceOrderNo: 'MO-202603-001', quantity: 1200, orderDate: '2026-03-28 08:10', updatedAt: '2026-03-28 09:20'
  },
  {
    orderNo: 'ORD-202603-002', contractNo: 'SC-002', customerName: '海外客户B', managerName: '李工', shippingDate: '2026-04-08', status: '已审核', saleType: '外销', orderType: '返修单', paymentCondition: '预付50%', technicalRequirementTitle: '单相表返修要求', technicalRequirement: '重点检查通讯模块和铭牌一致性，返修后须复检。', relatedPlanNo: 'PLAN-202603-002', relatedProduceOrderNo: 'MO-202603-002', quantity: 600, orderDate: '2026-03-27 14:30', updatedAt: '2026-03-28 08:45'
  },
  {
    orderNo: 'ORD-202603-003', contractNo: 'SC-003', customerName: '南方客户C', managerName: '陈工', shippingDate: '2026-04-10', status: '已下达', saleType: '内销', orderType: '正常单', paymentCondition: '现款现货', technicalRequirementTitle: '封印检验补充要求', technicalRequirement: '需增加条码绑定校验和包装前抽检。', relatedPlanNo: 'PLAN-202603-003', relatedProduceOrderNo: 'MO-202603-003', quantity: 800, orderDate: '2026-03-26 16:20', updatedAt: '2026-03-28 10:15'
  }
];

export const getOrderPlans = async (): Promise<OrderPlanItem[]> => [
  { planNo: 'PLAN-202603-001', orderNo: 'ORD-202603-001', customerName: '华东客户A', planDate: '2026-03-29', status: '待分解', planType: '常规排产', relatedProduceOrderNo: 'MO-202603-001', quantity: 1200 },
  { planNo: 'PLAN-202603-002', orderNo: 'ORD-202603-002', customerName: '海外客户B', planDate: '2026-03-30', status: '已分解', planType: '返修排产', relatedProduceOrderNo: 'MO-202603-002', quantity: 600 },
  { planNo: 'PLAN-202603-003', orderNo: 'ORD-202603-003', customerName: '南方客户C', planDate: '2026-03-31', status: '已分解', planType: '插单排产', relatedProduceOrderNo: 'MO-202603-003', quantity: 800 }
];

export const getProductions = async (): Promise<ProductionItem[]> => [
  {
    produceOrderName: 'MO-202603-001', orderNo: 'ORD-202603-001', relatedPlanNo: 'PLAN-202603-001', productModel: 'DTZY-3P', productType: '三相表', voltageSpec: '3x220/380V', currentSpec: '10(60)A', accuracy: '1级', meterConstant: '1600imp/kWh', technicsFlow: '三相总装流程', funPlan: '三相功能初测方案A', relatedQualityCount: 1, status: '生产中', quantity: 1200, startUser: '张计划', startDate: '2026-03-28 08:00', assessor: '李审核', assessDate: '2026-03-28 08:20'
  },
  {
    produceOrderName: 'MO-202603-002', orderNo: 'ORD-202603-002', relatedPlanNo: 'PLAN-202603-002', productModel: 'DDSY-1P', productType: '单相表', voltageSpec: '220V', currentSpec: '5(60)A', accuracy: '1级', meterConstant: '3200imp/kWh', technicsFlow: '单相校表流程', funPlan: '单相功能初测方案B', relatedQualityCount: 1, status: '已下达', quantity: 600, startUser: '张计划', startDate: '2026-03-28 08:30', assessor: '王审核', assessDate: '2026-03-28 08:50'
  },
  {
    produceOrderName: 'MO-202603-003', orderNo: 'ORD-202603-003', relatedPlanNo: 'PLAN-202603-003', productModel: 'DTSD-3P', productType: '三相表', voltageSpec: '3x220/380V', currentSpec: '1.5(6)A', accuracy: '0.5S', meterConstant: '2000imp/kWh', technicsFlow: '封印检验流程', funPlan: '高精度复检方案', relatedQualityCount: 0, status: '已审核', quantity: 800, startUser: '陈计划', startDate: '2026-03-28 09:10', assessor: '赵审核', assessDate: '2026-03-28 09:40'
  }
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
  {
    issueCode: 'Q-24001', issueType: '工艺异常', issueLevel: '高', productModel: 'DTZY-3P', orderNo: 'ORD-202603-001', produceOrderName: 'MO-202603-001', lineName: '一线', stationName: '总装工位', status: '待处理', owner: '赵质检', causeType: '工艺流程', foundAt: '2026-03-28 07:50', closeAt: '-', description: '总装后条码绑定失败，存在批次性风险。'
  },
  {
    issueCode: 'Q-24002', issueType: '物料异常', issueLevel: '中', productModel: 'DDSY-1P', orderNo: 'ORD-202603-002', produceOrderName: 'MO-202603-002', lineName: '二线', stationName: '校表工位', status: '处理中', owner: '孙工艺', causeType: '物料编码', foundAt: '2026-03-28 09:10', closeAt: '-', description: '主板组件A固件版本不一致，需隔离复核。'
  }
];

export const getReports = async (): Promise<ReportItem[]> => [
  { reportName: '生产日报', reportType: '日报', period: '2026-03-28', creator: '系统', createdAt: '2026-03-28 08:10', status: '已生成', sourceModule: '生产管理' },
  { reportName: '质量汇总', reportType: '质量', period: '2026-W13', creator: '系统', createdAt: '2026-03-28 09:00', status: '已发布', sourceModule: '质量管理' }
];

export const getAnnouncements = async (): Promise<AnnouncementItem[]> => [
  { title: '订单评审会议通知', type: '通知', publisher: '计划部', publishTime: '2026-03-28 08:00', status: '已发布' },
  { title: '质量异常闭环要求', type: '公告', publisher: '质量部', publishTime: '2026-03-28 09:30', status: '已发布' }
];

export const getBaseData = async (): Promise<BaseDataItem[]> => [
  { category: '工艺流程', code: 'TF-001', name: '三相总装流程', relatedModules: '产品型号/生产管理/质量管理', remark: '适用于 DTZY 系列' },
  { category: '物料编码', code: 'MAT-001', name: '主板组件A', relatedModules: '生产管理/质量管理', remark: '用于单相表' },
  { category: '故障现象', code: 'QC-001', name: '通讯失败', relatedModules: '质量管理/报表中心', remark: '质量分类字典' }
];

export const getSystemUsers = async (): Promise<SystemUserItem[]> => [
  { username: 'admin', realName: '系统管理员', deptName: '信息部', roleName: '管理员', status: '启用' },
  { username: 'planner01', realName: '张计划', deptName: '计划部', roleName: '计划员', status: '启用' },
  { username: 'quality01', realName: '李质检', deptName: '质量部', roleName: '质检员', status: '启用' }
];
