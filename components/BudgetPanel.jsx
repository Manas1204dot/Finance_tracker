import { useState } from 'react'

function BudgetPanel({ transactions, budgets, onSetBudget }) {
  const [category, setCategory] = useState('Food')
  const [limit, setLimit] = useState('')

  const categories = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Other']

  function handleSubmit(e) {
    e.preventDefault()
    if (!limit) return

    onSetBudget({ category, limit: parseFloat(limit) })
    setLimit('')
  }

  function getSpent(category) {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + t.amount, 0)
  }

  return (
    <div>
      <h2>Budget Goals</h2>

      <form onSubmit={handleSubmit}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Monthly limit"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
        />
        <button type="submit">Set Budget</button>
      </form>

      <div>
        {budgets.map((b) => {
          const spent = getSpent(b.category)
          const percentage = Math.min((spent / b.limit) * 100, 100)
          const isOver = spent > b.limit

          return (
            <div key={b.category}>
              <p>{b.category}: ${spent.toFixed(2)} / ${b.limit.toFixed(2)}</p>
              <div style={{ background: '#eee', borderRadius: 4, height: 10 }}>
                <div style={{
                  width: `${percentage}%`,
                  height: '100%',
                  background: isOver ? 'red' : 'green',
                  borderRadius: 4
                }} />
              </div>
              {isOver && <p style={{ color: 'red' }}>Over budget!</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BudgetPanel