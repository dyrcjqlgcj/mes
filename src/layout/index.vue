<script setup lang="ts">
import { Fold, Expand, ArrowDown } from '@element-plus/icons-vue';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMenuStore } from '@/store/modules/menu';
import { useAppStore } from '@/store/modules/app';
import { useUserStore } from '@/store/modules/user';

const route = useRoute();
const router = useRouter();
const menuStore = useMenuStore();
const appStore = useAppStore();
const userStore = useUserStore();

const isCollapse = computed(() => !appStore.sidebarOpened);
const activeMenu = computed(() => route.path);

const handleSelect = (path: string) => router.push(path);
const logout = () => {
  userStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="flex min-h-screen bg-slate-100">
    <aside
      class="bg-slate-950 text-white shadow-2xl transition-all duration-300"
      :class="isCollapse ? 'w-[72px]' : 'w-[248px]'"
    >
      <div class="border-b border-white/10 px-4 py-5">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 font-bold">MES</div>
          <div v-show="!isCollapse" class="min-w-0">
            <div class="truncate text-base font-semibold">MES 生产管理系统</div>
            <div class="truncate text-xs text-slate-400">基于 vue_mes 参考模版裁剪</div>
          </div>
        </div>
      </div>
      <div class="px-2 py-3">
        <el-menu
          :default-active="activeMenu"
          :collapse="isCollapse"
          background-color="#020617"
          text-color="#cbd5e1"
          active-text-color="#ffffff"
          unique-opened
          @select="handleSelect"
        >
          <template v-for="item in menuStore.menus" :key="item.path">
            <el-sub-menu v-if="item.children?.length" :index="item.path">
              <template #title>
                <el-icon><component :is="item.icon" /></el-icon>
                <span>{{ item.title }}</span>
              </template>
              <el-menu-item v-for="child in item.children" :key="child.path" :index="child.path">
                <el-icon><component :is="child.icon" /></el-icon>
                <span>{{ child.title }}</span>
              </el-menu-item>
            </el-sub-menu>
            <el-menu-item v-else :index="item.path">
              <el-icon><component :is="item.icon" /></el-icon>
              <span>{{ item.title }}</span>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
    </aside>

    <section class="flex min-w-0 flex-1 flex-col">
      <header class="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-6">
        <div class="flex items-center gap-4">
          <el-button circle @click="appStore.toggleSidebar()">
            <el-icon><component :is="isCollapse ? Expand : Fold" /></el-icon>
          </el-button>
          <div>
            <div class="page-title">{{ route.meta.title }}</div>
            <div class="page-subtitle">登录页 + 折叠菜单 + 旧 MES 业务模块骨架</div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <el-input placeholder="搜索模块 / 订单 / 工单" style="width: 260px" />
          <el-dropdown>
            <div class="flex cursor-pointer items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
              <el-avatar :size="30">{{ userStore.username.slice(0, 1).toUpperCase() }}</el-avatar>
              <span>{{ userStore.username }}</span>
              <el-icon><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>
      <main class="flex-1 p-6">
        <RouterView />
      </main>
    </section>
  </div>
</template>
