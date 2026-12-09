<script setup>
import { computed } from 'vue'
import { budgets, currentMonthLabel, money } from '../data'

const totalLimit = computed(() => budgets.value.reduce((sum, item) => sum + item.limit, 0))
const totalBudgeted = computed(() => budgets.value.reduce((sum, item) => sum + item.spent, 0))
const nextMonthReset = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' })
  .format(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1))
</script>

<template>
  <section class="page-heading compact-heading">
    <div><p class="eyebrow">A PLAN THAT FEELS LIKE YOU</p><h1>Room for what matters<span class="heading-period">.</span></h1><p class="heading-subtitle">A little structure, with plenty of breathing room.</p></div>
    <div class="month-pill"><span class="date-dot"></span> {{ currentMonthLabel }}</div>
  </section>

  <section class="budget-overview">
    <article class="budget-overview-card budget-overview-primary">
      <span class="card-label">MONTHLY BUDGET</span><strong>{{ money(totalLimit) }}</strong><span class="budget-overview-note">A thoughtful plan for the month ahead.</span>
      <div class="overview-squiggle"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </article>
    <article class="budget-overview-card"><span class="card-label">YOU’VE SPENT</span><strong>{{ money(totalBudgeted) }}</strong><span class="budget-overview-note"><b>{{ Math.round(totalBudgeted / totalLimit * 100) }}%</b> of your planned budget</span><div class="overview-progress"><span :style="{ width: `${Math.min(totalBudgeted / totalLimit * 100, 100)}%` }"></span></div></article>
    <article class="budget-overview-card"><span class="card-label">STILL AVAILABLE</span><strong>{{ money(Math.max(totalLimit - totalBudgeted, 0)) }}</strong><span class="budget-overview-note">Across {{ budgets.length }} lovely little categories</span><span class="available-flower">✿</span></article>
  </section>

  <section class="panel budget-list-panel">
    <div class="panel-heading"><div><p class="eyebrow">YOUR MONTHLY PLAN</p><h2>Categories & limits</h2></div><span class="budget-period">Resets {{ nextMonthReset }} <span>↻</span></span></div>
    <div class="budget-list">
      <article v-for="budget in budgets" :key="budget.category" class="budget-item">
        <div class="category-icon budget-category-icon" :class="budget.color">{{ budget.icon }}</div>
        <div class="budget-item-main">
          <div class="budget-item-title"><strong>{{ budget.category }}</strong><span>{{ money(budget.spent) }} <i>of</i> {{ money(budget.limit) }}</span></div>
          <div class="budget-progress-track"><span :class="budget.color" :style="{ width: `${Math.min(budget.spent / budget.limit * 100, 100)}%` }"></span></div>
          <div class="budget-item-foot"><span>{{ money(Math.max(budget.limit - budget.spent, 0)) }} left to spend</span><span>{{ Math.round(budget.spent / budget.limit * 100) }}% used</span></div>
        </div>
        <span class="budget-status" :class="{ 'status-close': budget.spent / budget.limit >= 0.75 }">{{ budget.spent / budget.limit >= 0.75 ? 'Getting close' : 'On track' }}</span>
      </article>
    </div>
    <div class="budget-kind-note"><span>✳</span><p><strong>A note to yourself</strong><br>Budgets are just gentle guidelines. Adjust them whenever life changes.</p></div>
  </section>
</template>
