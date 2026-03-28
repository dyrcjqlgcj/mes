# MES 生产管理系统

一个基于 **Vue 3 + Vite + TypeScript + Element Plus + Pinia + TailwindCSS** 的前端版 MES 管理后台。

当前版本以 `C:\Users\ThinkPad\vue_mes` 为参考模版做轻量化裁剪，保留了后台系统真正需要的核心能力，去掉了大量演示型页面和无关功能，方便后续按旧 MES 系统逐步迁移。

## 当前已完成

- 登录页
- 左侧折叠菜单
- 顶部导航栏
- 首页看板
- 订单管理
- 订单计划管理
- 生产管理
- 产品型号管理
- 车间管理
- 质量管理
- 报表中心
- 公告与通知
- 基础资料
- 系统管理

## 技术栈

- Vue 3
- Vite
- TypeScript
- Element Plus
- Pinia
- TailwindCSS
- Axios
- ESM

## 目录结构

```text
src
├─ api                 # 接口与 mock 数据
├─ assets              # 样式与静态资源
├─ components          # 通用组件
├─ layout              # 主体布局
├─ router              # 路由模块
├─ store               # Pinia 状态管理
├─ types               # 类型定义
├─ utils               # 请求、状态映射等工具
└─ views               # 业务页面
```

## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

## 当前说明

- 当前接口层主要使用 mock 数据，便于页面联调和结构搭建
- 后续可逐步替换为真实后端 API
- 页面模块命名已尽量对应旧 MES 系统模块，方便迁移对照

## 下一步建议

1. 优先细化订单管理、生产管理、质量管理三大核心页面
2. 将 `src/api/mes.ts` 拆分为按模块组织的接口文件
3. 接入真实登录、权限、菜单接口
4. 增加分页、弹窗明细、导出、字典数据联动
