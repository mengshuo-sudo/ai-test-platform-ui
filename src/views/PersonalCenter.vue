<template>
  <div class="personal-center-container">
    <a-row :gutter="[16, 16]">
      <!-- 基本设置 -->
      <a-col :span="12">
        <a-card title="基本设置" :bordered="false">
          <a-form :model="basicInfoForm" layout="vertical">
            <a-form-item label="头像">
              <a-avatar :size="80" src="/path/to/avatar.png" />
              <a-button type="link" class="change-avatar-btn">更换头像</a-button>
            </a-form-item>
            <a-form-item label="用户名">
              <a-input v-model:value="basicInfoForm.username" readonly />
            </a-form-item>
            <a-form-item label="昵称">
              <a-input v-model:value="basicInfoForm.nickname" />
            </a-form-item>
            <a-form-item label="邮箱">
              <a-input v-model:value="basicInfoForm.email" readonly />
            </a-form-item>
            <a-form-item label="注册时间">
              <a-input v-model:value="basicInfoForm.registeredAt" readonly />
            </a-form-item>
            <a-form-item>
              <a-button type="primary">保存修改</a-button>
            </a-form-item>
          </a-form>
        </a-card>
      </a-col>

      <!-- 安全设置 -->
      <a-col :span="12">
        <a-card title="安全设置" :bordered="false">
          <a-alert message="定期修改密码可提升账号安全性。" type="info" show-icon style="margin-bottom: 24px;" />
          <a-form :model="securityForm" layout="vertical">
            <a-form-item label="原密码">
              <a-input-password v-model:value="securityForm.oldPassword" placeholder="请输入当前使用的密码" />
            </a-form-item>
            <a-form-item label="新密码">
              <a-input-password v-model:value="securityForm.newPassword" placeholder="至少8位，包含大小写字母和数字" />
            </a-form-item>
            <a-form-item label="确认新密码">
              <a-input-password v-model:value="securityForm.confirmPassword" placeholder="请再次输入新密码" />
            </a-form-item>
            <a-form-item>
              <a-button type="primary">修改密码</a-button>
            </a-form-item>
          </a-form>
        </a-card>
      </a-col>

      <!-- API 密钥管理 -->
      <a-col :span="24">
        <a-card title="API 密钥管理" :bordered="false">
            <template #extra>
                <a-button type="primary" @click="showNewKeyModal">生成新密钥</a-button>
            </template>
          <p class="api-key-description">API密钥允许外部程序访问并操作您的数据。请妥善保管这些密钥，不要将其泄露给他人或直接硬编码在客户端代码中。</p>
          <a-table :columns="apiKeyColumns" :data-source="apiKeyData" :pagination="false">
            <template #bodyCell="{ column, text }">
                <template v-if="column.key === 'action'">
                    <a-button type="link" danger>删除</a-button>
                </template>
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

// 基本设置表单数据
const basicInfoForm = reactive({
  username: 'admin_user',
  nickname: 'Admin User',
  email: 'admin@example.com',
  registeredAt: '2023-01-01 10:00:00',
});

// 安全设置表单数据
const securityForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

// API密钥表格列定义
const apiKeyColumns = [
  { title: '名称', dataIndex: 'name', key: 'name' },
  { title: '密钥前缀', dataIndex: 'prefix', key: 'prefix' },
  { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
  { title: '上次使用', dataIndex: 'lastUsed', key: 'lastUsed' },
  { title: '操作', key: 'action' },
];

// API密钥表格模拟数据
const apiKeyData = ref([
  {
    key: '1',
    name: 'Development Token',
    prefix: 'sk-aBcD...wxyz',
    createdAt: '2023-10-01 12:00:00',
    lastUsed: '2023-10-24 15:30:00',
  },
  {
    key: '2',
    name: 'Production Token',
    prefix: 'sk-pRod...1234',
    createdAt: '2023-09-15 09:20:00',
    lastUsed: '-',
  },
]);

const showNewKeyModal = () => {
    // 在这里处理生成新密钥的弹窗逻辑
    console.log('Show new key modal');
}

</script>

<style scoped>
.personal-center-container {
  padding: 24px;
  background-color: #f0f2f5;
}

.change-avatar-btn {
    margin-left: 16px;
}

.api-key-description {
    margin-bottom: 16px;
    color: rgba(0, 0, 0, 0.45);
}
</style>
