<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getDashboardStats, getOrders, getProductions, getQualities } from '@/api/mes';
import type { OrderItem, ProductionItem, QualityItem, StatCard as StatCardType } from '@/types/mes';
import StatCard from '@/components/StatCard.vue';
import PagePanel from '@/components/PagePanel.vue';
import { getStatusType } from '@/utils/status';

const router = useRouter();
const stats = ref<StatCardType[]>([]);
const orders = ref<OrderItem[]>([]);
const productions = ref<ProductionItem[]>([]);
const qualities = ref<QualityItem[]>([]);

onMounted(async () => {
  stats.value = await getDashboardStats();
  orders.value = await getOrders();
  productions.value = await getProductions();
  qualities.value = await getQualities();
});

const relationChain = [
  { title: '订单管理', desc: '销售订单是起点，决定客户、交期、技术要求', path: '/orders/input' },
  { title: '订单计划', desc: '把订单转成计划单，安排排产方式与节奏', path: '/order-plan' },
  { title: '生产管理', desc: '计划下发后形成生产工单，绑定型号、工艺、功能方案', path: '/production' },
  { title: '质量管理', desc: '生产过程中的异常回溯到工单、订单和产品型号', path: '/quality' },
  { title: '报表/基础资料', desc: '基础资料支撑执行，报表对执行结果做汇总', path: '/reports' }
];
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-4 gap-4">
      <StatCard v-for="item in stats" :key="item.title" :title="item.title" :value="item.value" :trend="item.trend" />
    </div>

    <PagePanel title="业务主链" extra="模块独立，但数据关联">
      <div class="grid grid-cols-5 gap-4">
        <div v-for="item in relationChain" :key="item.title" class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div class="text-base font-semibold text-slate-800">{{ item.title }}</div>
          <div class="mt-2 min-h-[66px] text-sm leading-6 text-slate-500">{{ item.desc }}</div>
          <el-button class="mt-3" type="primary" plain @click="router.push(item.path)">进入模块</el-button>
        </div>
      </div>
    </PagePanel>

    <div class="grid grid-cols-2 gap-4">
      <PagePanel title="最新订单" extra="Order → Plan → Production">
        <el-table :data="orders" stripe>
          <el-table-column prop="orderNo" label="订单编号" min-width="140" />
          <el-table-column prop="relatedPlanNo" label="计划单号" min-width="140" />
          <el-table-column prop="relatedProduceOrderNo" label="生产工单" min-width="140" />
          <el-table-column prop="customerName" label="客户" min-width="120" />
          <el-table-column label="状态" min-width="100"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
        </el-table>
      </PagePanel>

      <PagePanel title="最新生产工单" extra="Production ↔ Quality">
        <el-table :data="productions" stripe>
          <el-table-column prop="produceOrderName" label="工单号" min-width="150" />
          <el-table-column prop="orderNo" label="来源订单" min-width="140" />
          <el-table-column prop="relatedPlanNo" label="来源计划" min-width="140" />
          <el-table-column prop="relatedQualityCount" label="关联异常数" min-width="110" />
          <el-table-column label="状态" min-width="100"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
        </el-table>
      </PagePanel>
    </div>

    <PagePanel title="最新质量异常" extra="异常可回溯到订单与工单">
      <el-table :data="qualities" stripe>
        <el-table-column prop="issueCode" label="问题单号" min-width="140" />
        <el-table-column prop="orderNo" label="订单编号" min-width="140" />
        <el-table-column prop="produceOrderName" label="生产工单" min-width="150" />
        <el-table-column prop="productModel" label="产品型号" min-width="120" />
        <el-table-column prop="causeType" label="原因分类" min-width="120" />
        <el-table-column label="状态" min-width="100"><template #default="scope"><el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag></template></el-table-column>
      </el-table>
    </PagePanel>
  </div>
</template>
