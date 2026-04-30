import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import shouye from '@/components/shouye.vue'
import llNursingLevel from '@/views/llNursingLevel.vue'
import llNursingProject from '@/views/llNursingProject.vue'
import llCustomerSettings from '@/views/llCustomerSettings.vue'
import llNursingRecords from '@/views/llNursingRecords.vue'
import Zuser from '@/views/Zuser.vue'
import Bedlayout from '@/views/bedlayout.vue'
import Bedmanagement from '@/views/bedmanagement.vue'
import customerlist from '@/views/customerlist.vue'
// 直接引入组件，不需要再包装 CheckInPage
import CheckInDialog from '../views/CheckInDialog.vue'
import Service from '@/views/Health/Service.vue'
import Attention from '@/views/Health/attention.vue'

import DailyCare from '@/views/DailyCare.vue'
import ServicecareRecords from '@/views/ServicecareRecords.vue'
import OutApplication from '@/views/OutApplication.vue'
import ReturnApplication from '@/views/ReturnApplication.vue'
import Checkout from '@/views/Checkout.vue'
import GoRegi from '@/views/GoRegi.vue'


const routes = [
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/',
    name: 'shouye',
    component: shouye,
    children: [
      {
        path: '/care-level',
        name: 'llNursingLevel',
        component: llNursingLevel
      },
      {
        path: '/care-items',
        name: 'llNursingProject',
        component: llNursingProject
      },
      {
        path: '/care-settings',
        name: 'llCustomerSettings',
        component: llCustomerSettings
      },
      {
        path: '/care-records',
        name: 'llNursingRecords',
        component: llNursingRecords
      },
      {
        path: '/user-maintenance',
        name: 'zuser',
        component: Zuser
      },
      {
        path: '/bed-layout',
        name: 'bedlayout',
        component: Bedlayout
      },
      {
        path: '/bed-management',
        name: 'bedmanagement',
        component: Bedmanagement
      },
      {
        path: '/customerlist',
        name: 'customerlist',
        component: customerlist
      },
      {
        path: '/check-in',
        name: 'CheckInDialog',
        component: CheckInDialog // 直接使用组件
      },
      {
        path: '/service-targets',
        name: 'service',
        component: Service
      },
      {
        path: '/service-focus',
        name: 'attention',
        component: Attention
      },
      {
        path: '/return-check',
        name: 'Checkout',
        component: Checkout
      },
      {
        path: '/check-out',
        name: 'GoRegi',
        component: GoRegi
      },{
        path:'/check-in',
        name:'CheckInDialog',
        component: CheckInDialog
      },
      
      // 健康管家护士

      {
        path:'/daily-care',
        name:'DailyCare',
        component: DailyCare
      },
      {
        path:'/service-care-records',
        name:'ServiceCareRecords',
        component: ServicecareRecords
      },
      {
        path:'/out-application',
        name:'OutApplication',
        component: OutApplication
      },
      {
        path:'/return-application',
        name:'ReturnApplication',
        component: ReturnApplication
      }


      
    ]
  }

]
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const publicPages = ['/login']
  const authRequired = !publicPages.includes(to.path)
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (authRequired && !isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router