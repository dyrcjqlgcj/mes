<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getOrders } from '@/api/mes';
import PagePanel from '@/components/PagePanel.vue';
import type { OrderItem } from '@/types/mes';
import { getStatusType } from '@/utils/status';

const router = useRouter();
const loading = ref(false);
const drawerVisible = ref(false);
const currentRow = ref<OrderItem | null>(null);
const sourceData = ref<OrderItem[]>([]);
const query = reactive({ keyword: '', status: '', saleType: '', startDate: '', endDate: '' });

const loadData = async () => {
  loading.value = true;
  sourceData.value = await getOrders();
  loading.value = false;
};

const tableData = computed(() => {
  return sourceData.value.filter(item => {
    const hitKeyword = !query.keyword || [item.orderNo, item.contractNo, item.customerName, item.relatedPlanNo, item.relatedProduceOrderNo].some(v => v.includes(query.keyword));
    const hitStatus = !query.status || item.status === query.status;
    const hitSaleType = !query.saleType || item.saleType === query.saleType;
    return hitKeyword && hitStatus && hitSaleType;
  });
});

const statCards = computed(() => [
  { label: '订单总数', value: sourceData.value.length },
  { label: '新录入', value: sourceData.value.filter(v => v.status === '新录入').length },
  { label: '已审核', value: sourceData.value.filter(v => v.status === '已审核').length },
  { label: '已形成工单', value: sourceData.value.filter(v => v.relatedProduceOrderNo).length }
]);

const resetQuery = () => {
  query.keyword = '';
  query.status = '';
  query.saleType = '';
  query.startDate = '';
  query.endDate = '';
};

const openDetail = (row: OrderItem) => {
  currentRow.value = row;
  drawerVisible.value = true;
};

onMounted(loadData);
</script>

<template>
  <div class="space-y-4">
    <div class="grid grid-cols-4 gap-4">
      <div v-for="card in statCards" :key="card.label" class="card-panel p-4">
        <div class="text-sm text-slate-500">{{ card.label }}</div>
        <div class="mt-2 text-2xl font-semibold text-slate-800">{{ card.value }}</div>
      </div>
    </div>

    <PagePanel title="订单管理" extra="参考旧 MES：订单录入 / 编辑订单 / 订单查询；是计划和生产的起点">
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div class="mb-3 text-sm font-semibold text-slate-700">条件查询</div>
        <div class="grid grid-cols-5 gap-3">
          <el-input v-model="query.keyword" placeholder="订单/合同/客户/计划/工单" />
          <el-select v-model="query.status" placeholder="订单状态" clearable>
            <el-option label="新录入" value="新录入" />
            <el-option label="已审核" value="已审核" />
            <el-option label="已下达" value="已下达" />
          </el-select>
          <el-select v-model="query.saleType" placeholder="销售类型" clearable>
            <el-option label="内销" value="内销" />
            <el-option label="外销" value="外销" />
          </el-select>
          <el-date-picker v-model="query.startDate" type="date" placeholder="起始日期" value-format="YYYY-MM-DD" />
          <el-date-picker v-model="query.endDate" type="date" placeholder="结束日期" value-format="YYYY-MM-DD" />
        </div>
        <div class="mt-3 flex gap-3">
          <el-button type="primary">查询</el-button>
          <el-button @click="resetQuery">重置</el-button>
          <el-button type="success">新增订单</el-button>
        </div>
      </div>

      <div class="mt-4">
        <el-table :data="tableData" v-loading="loading" stripe border>
          <el-table-column type="selection" width="48" />
          <el-table-column prop="orderNo" label="订单编号" min-width="150" fixed="left" />
          <el-table-column prop="contractNo" label="销售合同编号" min-width="140" />
          <el-table-column prop="paymentCondition" label="付款方式" min-width="120" />
          <el-table-column prop="customerName" label="客户" min-width="140" />
          <el-table-column prop="managerName" label="业务联系人" min-width="120" />
          <el-table-column prop="shippingDate" label="交货日期" min-width="120" />
          <el-table-column prop="saleType" label="销售类型" min-width="100" />
          <el-table-column prop="orderType" label="订单类型" min-width="100" />
          <el-table-column prop="relatedPlanNo" label="关联计划单" min-width="140" />
          <el-table-column prop="relatedProduceOrderNo" label="关联生产工单" min-width="150" />
          <el-table-column label="订单状态" min-width="110">
            <template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" min-width="90" />
          <el-table-column prop="orderDate" label="下单日期" min-width="160" />
          <el-table-column prop="updatedAt" label="最近更新日期" min-width="160" />
          <el-table-column label="操作" fixed="right" min-width="180">
            <template #default="scope">
              <el-button link type="primary" @click="openDetail(scope.row)">查看</el-button>
              <el-button link type="primary" @click="router.push('/order-plan')">计划</el-button>
              <el-button link type="primary" @click="router.push('/production')">生产</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </PagePanel>

    <el-drawer v-model="drawerVisible" title="订单详细信息" size="42%">
      <template v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="订单编号">{{ currentRow.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="销售合同">{{ currentRow.contractNo }}</el-descriptions-item>
          <el-descriptions-item label="客户">{{ currentRow.customerName }}</el-descriptions-item>
          <el-descriptions-item label="业务联系人">{{ currentRow.managerName }}</el-descriptions-item>
          <el-descriptions-item label="付款方式">{{ currentRow.paymentCondition }}</el-descriptions-item>
          <el-descriptions-item label="交货日期">{{ currentRow.shippingDate }}</el-descriptions-item>
          <el-descriptions-item label="销售类型">{{ currentRow.saleType }}</el-descriptions-item>
          <el-descriptions-item label="订单类型">{{ currentRow.orderType }}</el-descriptions-item>
          <el-descriptions-item label="关联计划单">{{ currentRow.relatedPlanNo }}</el-descriptions-item>
          <el-descriptions-item label="关联生产工单">{{ currentRow.relatedProduceOrderNo }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ currentRow.status }}</el-descriptions-item>
          <el-descriptions-item label="数量">{{ currentRow.quantity }}</el-descriptions-item>
          <el-descriptions-item label="技术要求标题" :span="2">{{ currentRow.technicalRequirementTitle }}</el-descriptions-item>
          <el-descriptions-item label="技术要求" :span="2">{{ currentRow.technicalRequirement }}</el-descriptions-item>
        </el-descriptions>
      </template>
    </el-drawer>
  </div>
</template>
