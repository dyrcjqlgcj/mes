<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getProductions } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { ProductionItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const router = useRouter();
const drawerVisible = ref(false);
const currentRow = ref<ProductionItem | null>(null);
const sourceData = ref<ProductionItem[]>([]);
const query = reactive({ keyword: '', status: '', productType: '' });

onMounted(async () => {
  sourceData.value = await getProductions();
});

const tableData = computed(() => sourceData.value.filter(item => {
  const hitKeyword = !query.keyword || [item.produceOrderName, item.orderNo, item.productModel, item.relatedPlanNo].some(v => v.includes(query.keyword));
  const hitStatus = !query.status || item.status === query.status;
  const hitType = !query.productType || item.productType === query.productType;
  return hitKeyword && hitStatus && hitType;
}));

const statCards = computed(() => [
  { label: '生产工单', value: sourceData.value.length },
  { label: '生产中', value: sourceData.value.filter(v => v.status === '生产中').length },
  { label: '已下达', value: sourceData.value.filter(v => v.status === '已下达').length },
  { label: '关联异常', value: sourceData.value.reduce((sum, item) => sum + item.relatedQualityCount, 0) }
]);

const openDetail = (row: ProductionItem) => {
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

    <PagePanel title="生产管理" extra="参考旧 MES：生产订单查询 / 明细查看 / 工艺流程方案；承接计划并关联质量">
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div class="mb-3 text-sm font-semibold text-slate-700">条件查询</div>
        <div class="grid grid-cols-4 gap-3">
          <el-input v-model="query.keyword" placeholder="生产订单编号 / 订单编号 / 计划单号 / 产品型号" />
          <el-select v-model="query.status" placeholder="订单状态" clearable>
            <el-option label="已下达" value="已下达" />
            <el-option label="已审核" value="已审核" />
            <el-option label="生产中" value="生产中" />
          </el-select>
          <el-select v-model="query.productType" placeholder="产品分类" clearable>
            <el-option label="单相表" value="单相表" />
            <el-option label="三相表" value="三相表" />
          </el-select>
          <div class="flex gap-3">
            <el-button type="primary">查询</el-button>
            <el-button type="success">下达工单</el-button>
          </div>
        </div>
      </div>

      <div class="mt-4">
        <el-table :data="tableData" stripe border>
          <el-table-column prop="produceOrderName" label="生产工单" min-width="160" fixed="left" />
          <el-table-column prop="orderNo" label="来源订单" min-width="150" />
          <el-table-column prop="relatedPlanNo" label="来源计划" min-width="150" />
          <el-table-column prop="productModel" label="产品型号" min-width="120" />
          <el-table-column prop="productType" label="产品分类" min-width="100" />
          <el-table-column prop="voltageSpec" label="电压规格" min-width="140" />
          <el-table-column prop="currentSpec" label="电流规格" min-width="120" />
          <el-table-column prop="accuracy" label="精度" min-width="90" />
          <el-table-column prop="meterConstant" label="脉冲常数" min-width="120" />
          <el-table-column prop="technicsFlow" label="工艺流程方案" min-width="160" />
          <el-table-column prop="funPlan" label="功能初测方案" min-width="160" />
          <el-table-column prop="relatedQualityCount" label="关联异常数" min-width="110" />
          <el-table-column label="状态" min-width="110"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
          <el-table-column prop="quantity" label="数量" min-width="90" />
          <el-table-column prop="startUser" label="下达人" min-width="100" />
          <el-table-column prop="startDate" label="下达时间" min-width="160" />
          <el-table-column label="操作" fixed="right" min-width="180">
            <template #default="scope">
              <el-button link type="primary" @click="openDetail(scope.row)">明细</el-button>
              <el-button link type="primary" @click="router.push('/orders/input')">订单</el-button>
              <el-button link type="primary" @click="router.push('/quality')">质量</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </PagePanel>

    <el-drawer v-model="drawerVisible" title="生产订单详细信息" size="45%">
      <template v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="生产工单">{{ currentRow.produceOrderName }}</el-descriptions-item>
          <el-descriptions-item label="来源订单">{{ currentRow.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="来源计划">{{ currentRow.relatedPlanNo }}</el-descriptions-item>
          <el-descriptions-item label="关联异常数">{{ currentRow.relatedQualityCount }}</el-descriptions-item>
          <el-descriptions-item label="产品型号">{{ currentRow.productModel }}</el-descriptions-item>
          <el-descriptions-item label="产品分类">{{ currentRow.productType }}</el-descriptions-item>
          <el-descriptions-item label="电压规格">{{ currentRow.voltageSpec }}</el-descriptions-item>
          <el-descriptions-item label="电流规格">{{ currentRow.currentSpec }}</el-descriptions-item>
          <el-descriptions-item label="精度">{{ currentRow.accuracy }}</el-descriptions-item>
          <el-descriptions-item label="脉冲常数">{{ currentRow.meterConstant }}</el-descriptions-item>
          <el-descriptions-item label="工艺流程方案" :span="2">{{ currentRow.technicsFlow }}</el-descriptions-item>
          <el-descriptions-item label="功能初测方案" :span="2">{{ currentRow.funPlan }}</el-descriptions-item>
          <el-descriptions-item label="下达人">{{ currentRow.startUser }}</el-descriptions-item>
          <el-descriptions-item label="下达时间">{{ currentRow.startDate }}</el-descriptions-item>
          <el-descriptions-item label="审核人">{{ currentRow.assessor }}</el-descriptions-item>
          <el-descriptions-item label="审核时间">{{ currentRow.assessDate }}</el-descriptions-item>
        </el-descriptions>
      </template>
    </el-drawer>
  </div>
</template>
