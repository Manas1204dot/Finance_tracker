import { useState, useEffect } from 'react'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Dashboard from './components/Dashboard'
import BudgetPanel from './components/BudgetPanel'
import Charts from './components/Charts'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions')
    return saved ? JSON.parse(saved) : []
  })

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets))
  }, [budgets])

  function handleAddTransaction(newTransaction) {
    setTransactions([...transactions, newTransaction])
  }

  function handleSetBudget(newBudget) {
    const exists = budgets.find((b) => b.category === newBudget.category)
    if (exists) {
      setBudgets(budgets.map((b) =>
        b.category === newBudget.category ? newBudget : b
      ))
    } else {
      setBudgets([...budgets, newBudget])
    }
  }

  return (
    <div>
      <h1>Finance Tracker</h1>
      <Dashboard transactions={transactions} />
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionList transactions={transactions} />
      <BudgetPanel
        transactions={transactions}
        budgets={budgets}
        onSetBudget={handleSetBudget}
      />
      <Charts transactions={transactions} />
    </div>
  )
}

export default App