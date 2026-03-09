<template>
  <a-card title="新建项目">
    <a-form :model="formState" layout="vertical">
      <a-form-item label="项目名称">
        <a-input v-model:value="formState.name" />
      </a-form-item>
      <a-form-item label="项目描述">
        <a-textarea v-model:value="formState.description" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="onSubmit">创建</a-button>
        <a-button style="margin-left: 10px" @click="onCancel">取消</a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const formState = reactive({
  name: '',
  description: '',
});

const onSubmit = () => {
  console.log('submit!', formState);
  // 在实际应用中，这里会调用API
  // 成功后跳转回列表页
  router.push('/projects');
};

const onCancel = () => {
  router.push('/projects');
};
</script>
