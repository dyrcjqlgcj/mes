<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getQualities } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { QualityItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const tableData = ref<QualityItem[]>([]);

onMounted(async () => {
  tableData.value = await getQualities();
});
</script>

<template>
  <PagePanel title="质量管理" extra="异常处理 / 质量追踪">
    <div class="table-toolbar">
      <el-input placeholder="问题单号 / 产品型号 / 线别" style="width: 240px" />
      <el-select placeholder="处理状态" style="width: 160px"><el-option label="待处理" value="待处理" /><el-option label="处理中" value="处理中" /></el-select>
      <el-button type="primary">查询</el-button>
      <el-button type="warning">导出异常</el-button>
    </div>

    <el-table :data="tableData" stripe>
      <el-table-column prop="issueCode" label="问题单号" min-width="140" />
      <el-table-column prop="issueType" label="异常类型" min-width="120" />
      <el-table-column prop="productModel" label="产品型号" min-width="120" />
      <el-table-column prop="lineName" label="产线" min-width="100" />
      <el-table-column label="状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="owner" label="责任人" min-width="100" />
      <el-table-column prop="foundAt" label="发现时间" min-width="160" />
    </el-table>
  </PagePanel>
</template>
