<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getOrderPlans } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { OrderPlanItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const router = useRouter();
const sourceData = ref<OrderPlanItem[]>([]);
const query = reactive({ keyword: '', status: '' });

onMounted(async () => { sourceData.value = await getOrderPlans(); });

const tableData = computed(() => sourceData.value.filter(item => {
  const hitKeyword = !query.keyword || [item.planNo, item.orderNo, item.relatedProduceOrderNo].some(v => v.includes(query.keyword));
  const hitStatus = !query.status || item.status === query.status;
  return hitKeyword && hitStatus;
}));
</script>
<template>
  <PagePanel title="订单计划管理" extra="旧 MES 对应 ProOrderPlanMg；连接订单与生产">
    <div class="table-toolbar">
      <el-input v-model="query.keyword" placeholder="计划单号 / 订单编号 / 生产工单" style="width: 260px" />
      <el-select v-model="query.status" placeholder="状态" clearable style="width: 160px"><el-option label="待分解" value="待分解" /><el-option label="已分解" value="已分解" /></el-select>
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增计划</el-button>
    </div>
    <el-table :data="tableData" stripe border>
      <el-table-column prop="planNo" label="计划单号" min-width="150" />
      <el-table-column prop="orderNo" label="来源订单" min-width="150" />
      <el-table-column prop="customerName" label="客户" min-width="140" />
      <el-table-column prop="planType" label="计划类型" min-width="120" />
      <el-table-column prop="planDate" label="计划日期" min-width="120" />
      <el-table-column prop="relatedProduceOrderNo" label="对应生产工单" min-width="150" />
      <el-table-column label="状态" min-width="120"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
      <el-table-column prop="quantity" label="数量" min-width="100" />
      <el-table-column label="关联查看" min-width="180" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="router.push(`/orders/input`)">订单</el-button>
          <el-button link type="primary" @click="router.push('/production')">生产</el-button>
        </template>
      </el-table-column>
    </el-table>
  </PagePanel>
</template>
