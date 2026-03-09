<template>
  <div class="dashboard-container">
    <!-- 欢迎语 -->
    <div class="welcome-header">
      <h2>欢迎使用AI智能测试系统 👋</h2>
      <p>一站式接口测试管理解决方案</p>
    </div>

    <!-- 顶部统计卡片 -->
    <a-row :gutter="[16, 16]">
        <a-col :span="6" v-for="stat in stats" :key="stat.title">
            <a-card class="stat-card" :style="{ background: stat.gradient }">
                <div class="stat-content">
                    <div class="stat-icon"><component :is="stat.icon" /></div>
                    <div class="stat-info">
                        <div class="stat-value">{{ stat.value }}</div>
                        <div class="stat-title">{{ stat.title }}</div>
                    </div>
                </div>
                <div class="stat-extra">{{ stat.extra }}</div>
            </a-card>
        </a-col>
    </a-row>

    <!-- 中部图表 -->
    <a-row :gutter="[16, 16]" class="main-charts-row">
      <a-col :span="16">
        <a-card title="测试用例趋势">
          <div ref="trendChart" style="height: 300px;"></div>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="项目分布">
          <div ref="distChart" style="height: 300px;"></div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 底部卡片 -->
    <a-row :gutter="[16, 16]" class="bottom-cards-row">
      <a-col :span="8">
        <a-card title="每日测试执行">
          <div ref="dailyChart" style="height: 300px;"></div>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="接口健康状态" class="health-card">
          <div v-for="item in healthStatus" :key="item.name" class="health-item">
            <div class="health-item-info">
                <a-badge :color="item.color" />
                <span>{{ item.name }}</span>
            </div>
            <span>{{ item.value }}</span>
          </div>
        </a-card>
        <a-row :gutter="16" style="margin-top: 16px;">
            <a-col :span="12">
                <a-card><a-statistic title="正常率" value="91.1%" :value-style="{ color: '#3f8600' }" /></a-card>
            </a-col>
            <a-col :span="12">
                <a-card><a-statistic title="平均响应" value="245ms" /></a-card>
            </a-col>
        </a-row>
      </a-col>
      <a-col :span="8">
        <a-card title="最近项目">
            <a-list item-layout="horizontal" :data-source="recentProjects">
                <template #renderItem="{ item }">
                    <a-list-item>
                        <a-list-item-meta>
                            <template #avatar>
                                <a-avatar :style="{ backgroundColor: item.avatarColor, verticalAlign: 'middle' }">{{ item.avatar }}</a-avatar>
                            </template>
                            <template #title><a>{{ item.name }}</a></template>
                            <template #description>{{ item.desc }}</template>
                        </a-list-item-meta>
                        <div class="project-progress">
                            <span>{{ item.date }}</span>
                            <a-progress :percent="item.progress" size="small" :stroke-color="item.progressColor" />
                        </div>
                    </a-list-item>
                </template>
            </a-list>
        </a-card>
      </a-col>
    </a-row>

    <!-- 待处理任务 -->
    <a-row style="margin-top: 16px;">
        <a-col :span="24">
            <a-card title="待处理任务">
                <a-list :data-source="pendingTasks">
                    <template #renderItem="{ item }">
                        <a-list-item>
                            <a-list-item-meta :title="item.title" />
                            <div class="task-status">
                                <a-progress :percent="item.progress" size="small" :status="item.status === '进行中' ? 'active' : (item.status === '已完成' ? 'success' : 'normal')" />
                                <a-button :type="item.status === '进行中' ? 'primary' : 'default'" size="small" ghost>{{ item.status }}</a-button>
                            </div>
                        </a-list-item>
                    </template>
                </a-list>
            </a-card>
        </a-col>
    </a-row>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, shallowRef } from 'vue';
