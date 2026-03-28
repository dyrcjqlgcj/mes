export interface StatCard {
  title: string;
  value: string | number;
  trend: string;
}

export interface OrderItem {
  orderNo: string;
  contractNo: string;
  customerName: string;
  managerName: string;
  shippingDate: string;
  status: string;
  saleType: string;
  orderType: string;
  paymentCondition: string;
  technicalRequirementTitle: string;
  technicalRequirement: string;
  relatedPlanNo: string;
  relatedProduceOrderNo: string;
  quantity: number;
  orderDate: string;
  updatedAt: string;
}

export interface OrderPlanItem {
  planNo: string;
  orderNo: string;
  customerName: string;
  planDate: string;
  status: string;
  planType: string;
  relatedProduceOrderNo: string;
  quantity: number;
}

export interface ProductionItem {
  produceOrderName: string;
  orderNo: string;
  relatedPlanNo: string;
  productModel: string;
  productType: string;
  voltageSpec: string;
  currentSpec: string;
  accuracy: string;
  meterConstant: string;
  technicsFlow: string;
  funPlan: string;
  relatedQualityCount: number;
  status: string;
  quantity: number;
  startUser: string;
  startDate: string;
  assessor: string;
  assessDate: string;
}

export interface ProductModelItem {
  modelCode: string;
  modelName: string;
  meterType: string;
  voltageSpec: string;
  currentSpec: string;
  accuracy: string;
  technicsFlow: string;
}

export interface WorkshopItem {
  lineCode: string;
  lineName: string;
  equipmentCount: number;
  workerCount: number;
  status: string;
}

export interface QualityItem {
  issueCode: string;
  issueType: string;
  issueLevel: string;
  productModel: string;
  orderNo: string;
  produceOrderName: string;
  lineName: string;
  stationName: string;
  status: string;
  owner: string;
  causeType: string;
  foundAt: string;
  closeAt: string;
  description: string;
}

export interface ReportItem {
  reportName: string;
  reportType: string;
  period: string;
  creator: string;
  createdAt: string;
  status: string;
  sourceModule: string;
}

export interface AnnouncementItem {
  title: string;
  type: string;
  publisher: string;
  publishTime: string;
  status: string;
}

export interface BaseDataItem {
  category: string;
  code: string;
  name: string;
  relatedModules: string;
  remark: string;
}

export interface SystemUserItem {
  username: string;
  realName: string;
  deptName: string;
  roleName: string;
  status: string;
}
