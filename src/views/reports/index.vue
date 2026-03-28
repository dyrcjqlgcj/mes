<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getReports } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { ReportItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const tableData = ref<ReportItem[]>([]);

onMounted(async () => {
  tableData.value = await getReports();
});
</script>

<template>
  <PagePanel title="报表中心" extra="生产报表 / 质量报表 / 综合报表；汇总前面业务模块数据">
    <div class="table-toolbar">
      <el-input placeholder="报表名称" style="width: 220px" />
      <el-select placeholder="报表类型" style="width: 160px"><el-option label="日报" value="日报" /><el-option label="质量" value="质量" /></el-select>
      <el-button type="primary">查询</el-button>
      <el-button type="success">生成报表</el-button>
    </div>

    <el-table :data="tableData" stripe border>
      <el-table-column prop="reportName" label="报表名称" min-width="180" />
      <el-table-column prop="reportType" label="报表类型" min-width="120" />
      <el-table-column prop="sourceModule" label="来源模块" min-width="120" />
      <el-table-column prop="period" label="周期" min-width="140" />
      <el-table-column prop="creator" label="创建人" min-width="100" />
      <el-table-column prop="createdAt" label="创建时间" min-width="160" />
      <el-table-column label="状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </PagePanel>
</template>
