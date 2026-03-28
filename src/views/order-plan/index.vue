<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getOrderPlans } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { OrderPlanItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';
const tableData = ref<OrderPlanItem[]>([]);
onMounted(async () => { tableData.value = await getOrderPlans(); });
</script>
<template>
  <PagePanel title="订单计划管理" extra="旧 MES 对应 ProOrderPlanMg">
    <div class="table-toolbar">
      <el-input placeholder="计划单号 / 订单编号" style="width: 220px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增计划</el-button>
    </div>
    <el-table :data="tableData" stripe>
      <el-table-column prop="planNo" label="计划单号" min-width="150" />
      <el-table-column prop="orderNo" label="订单编号" min-width="150" />
      <el-table-column prop="customerName" label="客户" min-width="140" />
      <el-table-column prop="planDate" label="计划日期" min-width="120" />
      <el-table-column label="状态" min-width="120"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
      <el-table-column prop="quantity" label="数量" min-width="100" />
    </el-table>
  </PagePanel>
</template>
