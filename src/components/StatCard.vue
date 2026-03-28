<script setup lang="ts">
defineProps<{ title: string; value: string | number; trend: string }>();
</script>

<template>
  <div class="card-panel p-5">
    <div class="text-sm text-slate-500">{{ title }}</div>
    <div class="mt-3 text-3xl font-bold text-slate-800">{{ value }}</div>
    <div class="mt-3 text-sm text-blue-600">{{ trend }}</div>
  </div>
</template>
