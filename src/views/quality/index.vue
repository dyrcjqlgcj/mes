<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getQualities } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { QualityItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const router = useRouter();
const drawerVisible = ref(false);
const currentRow = ref<QualityItem | null>(null);
const sourceData = ref<QualityItem[]>([]);
const query = reactive({ keyword: '', status: '', causeType: '' });

onMounted(async () => {
  sourceData.value = await getQualities();
});

const tableData = computed(() => sourceData.value.filter(item => {
  const hitKeyword = !query.keyword || [item.issueCode, item.productModel, item.lineName, item.orderNo, item.produceOrderName].some(v => v.includes(query.keyword));
  const hitStatus = !query.status || item.status === query.status;
  const hitCauseType = !query.causeType || item.causeType === query.causeType;
  return hitKeyword && hitStatus && hitCauseType;
}));

const statCards = computed(() => [
  { label: '异常总数', value: sourceData.value.length },
  { label: '待处理', value: sourceData.value.filter(v => v.status === '待处理').length },
  { label: '处理中', value: sourceData.value.filter(v => v.status === '处理中').length },
  { label: '高等级', value: sourceData.value.filter(v => v.issueLevel === '高').length }
]);

const openDetail = (row: QualityItem) => {
  currentRow.value = row;
  drawerVisible.value = true;
};
</script>

<template>
  <div class="space-y-4">
    <div class="grid grid-cols-4 gap-4">
      <div v-for="card in statCards" :key="card.label" class="card-panel p-4">
        <div class="text-sm text-slate-500">{{ card.label }}</div>
        <div class="mt-2 text-2xl font-semibold text-slate-800">{{ card.value }}</div>
      </div>
    </div>

    <PagePanel title="质量管理" extra="参考旧 MES：异常分类 / 现象 / 原因 / 质量追踪；可回溯订单和工单">
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div class="mb-3 text-sm font-semibold text-slate-700">条件查询</div>
        <div class="grid grid-cols-4 gap-3">
          <el-input v-model="query.keyword" placeholder="问题单号 / 订单 / 工单 / 产品型号 / 产线" />
          <el-select v-model="query.status" placeholder="处理状态" clearable>
            <el-option label="待处理" value="待处理" />
            <el-option label="处理中" value="处理中" />
          </el-select>
          <el-select v-model="query.causeType" placeholder="原因分类" clearable>
            <el-option label="工艺流程" value="工艺流程" />
            <el-option label="物料编码" value="物料编码" />
          </el-select>
          <div class="flex gap-3">
            <el-button type="primary">查询</el-button>
            <el-button type="warning">导出异常</el-button>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <el-table :data="tableData" stripe border>
          <el-table-column prop="issueCode" label="问题单号" min-width="140" fixed="left" />
          <el-table-column prop="orderNo" label="订单编号" min-width="140" />
          <el-table-column prop="produceOrderName" label="生产工单" min-width="150" />
          <el-table-column prop="issueType" label="异常类型" min-width="120" />
          <el-table-column prop="issueLevel" label="等级" min-width="80" />
          <el-table-column prop="productModel" label="产品型号" min-width="120" />
          <el-table-column prop="lineName" label="产线" min-width="100" />
          <el-table-column prop="stationName" label="工位" min-width="120" />
          <el-table-column prop="causeType" label="原因分类" min-width="120" />
          <el-table-column label="状态" min-width="110"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
          <el-table-column prop="owner" label="责任人" min-width="100" />
          <el-table-column prop="foundAt" label="发现时间" min-width="160" />
          <el-table-column label="操作" fixed="right" min-width="180">
            <template #default="scope">
              <el-button link type="primary" @click="openDetail(scope.row)">查看</el-button>
              <el-button link type="primary" @click="router.push('/production')">工单</el-button>
              <el-button link type="primary" @click="router.push('/orders/input')">订单</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </PagePanel>

    <el-drawer v-model="drawerVisible" title="质量异常详情" size="42%">
      <template v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="问题单号">{{ currentRow.issueCode }}</el-descriptions-item>
          <el-descriptions-item label="异常类型">{{ currentRow.issueType }}</el-descriptions-item>
          <el-descriptions-item label="订单编号">{{ currentRow.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="生产工单">{{ currentRow.produceOrderName }}</el-descriptions-item>
          <el-descriptions-item label="等级">{{ currentRow.issueLevel }}</el-descriptions-item>
          <el-descriptions-item label="产品型号">{{ currentRow.productModel }}</el-descriptions-item>
          <el-descriptions-item label="产线">{{ currentRow.lineName }}</el-descriptions-item>
          <el-descriptions-item label="工位">{{ currentRow.stationName }}</el-descriptions-item>
          <el-descriptions-item label="原因分类">{{ currentRow.causeType }}</el-descriptions-item>
          <el-descriptions-item label="责任人">{{ currentRow.owner }}</el-descriptions-item>
          <el-descriptions-item label="发现时间">{{ currentRow.foundAt }}</el-descriptions-item>
          <el-descriptions-item label="关闭时间">{{ currentRow.closeAt }}</el-descriptions-item>
          <el-descriptions-item label="异常描述" :span="2">{{ currentRow.description }}</el-descriptions-item>
        </el-descriptions>
      </template>
    </el-drawer>
  </div>
</template>
