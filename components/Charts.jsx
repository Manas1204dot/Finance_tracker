import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28DFF']

function Charts({ transactions }) {
  const categories = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Other']

  // Data for pie chart — spending per category
  const pieData = categories
    .map((cat) => ({
      name: cat,
      value: transactions
        .filter((t) => t.type === 'expense' && t.category === cat)
        .reduce((sum, t) => sum + t.amount, 0)
    }))
    .filter((d) => d.value > 0) // only show categories with spending

  // Data for bar chart — income vs expenses
  const barData = [
    {
      name: 'Overview',
      Income: transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
      Expenses: transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)
    }
  ]

  if (transactions.length === 0) {
    return <p>Add some transactions to see charts!</p>
  }

  return (
    <div>
      <h2>Charts</h2>

      <h3>Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, value }) => `${name}: $${value.toFixed(2)}`}
          >
            {pieData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
        </PieChart>
      </ResponsiveContainer>

      <h3>Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
          <Legend />
          <Bar dataKey="Income" fill="#00C49F" />
          <Bar dataKey="Expenses" fill="#FF8042" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Charts