export const statusTypeMap: Record<string, 'success' | 'warning' | 'danger' | 'primary' | 'info'> = {
  新录入: 'info',
  已下达: 'primary',
  已审核: 'success',
  生产中: 'warning',
  待处理: 'danger',
  处理中: 'warning',
  已生成: 'success',
  已发布: 'success',
  启用: 'success',
  运行中: 'success',
  待排产: 'warning',
  待分解: 'warning',
  已分解: 'success'
};

export const getStatusType = (status: string) => statusTypeMap[status] ?? 'info';
