<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <img src="/logo-placeholder.svg" alt="logo" class="logo-img" />
        <h2>AI智能测试系统</h2>
        <p>接口测试管理平台</p>
      </div>

      <div class="tab-switcher">
        <a :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">登录</a>
        <a :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">注册</a>
      </div>

      <!-- 登录表单 -->
      <a-form
        v-if="activeTab === 'login'"
        :model="loginForm"
        @finish="onLoginFinish"
        class="login-form"
      >
        <a-form-item name="username" :rules="[{ required: true, message: '请输入用户名!' }]">
          <a-input v-model:value="loginForm.username" placeholder="用户名" size="large">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item name="password" :rules="[{ required: true, message: '请输入密码!' }]">
          <a-input-password v-model:value="loginForm.password" placeholder="密码" size="large">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" block size="large" class="submit-btn">登录</a-button>
        </a-form-item>
      </a-form>

      <!-- 注册表单 -->
      <a-form
        v-if="activeTab === 'register'"
        :model="registerForm"
        @finish="onRegisterFinish"
        class="login-form"
      >
        <a-form-item name="username" :rules="[{ required: true, message: '请输入用户名!' }]">
          <a-input v-model:value="registerForm.username" placeholder="用户名" size="large">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item name="email" :rules="[{ required: true, type: 'email', message: '请输入有效的邮箱地址!' }]">
          <a-input v-model:value="registerForm.email" placeholder="邮箱" size="large">
            <template #prefix><MailOutlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item name="password" :rules="[{ required: true, min: 8, message: '密码至少为8位!' }]">
          <a-input-password v-model:value="registerForm.password" placeholder="设置密码" size="large">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item name="confirmPassword" :rules="[{ required: true, message: '请再次输入密码!' }]">
          <a-input-password v-model:value="registerForm.confirmPassword" placeholder="确认密码" size="large">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" block size="large" class="submit-btn">注册</a-button>
        </a-form-item>
      </a-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons-vue';

const activeTab = ref('login');

const loginForm = reactive({ username: '', password: '' });
const registerForm = reactive({ username: '', email: '', password: '', confirmPassword: '' });

const onLoginFinish = (values: any) => console.log('Login:', values);
const onRegisterFinish = (values: any) => console.log('Register:', values);
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  padding: 40px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.login-header .logo-img {
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
}

.login-header h2 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
}

.login-header p {
  color: #999;
  margin-bottom: 30px;
}

.tab-switcher {
  margin-bottom: 30px;
}

.tab-switcher a {
  margin: 0 15px;
  font-size: 16px;
  color: #999;
  text-decoration: none;
  padding-bottom: 5px;
  transition: all 0.3s ease;
}

.tab-switcher a.active {
  color: #667eea;
  border-bottom: 2px solid #667eea;
}

.login-form .ant-form-item {
  margin-bottom: 20px;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  height: 50px !important;
  font-size: 16px;
}
</style>
