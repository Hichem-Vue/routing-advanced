import OverviewPage from '@/views/dashboard/OverviewPage.vue'
import ProfilePage from '@/views/dashboard/ProfilePage.vue'
import SettingsPage from '@/views/dashboard/SettingsPage.vue'
import DashboardLayout from '@/views/DashboardLayout.vue'
import LoginPage from '@/views/LoginPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: { requiresAuth: false },
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
      meta: { requiresAuth: false },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: { name: 'overview' },
        },
        {
          path: 'overview',
          name: 'overview',
          component: OverviewPage,
        },
        {
          path: 'profile',
          name: 'profile',
          component: ProfilePage,
        },
        {
          path: 'settings',
          name: 'settings',
          component: SettingsPage,
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
    },
  ],
})

router.beforeEach((to, from) => {
  if (to.meta.requiresAuth && !localStorage.getItem('user')) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (!to.meta.requiresAuth && localStorage.getItem('user')) {
    return { name: 'overview' }
  }
})

export default router
