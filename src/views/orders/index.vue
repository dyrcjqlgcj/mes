<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getOrders } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { OrderItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const loading = ref(false);
const tableData = ref<OrderItem[]>([]);

const loadData = async () => {
  loading.value = true;
  tableData.value = await getOrders();
  loading.value = false;
};

onMounted(loadData);
</script>

<template>
  <PagePanel title="订单管理" extra="订单录入 / 查询 / 跟踪">
    <div class="table-toolbar">
      <el-input placeholder="订单编号 / 销售合同 / 客户" style="width: 220px" />
      <el-select placeholder="订单状态" style="width: 160px"><el-option label="新录入" value="新录入" /><el-option label="已审核" value="已审核" /></el-select>
      <el-button type="primary">查询</el-button>
      <el-button>重置</el-button>
      <el-button type="success">新增订单</el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" stripe>
      <el-table-column prop="orderNo" label="订单编号" min-width="160" />
      <el-table-column prop="contractNo" label="销售合同" min-width="140" />
      <el-table-column prop="customerName" label="客户" min-width="140" />
      <el-table-column prop="managerName" label="业务联系人" min-width="120" />
      <el-table-column prop="shippingDate" label="交货日期" min-width="120" />
      <el-table-column label="订单状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="quantity" label="数量" min-width="100" />
      <el-table-column label="操作" fixed="right" min-width="160">
        <template #default>
          <el-button link type="primary">查看</el-button>
          <el-button link type="primary">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
  </PagePanel>
</template>
