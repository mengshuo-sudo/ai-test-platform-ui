<template>
  <a-card>
    <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
      <a-input-search placeholder="搜索项目" style="width: 300px;" />
      <router-link to="/projects/create">
        <a-button type="primary">新建项目</a-button>
      </router-link>
    </div>
    <a-table :columns="columns" :data-source="data" row-key="id">
      <template #action="{ record }">
        <span>
          <router-link :to="`/projects/edit/${record.id}`">编辑</router-link>
          <a-divider type="vertical" />
          <a-popconfirm title="确定删除吗?" @confirm="() => {}">
            <a>删除</a>
          </a-popconfirm>
        </span>
      </template>
    </a-table>
  </a-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const columns = [
  {
    title: '项目名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '项目描述',
    dataIndex: 'description',
    key: 'description',
  },
  {
    title: '负责人',
    dataIndex: 'owner',
    key: 'owner',
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: '操作',
    key: 'action',
    slots: { customRender: 'action' },
  },
];

const data = ref([
  {
    id: '1',
    name: 'AI智能测试平台',
    description: '一个基于AI的自动化测试平台',
    owner: '管理员',
    createdAt: '2023-01-01 10:00:00',
  },
  {
    id: '2',
    name: '电商后台管理系统',
    description: '用于管理电商业务的后台系统',
    owner: '管理员',
    createdAt: '2023-02-15 14:30:00',
  },
]);
</script>

<style scoped>
</style>
