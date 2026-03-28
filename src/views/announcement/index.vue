<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getAnnouncements } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { AnnouncementItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';
const tableData = ref<AnnouncementItem[]>([]);
onMounted(async () => { tableData.value = await getAnnouncements(); });
</script>
<template>
  <PagePanel title="公告与通知" extra="旧 MES 对应 ProAnnouncement / ProNotice">
    <div class="table-toolbar">
      <el-input placeholder="标题 / 发布人" style="width: 220px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增公告</el-button>
    </div>
    <el-table :data="tableData" stripe>
      <el-table-column prop="title" label="标题" min-width="240" />
      <el-table-column prop="type" label="类型" min-width="120" />
      <el-table-column prop="publisher" label="发布人" min-width="120" />
      <el-table-column prop="publishTime" label="发布时间" min-width="160" />
      <el-table-column label="状态" min-width="120"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
    </el-table>
  </PagePanel>
</template>
