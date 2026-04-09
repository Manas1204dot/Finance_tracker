function TransactionList({ transactions }) {
  if (transactions.length === 0) {
    return <p>No transactions yet. Add one above!</p>
  }

  return (
    <div>
      <h2>Transactions</h2>
      {transactions.map((t) => (
        <div key={t.id}>
          <span>{t.date}</span>
          <span>{t.description}</span>
          <span>{t.category}</span>
          <span style={{ color: t.type === 'income' ? 'green' : 'red' }}>
            {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default TransactionList