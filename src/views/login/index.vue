<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { useUserStore } from '@/store/modules/user';

const router = useRouter();
const userStore = useUserStore();
const formRef = ref<FormInstance>();
const loading = ref(false);
const form = reactive({ username: 'admin', password: '123456' });
const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const onSubmit = async () => {
  await formRef.value?.validate();
  loading.value = true;
  try {
    userStore.login(form.username, form.password);
    ElMessage.success('登录成功');
    router.push('/dashboard');
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="flex min-h-screen bg-[radial-gradient(circle_at_top_left,_#3b82f6,_#0f172a_60%)]">
    <div class="m-auto grid w-[1120px] grid-cols-2 overflow-hidden rounded-[28px] bg-white shadow-2xl">
      <div class="flex flex-col justify-between bg-slate-950 p-12 text-white">
        <div>
          <div class="mb-6 inline-flex rounded-full bg-blue-500/20 px-4 py-1 text-sm text-blue-200">MES · 生产管理系统</div>
          <h1 class="text-4xl font-bold leading-tight">基于 vue_mes 模版裁剪的轻量化 MES 后台</h1>
          <p class="mt-4 text-slate-300">保留登录、折叠菜单、后台布局和表格能力，去掉演示型花活，先服务旧 MES 页面迁移。</p>
        </div>
        <div class="grid grid-cols-2 gap-4 text-sm text-slate-300">
          <div class="rounded-2xl border border-white/10 bg-white/5 p-4"><div class="text-slate-400">订单模块</div><div class="mt-2 text-lg font-semibold text-white">ProOrderMg</div></div>
          <div class="rounded-2xl border border-white/10 bg-white/5 p-4"><div class="text-slate-400">生产模块</div><div class="mt-2 text-lg font-semibold text-white">ProProduceMg</div></div>
          <div class="rounded-2xl border border-white/10 bg-white/5 p-4"><div class="text-slate-400">质量模块</div><div class="mt-2 text-lg font-semibold text-white">ProQualityMg</div></div>
          <div class="rounded-2xl border border-white/10 bg-white/5 p-4"><div class="text-slate-400">系统模块</div><div class="mt-2 text-lg font-semibold text-white">ProSysMg</div></div>
        </div>
      </div>
      <div class="flex items-center justify-center bg-slate-50 p-12">
        <div class="w-full max-w-[420px]">
          <div class="mb-8">
            <div class="text-3xl font-bold text-slate-800">欢迎登录</div>
            <div class="mt-2 text-slate-500">默认调试账号：admin / 123456</div>
          </div>
          <el-form ref="formRef" :model="form" :rules="rules" size="large">
            <el-form-item prop="username">
              <el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" />
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="form.password" type="password" show-password placeholder="密码" :prefix-icon="Lock" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" class="w-full" :loading="loading" @click="onSubmit">登录系统</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>
