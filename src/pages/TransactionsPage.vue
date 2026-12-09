<script setup>
import { computed, ref } from 'vue'
import { addTransaction, localDateKey, money, transactions } from '../data'

const filter = ref('All')
const showForm = ref(false)
const form = ref({ title: '', category: 'Groceries', amount: '', date: localDateKey(), type: 'expense' })
const categories = ['Groceries', 'Dining out', 'Transport', 'Shopping', 'Bills & utilities']
const filteredTransactions = computed(() => filter.value === 'All' ? transactions.value : transactions.value.filter((item) => item.type === filter.value.toLowerCase()))

function submitTransaction() {
  const amount = Number(form.value.amount)
  if (!form.value.title.trim() || !Number.isFinite(amount) || amount <= 0) return
  const isIncome = form.value.type === 'income'
  addTransaction({
    title: form.value.title.trim(),
    category: isIncome ? 'Income' : form.value.category,
    amount,
    date: form.value.date,
    type: form.value.type,
    icon: isIncome ? '↗' : ({ Groceries: '🥑', 'Dining out': '🍜', Transport: '🚇', Shopping: '🛍️', 'Bills & utilities': '⚡' }[form.value.category]),
    color: isIncome ? 'lavender' : ({ Groceries: 'mint', 'Dining out': 'peach', Transport: 'blue', Shopping: 'lavender', 'Bills & utilities': 'yellow' }[form.value.category])
  })
  form.value = { title: '', category: 'Groceries', amount: '', date: localDateKey(), type: 'expense' }
  showForm.value = false
}
</script>

<template>
  <section class="page-heading compact-heading">
    <div><p class="eyebrow">THE LITTLE DETAILS</p><h1>Every little thing<span class="heading-period">.</span></h1><p class="heading-subtitle">All your money moments, in one place.</p></div>
    <button class="button button-dark" @click="showForm = !showForm"><span class="button-plus">＋</span> Add transaction</button>
  </section>

  <form v-if="showForm" class="panel transaction-form" @submit.prevent="submitTransaction">
    <div class="panel-heading"><div><p class="eyebrow">A NEW MONEY MOMENT</p><h2>Add a transaction</h2></div><button type="button" class="close-button" aria-label="Close form" @click="showForm = false">×</button></div>
    <div class="form-grid">
      <label class="form-field form-title">What was it for?<input v-model="form.title" required maxlength="60" placeholder="e.g. Lunch with friends"></label>
      <label class="form-field">Amount<input v-model="form.amount" required min="0.01" step="0.01" type="number" placeholder="0.00"></label>
      <label class="form-field">Type<select v-model="form.type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label v-if="form.type === 'expense'" class="form-field">Category<select v-model="form.category"><option v-for="category in categories" :key="category">{{ category }}</option></select></label>
      <label class="form-field">Date<input v-model="form.date" required type="date"></label>
    </div>
    <div class="form-actions"><button type="button" class="button button-light" @click="showForm = false">Cancel</button><button class="button button-dark" type="submit">Save transaction <span>→</span></button></div>
  </form>

  <section class="panel full-transactions">
    <div class="list-toolbar"><div><p class="eyebrow">YOUR ACTIVITY</p><h2>{{ filteredTransactions.length }} transactions</h2></div><div class="filter-tabs" aria-label="Filter transactions"><button v-for="option in ['All', 'Expense', 'Income']" :key="option" :class="{ selected: filter === option }" @click="filter = option">{{ option }}</button></div></div>
    <div class="transaction-table">
      <div class="table-header"><span>NAME</span><span>CATEGORY</span><span>DATE</span><span>AMOUNT</span></div>
      <div v-for="transaction in filteredTransactions" :key="transaction.id" class="transaction-row">
        <div class="transaction-name"><span class="transaction-icon" :class="transaction.color">{{ transaction.icon }}</span><strong>{{ transaction.title }}</strong></div>
        <span class="table-category">{{ transaction.category }}</span><span class="table-date">{{ new Date(`${transaction.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}</span>
        <span class="table-amount" :class="transaction.type">{{ transaction.type === 'income' ? '+' : '−' }}{{ money(transaction.amount) }}</span>
      </div>
      <div v-if="!filteredTransactions.length" class="empty-state">No transactions here just yet.</div>
    </div>
  </section>
</template>
