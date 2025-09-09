import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import CVDatabase from '../views/CVDatabase.vue'
import JDEvaluation from '../views/JDEvaluation.vue'
import Reports from '../views/Reports.vue'
import CVAnalysis from '../views/CVAnalysis.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/cv-analysis',
    name: 'CVAnalysis',
    component: CVAnalysis
  },
  {
    path: '/cv-database',
    name: 'CVDatabase',
    component: CVDatabase
  },
  {
    path: '/jd-evaluation',
    name: 'JDEvaluation',
    component: JDEvaluation
  },
  {
    path: '/reports',
    name: 'Reports',
    component: Reports
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

