<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getProductModels } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { ProductModelItem } from '@/types/mes';
const tableData = ref<ProductModelItem[]>([]);
onMounted(async () => { tableData.value = await getProductModels(); });
</script>
<template>
  <PagePanel title="产品型号管理" extra="旧 MES 对应 ProProductModelMg">
    <div class="table-toolbar">
      <el-input placeholder="型号编码 / 产品型号" style="width: 220px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增型号</el-button>
    </div>
    <el-table :data="tableData" stripe>
      <el-table-column prop="modelCode" label="型号编码" min-width="120" />
      <el-table-column prop="modelName" label="产品型号" min-width="120" />
      <el-table-column prop="meterType" label="产品分类" min-width="120" />
      <el-table-column prop="voltageSpec" label="电压规格" min-width="140" />
      <el-table-column prop="currentSpec" label="电流规格" min-width="140" />
      <el-table-column prop="accuracy" label="精度" min-width="100" />
      <el-table-column prop="technicsFlow" label="工艺流程" min-width="160" />
    </el-table>
  </PagePanel>
</template>
