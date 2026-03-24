import React, { useEffect, useState } from 'react'
import { fetchTransactions } from './fakeApi'
import RewardsTable from './RewardsTable'

export default function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetchTransactions()
      .then((res) => {
        setData(res)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message || 'Error fetching')
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="container">Loading transactions...</div>
  if (error) return <div className="container error">{error}</div>

  return (
    <div className="container">
      <h1>Customer Rewards</h1>
      <RewardsTable transactions={data} />
    </div>
  )
}
