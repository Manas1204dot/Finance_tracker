function Dashboard({ transactions }) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = income - expenses

  return (
    <div>
      <h2>Summary</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div>
          <h3>Balance</h3>
          <p style={{ color: balance >= 0 ? 'green' : 'red' }}>
            ${balance.toFixed(2)}
          </p>
        </div>
        <div>
          <h3>Income</h3>
          <p style={{ color: 'green' }}>${income.toFixed(2)}</p>
        </div>
        <div>
          <h3>Expenses</h3>
          <p style={{ color: 'red' }}>${expenses.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard