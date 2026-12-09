import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import DashboardPage from './pages/DashboardPage.vue'
import TransactionsPage from './pages/TransactionsPage.vue'
import BudgetsPage from './pages/BudgetsPage.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardPage },
    { path: '/transactions', name: 'transactions', component: TransactionsPage },
    { path: '/budgets', name: 'budgets', component: BudgetsPage },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

createApp(App).use(router).mount('#app')
