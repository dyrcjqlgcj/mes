<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getProductions } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { ProductionItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const tableData = ref<ProductionItem[]>([]);

onMounted(async () => {
  tableData.value = await getProductions();
});
</script>

<template>
  <PagePanel title="生产管理" extra="生产订单 / 工艺流程 / 执行状态">
    <div class="table-toolbar">
      <el-input placeholder="生产订单编号 / 订单编号" style="width: 240px" />
      <el-select placeholder="生产状态" style="width: 160px"><el-option label="已下达" value="已下达" /><el-option label="生产中" value="生产中" /></el-select>
      <el-button type="primary">查询</el-button>
      <el-button type="success">下达工单</el-button>
    </div>

    <el-table :data="tableData" stripe>
      <el-table-column prop="produceOrderName" label="生产工单" min-width="160" />
      <el-table-column prop="orderNo" label="订单编号" min-width="150" />
      <el-table-column prop="productModel" label="产品型号" min-width="120" />
      <el-table-column prop="productType" label="产品分类" min-width="120" />
      <el-table-column prop="technicsFlow" label="工艺流程" min-width="150" />
      <el-table-column label="状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="quantity" label="数量" min-width="100" />
    </el-table>
  </PagePanel>
</template>
