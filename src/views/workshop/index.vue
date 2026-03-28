<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getWorkshops } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { WorkshopItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';
const tableData = ref<WorkshopItem[]>([]);
onMounted(async () => { tableData.value = await getWorkshops(); });
</script>
<template>
  <PagePanel title="车间管理" extra="旧 MES 对应 ProWorkshopMg">
    <div class="table-toolbar">
      <el-input placeholder="产线编码 / 产线名称" style="width: 220px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增产线</el-button>
    </div>
    <el-table :data="tableData" stripe>
      <el-table-column prop="lineCode" label="产线编码" min-width="120" />
      <el-table-column prop="lineName" label="产线名称" min-width="140" />
      <el-table-column prop="equipmentCount" label="设备数" min-width="100" />
      <el-table-column prop="workerCount" label="人员数" min-width="100" />
      <el-table-column label="状态" min-width="120"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
    </el-table>
  </PagePanel>
</template>
