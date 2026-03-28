<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getSystemUsers } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { SystemUserItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';
const tableData = ref<SystemUserItem[]>([]);
onMounted(async () => { tableData.value = await getSystemUsers(); });
</script>
<template>
  <PagePanel title="系统管理" extra="旧 MES 对应 ProSysMg">
    <div class="table-toolbar">
      <el-input placeholder="用户名 / 姓名 / 部门" style="width: 240px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增用户</el-button>
    </div>
    <el-table :data="tableData" stripe>
      <el-table-column prop="username" label="用户名" min-width="120" />
      <el-table-column prop="realName" label="姓名" min-width="120" />
      <el-table-column prop="deptName" label="部门" min-width="140" />
      <el-table-column prop="roleName" label="角色" min-width="120" />
      <el-table-column label="状态" min-width="120"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
    </el-table>
  </PagePanel>
</template>
