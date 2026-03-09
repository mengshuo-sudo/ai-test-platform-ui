<template>
  <a-card :title="`编辑项目 - ${projectName}`">
    <a-form :model="formState" layout="vertical">
      <a-form-item label="项目名称">
        <a-input v-model:value="formState.name" />
      </a-form-item>
      <a-form-item label="项目描述">
        <a-textarea v-model:value="formState.description" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="onSubmit">保存</a-button>
        <a-button style="margin-left: 10px" @click="onCancel">取消</a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const projectId = route.params.id;
const projectName = ref('');

const formState = reactive({
  name: '',
  description: '',
});

onMounted(() => {
  // 在实际应用中，这里会根据projectId调用API获取项目详情
  console.log(`获取ID为 ${projectId} 的项目数据`);
  // 模拟获取数据
  const mockData = {
    name: `项目 ${projectId}`,
    description: `这是项目 ${projectId} 的描述信息。`,
  };
  formState.name = mockData.name;
  formState.description = mockData.description;
  projectName.value = mockData.name;
});

const onSubmit = () => {
  console.log('submit!', formState);
  router.push('/projects');
};

const onCancel = () => {
  router.push('/projects');
};
</script>
