import { computed, ref, watch } from 'vue'

export function localDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const seedDate = (daysAgo) => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return localDateKey(date)
}

export const currentMonthLabel = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric'
}).format(new Date())

const seedTransactions = [
  { id: 1, title: 'Sunday farmers market', category: 'Groceries', date: seedDate(0), amount: 42.8, type: 'expense', icon: '🥑', color: 'mint' },
  { id: 2, title: 'Monthly salary', category: 'Income', date: seedDate(1), amount: 3850, type: 'income', icon: '↗', color: 'lavender' },
  { id: 3, title: 'Coffee with Maya', category: 'Dining out', date: seedDate(2), amount: 14.5, type: 'expense', icon: '☕', color: 'peach' },
  { id: 4, title: 'Metro card top-up', category: 'Transport', date: seedDate(3), amount: 25, type: 'expense', icon: '🚇', color: 'blue' },
  { id: 5, title: 'New houseplant', category: 'Shopping', date: seedDate(4), amount: 32, type: 'expense', icon: '🪴', color: 'mint' },
  { id: 6, title: 'Electricity bill', category: 'Bills & utilities', date: seedDate(5), amount: 68.2, type: 'expense', icon: '⚡', color: 'yellow' },
  { id: 7, title: 'Dinner at Sora', category: 'Dining out', date: seedDate(6), amount: 56, type: 'expense', icon: '🍜', color: 'peach' },
  { id: 8, title: 'Freelance project', category: 'Income', date: seedDate(7), amount: 420, type: 'income', icon: '↗', color: 'lavender' }
]

const seedBudgets = [
  { category: 'Groceries', icon: '🥑', color: 'mint', limit: 450, spent: 42.8 },
  { category: 'Dining out', icon: '🍜', color: 'peach', limit: 220, spent: 70.5 },
  { category: 'Transport', icon: '🚇', color: 'blue', limit: 120, spent: 25 },
  { category: 'Shopping', icon: '🛍️', color: 'lavender', limit: 200, spent: 32 },
  { category: 'Bills & utilities', icon: '⚡', color: 'yellow', limit: 300, spent: 68.2 }
]

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch (error) {
    console.error(`Unable to load ${key} from local storage.`, error)
    return fallback
  }
}

export const transactions = ref(readStorage('pocket-transactions', seedTransactions))
export const budgets = ref(readStorage('pocket-budgets', seedBudgets))

watch(transactions, (value) => localStorage.setItem('pocket-transactions', JSON.stringify(value)), { deep: true })
watch(budgets, (value) => localStorage.setItem('pocket-budgets', JSON.stringify(value)), { deep: true })

export const totalSpent = computed(() => transactions.value
  .filter((item) => item.type === 'expense' && item.date.startsWith(localDateKey().slice(0, 7)))
  .reduce((sum, item) => sum + item.amount, 0))

export const totalIncome = computed(() => transactions.value
  .filter((item) => item.type === 'income' && item.date.startsWith(localDateKey().slice(0, 7)))
  .reduce((sum, item) => sum + item.amount, 0))

export const money = (amount) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2
}).format(amount)

export function addTransaction(transaction) {
  transactions.value.unshift({ ...transaction, id: Date.now() })
  if (transaction.type === 'expense') {
    const budget = budgets.value.find((item) => item.category === transaction.category)
    if (budget) budget.spent += transaction.amount
  }
}
