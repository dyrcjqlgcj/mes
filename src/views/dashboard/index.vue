<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getDashboardStats, getOrders, getProductions } from '@/api/mes';
import type { OrderItem, ProductionItem, StatCard as StatCardType } from '@/types/mes';
import StatCard from '@/components/StatCard.vue';
import PagePanel from '@/components/PagePanel.vue';
import { getStatusType } from '@/utils/status';

const stats = ref<StatCardType[]>([]);
const orders = ref<OrderItem[]>([]);
const productions = ref<ProductionItem[]>([]);

onMounted(async () => {
  stats.value = await getDashboardStats();
  orders.value = await getOrders();
  productions.value = await getProductions();
});
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-4 gap-4">
      <StatCard v-for="item in stats" :key="item.title" :title="item.title" :value="item.value" :trend="item.trend" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <PagePanel title="最新订单" extra="Order Management">
        <el-table :data="orders" stripe>
          <el-table-column prop="orderNo" label="订单编号" min-width="150" />
          <el-table-column prop="customerName" label="客户" min-width="140" />
          <el-table-column prop="shippingDate" label="交期" min-width="120" />
          <el-table-column label="状态" min-width="120">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" min-width="100" />
        </el-table>
      </PagePanel>

      <PagePanel title="最新生产工单" extra="Production Management">
        <el-table :data="productions" stripe>
          <el-table-column prop="produceOrderName" label="工单号" min-width="160" />
          <el-table-column prop="productModel" label="型号" min-width="120" />
          <el-table-column prop="technicsFlow" label="工艺流程" min-width="140" />
          <el-table-column label="状态" min-width="120">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" min-width="100" />
        </el-table>
      </PagePanel>
    </div>
  </div>
</template>
