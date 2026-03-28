<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getBaseData } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { BaseDataItem } from '@/types/mes';
const tableData = ref<BaseDataItem[]>([]);
onMounted(async () => { tableData.value = await getBaseData(); });
</script>
<template>
  <PagePanel title="基础资料" extra="旧 MES 对应 ProSysMainDataMg；为多个模块提供底层字典">
    <div class="table-toolbar">
      <el-input placeholder="类别 / 编码 / 名称" style="width: 240px" />
      <el-button type="primary">查询</el-button>
      <el-button type="success">新增基础数据</el-button>
    </div>
    <el-table :data="tableData" stripe border>
      <el-table-column prop="category" label="类别" min-width="140" />
      <el-table-column prop="code" label="编码" min-width="120" />
      <el-table-column prop="name" label="名称" min-width="200" />
      <el-table-column prop="relatedModules" label="支撑模块" min-width="220" />
      <el-table-column prop="remark" label="备注" min-width="220" />
    </el-table>
  </PagePanel>
</template>
