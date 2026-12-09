<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { currentMonthLabel, transactions } from './data'

const route = useRoute()
const pageTitle = computed(() => ({
  dashboard: 'Your money, at a glance',
  transactions: 'Every little thing',
  budgets: 'Room for what matters'
}[route.name] || 'Your money, at a glance'))
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <RouterLink class="brand" to="/" aria-label="Pocket home">
        <span class="brand-mark">p.</span>
        <span>pocket<span class="brand-period">.</span></span>
      </RouterLink>

      <div class="nav-label">YOUR SPACE</div>
      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink to="/" class="nav-link" active-class="active" exact-active-class="active">
          <span class="nav-icon">⌂</span><span>Overview</span>
        </RouterLink>
        <RouterLink to="/transactions" class="nav-link" active-class="active">
          <span class="nav-icon">⇄</span><span>Transactions</span>
          <span class="nav-count">{{ transactions.length }}</span>
        </RouterLink>
        <RouterLink to="/budgets" class="nav-link" active-class="active">
          <span class="nav-icon">◷</span><span>Budgets</span>
        </RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <div class="tip-card">
          <div class="tip-sparkle">✳</div>
          <p class="tip-title">Little steps add up.</p>
          <p class="tip-copy">You’re doing great at keeping your finances in focus.</p>
          <div class="tip-dots"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="profile">
          <div class="avatar">J</div>
          <div class="profile-copy"><strong>Jamie Parker</strong><span>Personal account</span></div>
          <span class="profile-more">···</span>
        </div>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumb"><span>My finances</span><span class="crumb-slash">/</span><strong>{{ pageTitle }}</strong></div>
        <div class="topbar-actions">
          <button class="icon-button" aria-label="Notifications">♧<span class="notification-dot"></span></button>
          <div class="topbar-date"><span class="date-dot"></span> {{ currentMonthLabel }}</div>
        </div>
      </header>
      <div class="page-content"><RouterView /></div>
    </main>
  </div>
</template>
