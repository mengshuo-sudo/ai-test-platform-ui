<template>
  <a-layout style="min-height: 100vh;">
    <a-layout-sider v-model:collapsed="collapsed" collapsible theme="dark">
      <div class="logo">
        <robot-outlined :style="{ fontSize: '24px', color: '#fff' }"/>
        <h1 v-if="!collapsed">AI测试系统</h1>
      </div>
      <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline">
        <a-menu-item key="/">
          <router-link to="/">
            <home-outlined />
            <span>首页</span>
          </router-link>
        </a-menu-item>
        <a-sub-menu key="sub1">
          <template #title>
            <span><project-outlined /><span>项目管理</span></span>
          </template>
          <a-menu-item key="/projects">
            <router-link to="/projects">项目列表</router-link>
          </a-menu-item>
          <a-menu-item key="/modules">
            <router-link to="/modules">模块管理</router-link>
          </a-menu-item>
        </a-sub-menu>
        <a-menu-item key="/account/settings">
            <router-link to="/account/settings">
                <setting-outlined />
                <span>个人中心</span>
            </router-link>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="background: #fff; padding: 0 24px; display: flex; justify-content: space-between; align-items: center;">
        <div></div>
        <div>
            <a-dropdown>
                <a class="ant-dropdown-link" @click.prevent>
                    <a-avatar style="margin-right: 8px;"><template #icon><UserOutlined /></template></a-avatar>
                    <span>管理员</span>
                </a>
                <template #overlay>
                    <a-menu @click="handleMenuClick">
                        <a-menu-item key="account-settings">
                            <router-link to="/account/settings">个人中心</router-link>
                        </a-menu-item>
                        <a-menu-item key="logout">退出登录</a-menu-item>
                    </a-menu>
                </template>
            </a-dropdown>
        </div>
      </a-layout-header>
      <a-layout-content style="margin: 16px; padding: 24px; background: #fff;">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { HomeOutlined, ProjectOutlined, SettingOutlined, UserOutlined, RobotOutlined } from '@ant-design/icons-vue';

const collapsed = ref<boolean>(false);
const selectedKeys = ref<string[]>(['/']);
const route = useRoute();
const router = useRouter();

watch(route, () => {
    selectedKeys.value = [route.path];
});

const handleMenuClick = ({ key }: { key: string }) => {
  if (key === 'logout') {
    router.push('/login');
  }
};

</script>

<style scoped>
.logo {
  height: 32px; margin: 16px; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.logo h1 {
  color: white; font-size: 16px; margin: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
</style>
