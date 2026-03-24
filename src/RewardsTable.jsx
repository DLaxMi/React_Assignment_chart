import React, { useMemo } from 'react'

function pointsForAmount(amount) {
  let points = 0
  if (amount > 100) {
    points += (amount - 100) * 2
    points += 50 // for 50..100 => 50 points
  } else if (amount > 50) {
    points += (amount - 50) * 1
  }
  return Math.floor(points)
}

export default function RewardsTable({ transactions }) {
  // transactions: array of { customerId, name, amount, date }
  const summary = useMemo(() => {
    const map = {}
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' })
      const key = t.customerId
      const pts = pointsForAmount(t.amount)
      if (!map[key]) {
        map[key] = { customerId: t.customerId, name: t.name, months: {}, total: 0 }
      }
      map[key].months[month] = (map[key].months[month] || 0) + pts
      map[key].total += pts
    })

    return Object.values(map)
  }, [transactions])

  const months = useMemo(() => {
    const s = new Set()
    transactions.forEach((t) => s.add(new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' })))
    return Array.from(s)
  }, [transactions])

  return (
    <div>
      <table className="rewards-table">
        <thead>
          <tr>
            <th>Customer</th>
            {months.map((m) => (
              <th key={m}>{m}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {summary.map((s) => (
            <tr key={s.customerId}>
              <td>{s.name}</td>
              {months.map((m) => (
                <td key={m}>{s.months[m] || 0}</td>
              ))}
              <td>{s.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Transactions</h2>
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>${t.amount}</td>
              <td>{pointsForAmount(t.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
