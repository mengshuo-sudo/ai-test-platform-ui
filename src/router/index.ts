
import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import PersonalCenter from '../views/PersonalCenter.vue'
import LoginView from '../views/LoginView.vue'
import ProjectListView from '../views/ProjectListView.vue'
import ModuleManagementView from '../views/ModuleManagementView.vue'
import ProjectCreateView from '../views/ProjectCreateView.vue'
import ProjectEditView from '../views/ProjectEditView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardView
        },
        {
          path: 'account/settings',
          name: 'personal-center',
          component: PersonalCenter
        },
        {
          path: 'projects',
          name: 'project-list',
          component: ProjectListView
        },
        {
          path: 'modules',
          name: 'module-management',
          component: ModuleManagementView
        },
        {
          path: 'projects/create',
          name: 'project-create',
          component: ProjectCreateView
        },
        {
          path: 'projects/edit/:id',
          name: 'project-edit',
          component: ProjectEditView
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    }
  ]
})

export default router;
