# MES 生产管理系统 - 架构说明

## 一、当前定位

这是一个 **前端版 MES 管理后台骨架**，基于 `vue_mes` 参考模版裁剪而来。

目标不是保留一堆演示页，而是：

- 保留后台系统真正需要的布局能力
- 对齐旧 MES 的功能模块
- 先用 mock 数据把页面结构跑通
- 后续再逐步接真实接口

---

## 二、项目主结构

```text
src
├─ api                 # 数据入口（当前主要是 mock）
├─ assets              # 全局样式
├─ components          # 通用展示组件
├─ layout              # 系统主框架：侧栏、头部、内容区
├─ router              # 路由配置
├─ store               # Pinia 状态管理
├─ types               # TypeScript 类型定义
├─ utils               # 工具函数
└─ views               # 业务页面
```

---

## 三、主要文件说明

### 1. `src/main.ts`
项目入口。
负责挂载：
- Vue App
- Pinia
- Vue Router
- Element Plus
- 全局样式

### 2. `src/App.vue`
最外层壳子。
当前非常薄，只负责渲染路由页面。

### 3. `src/layout/index.vue`
后台主框架页面。
负责：
- 左侧菜单
- 菜单折叠/展开
- 顶部栏
- 用户下拉
- 主体内容区域

### 4. `src/router/index.ts`
路由主入口。
负责：
- 注册登录页和业务页
- 登录拦截
- 页面标题设置

### 5. `src/router/modules.ts`
**合并后的业务路由定义文件**。
之前拆成多个小文件，现在合成一个，减少碎片。
主要包含：
- 首页看板
- 业务管理
- 质量与报表
- 基础与系统

### 6. `src/store/modules/app.ts`
全局 UI 状态。
当前主要负责：
- 左侧菜单是否折叠

### 7. `src/store/modules/user.ts`
登录态状态管理。
当前主要负责：
- mock 登录
- token 存取
- 用户名保存
- 退出登录

### 8. `src/store/modules/menu.ts`
左侧菜单数据源。
负责：
- 菜单分组
- 菜单标题
- 菜单层级

### 9. `src/api/mes.ts`
当前系统的 **mock 数据入口**。
后续替换真实接口时，优先改这里。
现在里面包括：
- 订单
- 订单计划
- 生产工单
- 产品型号
- 车间
- 质量问题
- 报表
- 公告
- 基础资料
- 系统用户

### 10. `src/types/mes.ts`
所有业务页面共用的类型定义。
这样后面接真实接口时，字段改动更集中。

### 11. `src/views/*`
各业务页面。
一页对应一个主要模块，方便和旧 MES 对照迁移。

---

## 四、已经做过的文件删减 / 合并

这轮已经做了两件事：

### 已合并
- `src/router/modules/core.ts`
- `src/router/modules/business.ts`
- `src/router/modules/quality.ts`
- `src/router/modules/system.ts`

合并为：
- `src/router/modules.ts`

这样路由结构更集中，少一些碎文件。

### 建议删除（下一轮可继续）
当前还可以继续压缩，但我暂时没有激进删太多，怕你后面开发时反而不好扩展。
后续如果你想继续瘦身，可以考虑：

1. 把 `menu.ts` 改成从路由自动生成菜单
2. 把一些超简单页面抽成统一的 `CrudPage` 模板
3. 把 `api/mes.ts` 再拆成按模块接口文件（当真实接口开始接入时再拆更合理）

---

## 五、当前推荐开发顺序

建议先做这三块，因为最接近旧 MES 的核心业务：

1. 订单管理
2. 生产管理
3. 质量管理

等这三块稳定后，再补：
- 订单计划
- 产品型号
- 基础资料
- 系统管理

---

## 六、后续接真实接口怎么接

当前页面 → `src/api/mes.ts` → mock 数据

后续替换方式：

```ts
export const getOrders = async () => {
  return request.get('/mes/orders');
};
```

也就是：
- 页面层尽量不直接写请求细节
- 接口统一放在 `src/api`
- 页面只管展示和交互

---

## 七、当前你最该关注的文件

如果你要快速理解项目，先看这几个：

1. `src/layout/index.vue`
2. `src/router/index.ts`
3. `src/router/modules.ts`
4. `src/store/modules/menu.ts`
5. `src/api/mes.ts`
6. `src/views/orders/index.vue`
7. `src/views/production/index.vue`
8. `src/views/quality/index.vue`

这几个基本就能看懂系统怎么跑起来的。
