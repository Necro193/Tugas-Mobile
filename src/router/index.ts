import { createRouter, createWebHistory } from '@ionic/vue-router'
import { RouteRecordRaw } from 'vue-router'
import TabsPage from '../views/TabsPage.vue'

const routes: Array<RouteRecordRaw> = [

  // Default → pindah ke login
  {
    path: '/',
    redirect: '/login'
  },

  // LOGIN (standalone, tidak di dalam Tabs)
  {
    path: '/login',
    component: () => import('@/views/loginpage.vue')
  },

  // ==========================
  // TABS (protected routes)
  // ==========================
  {
    path: '/tabs/',
    component: TabsPage,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/tabs/tab1'
      },
      {
        path: 'tab1',
        component: () => import('@/views/Tab1Page.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'tab2',
        component: () => import('@/views/Tab2Page.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'create',
        component: () => import('@/views/CreatePage.vue'),
        meta: { requiresAuth: true }
      },
      {
          path: 'edit/:id',   // TANPA SLASH AWAL!!
         name: 'EditPage',
          component: () => import('@/views/EditPage.vue'),
          meta: { requiresAuth: true }
      },
      {
        path: 'delete/:id',
        component: () => import('@/views/DeletePage.vue'),
        meta: { requiresAuth: true }
      }
    ]
  },

  // Jika URL tidak ada → redirect ke login
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})


// ======================================================
// 🔐 ROUTE GUARD (Cek apakah sudah login)
// ======================================================
router.beforeEach((to, from, next) => {

  const isAuthenticated = localStorage.getItem('user') !== null

  // Jika route butuh login dan user belum login
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  
  // Jika user sudah login tapi mau ke login page lagi
  } else if (to.path === '/login' && isAuthenticated) {
    next('/tabs/tab1')
  
  // Lanjut ke halaman yang dituju
  } else {
    next()
  }
})

export default router