import * as echarts from 'echarts';
import { ProjectOutlined, ApiOutlined, FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons-vue';

// --- Refs for Chart Elements ---
const trendChart = ref<HTMLElement | null>(null);
const distChart = ref<HTMLElement | null>(null);
const dailyChart = ref<HTMLElement | null>(null);

// --- Mock Data ---
const stats = shallowRef([
    { title: '项目总数', value: '12', extra: '本月新增 +3', icon: ProjectOutlined, gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)' },
    { title: '接口总数', value: '258', extra: '本周新增 +15', icon: ApiOutlined, gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { title: '测试用例', value: '1,456', extra: '自动生成 1,128', icon: FileTextOutlined, gradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)' },
    { title: '通过率', value: '93.5%', extra: '较上周 +2.3%', icon: CheckCircleOutlined, gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
]);

const healthStatus = [
  { name: '正常', value: 235, color: '#52c41a' },
  { name: '异常', value: 12, color: '#f5222d' },
  { name: '待测试', value: 11, color: '#faad14' },
];

const recentProjects = [
    { name: '电商平台API', desc: '25个接口 · 通过率95%', date: '2026-03-08', progress: 95, avatar: 'E', avatarColor: '#722ed1', progressColor: '#52c41a' },
    { name: '用户管理系统', desc: '18个接口 · 通过率88%', date: '2026-03-07', progress: 88, avatar: 'U', avatarColor: '#13c2c2', progressColor: '#faad14' },
    { name: '支付网关接口', desc: '32个接口 · 通过率98%', date: '2026-03-06', progress: 98, avatar: 'P', avatarColor: '#f5222d', progressColor: '#52c41a' },
];

const pendingTasks = [
    { title: '订单接口测试用例生成', progress: 70, status: '进行中' },
    { title: '支付接口文档更新', progress: 0, status: '待开始' },
    { title: '用户接口依赖分析', progress: 100, status: '已完成' },
];

// --- ECharts Initialization ---
onMounted(() => {
  // ECharts instances...
  if (trendChart.value) {
    const chart = echarts.init(trendChart.value);
    chart.setOption({ tooltip: { trigger: 'axis' }, legend: { data: ['测试用例', '通过'] }, xAxis: { type: 'category', boundaryGap: false, data: ['03-02', '03-03', '03-04', '03-05', '03-06'] }, yAxis: { type: 'value' }, series: [{ name: '测试用例', type: 'line', areaStyle: {}, data: [820, 932, 901, 934, 1290] }, { name: '通过', type: 'line', areaStyle: {}, data: [720, 832, 801, 834, 1190] }] });
  }
  if (distChart.value) {
    const chart = echarts.init(distChart.value);
    chart.setOption({ tooltip: { trigger: 'item' }, legend: { top: 'bottom' }, series: [{ type: 'pie', radius: ['40%', '70%'], avoidLabelOverlap: false, label: { show: false, position: 'center' }, emphasis: { label: { show: true, fontSize: '20', fontWeight: 'bold' } }, labelLine: { show: false }, data: [{ value: 45, name: '电商平台' }, { value: 25, name: '用户管理' }, { value: 20, name: '支付网关' }, { value: 10, name: '其他' }] }] });
  }
  if (dailyChart.value) {
      const chart = echarts.init(dailyChart.value);
      chart.setOption({ xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] }, yAxis: { type: 'value' }, series: [{ data: [120, 200, 150, 80, 70, 110, 130], type: 'bar', itemStyle: { color: '#667eea' } }] });
  }
});
</script>

<style scoped>
.dashboard-container { padding: 24px; }
.welcome-header { margin-bottom: 24px; }
.welcome-header h2 { font-size: 24px; font-weight: 600; }
.welcome-header p { color: #8c8c8c; }

.stat-card { color: white; border-radius: 12px; border: none; }
.stat-content { display: flex; align-items: center; justify-content: space-between; }
.stat-icon { font-size: 48px; opacity: 0.3; }
.stat-info { text-align: right; }
.stat-value { font-size: 30px; font-weight: bold; }
.stat-title { font-size: 14px; opacity: 0.9; }
.stat-extra { position: absolute; bottom: 12px; left: 16px; font-size: 12px; opacity: 0.9; }

.main-charts-row, .bottom-cards-row { margin-top: 24px; }

.health-card { height: 100%; }
.health-item { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.health-item-info { display: flex; align-items: center; gap: 8px; }

.project-progress { text-align: right; }
.project-progress span { font-size: 12px; color: #8c8c8c; }

.task-status { display: flex; align-items: center; gap: 16px; width: 200px; }
</style>
