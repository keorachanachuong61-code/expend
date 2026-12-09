<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { budgets, money, totalIncome, totalSpent, transactions } from '../data'

const recentTransactions = computed(() => transactions.value.slice(0, 5))
const remaining = computed(() => Math.max(totalIncome.value - totalSpent.value, 0))
const spentPercent = computed(() => totalIncome.value ? Math.min((totalSpent.value / totalIncome.value) * 100, 100) : 0)
const todayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())
const bars = [34, 48, 41, 63, 52, 74, 58, 68, 45, 80, 61, 93]
</script>

<template>
  <section class="page-heading">
    <div><p class="eyebrow">{{ todayLabel }} <span class="sun-icon">☀</span></p><h1>A little clarity<br class="mobile-break"> goes a long way<span class="heading-period">.</span></h1><p class="heading-subtitle">Here’s how your money is feeling this month.</p></div>
    <RouterLink class="button button-dark" to="/transactions"><span class="button-plus">＋</span> Add transaction</RouterLink>
  </section>

  <section class="summary-grid" aria-label="Monthly summary">
    <article class="summary-card balance-card">
      <div class="card-topline"><span class="card-label">LEFT TO SPEND</span><span class="card-icon pale">✳</span></div>
      <div class="summary-value">{{ money(remaining) }}</div>
      <div class="summary-foot"><span class="status-pill"><span>↗</span> Looking good</span><span>of {{ money(totalIncome) }} income</span></div>
      <div class="balance-progress"><span :style="{ width: `${100 - spentPercent}%` }"></span></div>
    </article>
    <article class="summary-card">
      <div class="card-topline"><span class="card-label">SPENT THIS MONTH</span><span class="card-icon blush">↘</span></div>
      <div class="summary-value">{{ money(totalSpent) }}</div>
      <div class="summary-foot"><span class="trend-note"><span>↘</span> 12% less</span><span>than last month</span></div>
      <div class="mini-bars" aria-hidden="true"><i v-for="(bar, index) in bars.slice(0, 8)" :key="index" :style="{ height: `${bar}%` }"></i></div>
    </article>
    <article class="summary-card">
      <div class="card-topline"><span class="card-label">INCOME THIS MONTH</span><span class="card-icon lavender">↗</span></div>
      <div class="summary-value">{{ money(totalIncome) }}</div>
      <div class="summary-foot"><span class="income-note">↑ Nice and steady</span><span>2 paychecks received</span></div>
      <div class="income-decoration"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
    </article>
  </section>

  <section class="dashboard-grid">
    <article class="panel spending-panel">
      <div class="panel-heading"><div><p class="eyebrow">THE BIG PICTURE</p><h2>Your spending rhythm</h2></div><button class="select-button">This month <span>⌄</span></button></div>
      <div class="chart-summary"><strong>{{ money(totalSpent) }}</strong><span> spent so far <i>·</i> <b>On track</b></span></div>
      <div class="chart-wrap">
        <div class="chart-y-labels"><span>$1,200</span><span>$900</span><span>$600</span><span>$300</span><span>$0</span></div>
        <div class="chart-area">
          <div class="chart-grid-lines"><i v-for="n in 5" :key="n"></i></div>
          <div class="chart-bars"><div v-for="(bar, index) in bars" :key="index" class="chart-bar-group"><span class="chart-bar" :class="{ 'bar-highlight': index === 9 }" :style="{ height: `${bar}%` }"></span><small v-if="index % 2 === 0 || index === 11">{{ ['1', '', '5', '', '9', '', '13', '', '17', '', '21', '22'][index] }}</small></div></div>
        </div>
      </div>
      <div class="chart-x-caption"><span>JUN</span><span>DAILY SPENDING</span></div>
    </article>

    <article class="panel categories-panel">
      <div class="panel-heading"><div><p class="eyebrow">YOUR TOP CATEGORIES</p><h2>Where it goes</h2></div><RouterLink class="text-link" to="/budgets">See all <span>↗</span></RouterLink></div>
      <div class="category-list">
        <div v-for="budget in budgets.slice(0, 4)" :key="budget.category" class="category-row">
          <div class="category-icon" :class="budget.color">{{ budget.icon }}</div>
          <div class="category-info"><div class="category-line"><strong>{{ budget.category }}</strong><span>{{ money(budget.spent) }}</span></div><div class="progress-track"><span :class="budget.color" :style="{ width: `${Math.min(budget.spent / budget.limit * 100, 100)}%` }"></span></div></div>
          <span class="category-percent">{{ Math.round(budget.spent / budget.limit * 100) }}%</span>
        </div>
      </div>
      <RouterLink class="budget-footer" to="/budgets"><span class="budget-footer-icon">＋</span> Manage your budgets <span class="footer-arrow">→</span></RouterLink>
    </article>
  </section>

  <section class="panel transactions-panel">
    <div class="panel-heading"><div><p class="eyebrow">FRESH OFF THE RECEIPT</p><h2>Recent transactions</h2></div><RouterLink class="text-link" to="/transactions">All transactions <span>↗</span></RouterLink></div>
    <div class="transaction-table">
      <div class="table-header"><span>NAME</span><span>CATEGORY</span><span>DATE</span><span>AMOUNT</span></div>
      <div v-for="transaction in recentTransactions.slice(0, 4)" :key="transaction.id" class="transaction-row">
        <div class="transaction-name"><span class="transaction-icon" :class="transaction.color">{{ transaction.icon }}</span><strong>{{ transaction.title }}</strong></div>
        <span class="table-category">{{ transaction.category }}</span><span class="table-date">{{ new Date(`${transaction.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }}</span>
        <span class="table-amount" :class="transaction.type">{{ transaction.type === 'income' ? '+' : '−' }}{{ money(transaction.amount) }}</span>
      </div>
    </div>
  </section>
</template>
