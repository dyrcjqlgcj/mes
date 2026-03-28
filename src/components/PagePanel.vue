<script setup lang="ts">
withDefaults(defineProps<{ title: string; extra?: string }>(), { extra: '' });
</script>

<template>
  <div class="card-panel p-5">
    <div class="mb-4 flex items-center justify-between">
      <div class="text-lg font-semibold text-slate-800">{{ title }}</div>
      <div class="text-sm text-slate-400">{{ extra }}</div>
    </div>
    <slot />
  </div>
</template>
