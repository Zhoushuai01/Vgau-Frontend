import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/register.vue'
import ForgotPassword from '../views/ForgotPassword.vue'
import AccountSettings from '../views/AccountSettings.vue'
import KYCVerification from '../views/KYCVerification.vue'
import Home from '../components/Home.vue'
import Dashboard from '../components/Dashboard.vue'
import TwoFactorAuthDemo from '../components/TwoFactorAuthDemo.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: 'VeriGold-登录'
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      title: 'VeriGold-注册'
    }
  },

  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPassword,
    meta: {
      title: 'VeriGold-忘记密码'
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: 'VeriGold-交易'
    }
  },
  {
    path: '/account-settings',
    name: 'AccountSettings',
    component: AccountSettings,
    meta: {
      title: 'VeriGold-账户设置'
    }
  },
  {
    path: '/kyc-verification',
    name: 'KYCVerification',
    component: KYCVerification,
    meta: {
      title: 'VeriGold-KYC验证'
    }
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: {
      title: 'VeriGold-首页'
    }
  },
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/twofa-demo',
    name: 'TwoFactorAuthDemo',
    component: TwoFactorAuthDemo,
    meta: {
      title: 'VGAU 2FA 验证演示'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：设置页面标题和防止直接访问特定页面
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  } else {
    document.title = 'VeriGold'
  }

  // 原有路由守卫逻辑
  if (to.path === '/forgot-password') {
    if (from.path === '/' || from.name === 'Login') {
      next()
    } else {
      next('/')
    }
  } else {
    next()
  }
})

export default router
