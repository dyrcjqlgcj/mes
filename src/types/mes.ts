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
  quantity: number;
}

export interface OrderPlanItem {
  planNo: string;
  orderNo: string;
  customerName: string;
  planDate: string;
  status: string;
  quantity: number;
}

export interface ProductionItem {
  produceOrderName: string;
  orderNo: string;
  productModel: string;
  productType: string;
  technicsFlow: string;
  status: string;
  quantity: number;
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
  productModel: string;
  lineName: string;
  status: string;
  owner: string;
  foundAt: string;
}

export interface ReportItem {
  reportName: string;
  reportType: string;
  period: string;
  creator: string;
  createdAt: string;
  status: string;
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
  remark: string;
}

export interface SystemUserItem {
  username: string;
  realName: string;
  deptName: string;
  roleName: string;
  status: string;
}
