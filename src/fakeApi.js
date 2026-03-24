// Simulated async API returning transactions for 3 months
export function fetchTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [
        // customerId, name, amount, date
        { id: 1, customerId: 'C1', name: 'Alice', amount: 120, date: '2023-01-15' },
        { id: 2, customerId: 'C1', name: 'Alice', amount: 75, date: '2023-01-25' },
        { id: 3, customerId: 'C1', name: 'Alice', amount: 200, date: '2023-02-10' },
        { id: 4, customerId: 'C1', name: 'Alice', amount: 10, date: '2023-03-05' },

        { id: 5, customerId: 'C2', name: 'Bob', amount: 150, date: '2023-01-11' },
        { id: 6, customerId: 'C2', name: 'Bob', amount: 90, date: '2023-02-14' },
        { id: 7, customerId: 'C2', name: 'Bob', amount: 60, date: '2023-02-20' },
        { id: 8, customerId: 'C2', name: 'Bob', amount: 45, date: '2023-03-25' },

        { id: 9, customerId: 'C3', name: 'Charlie', amount: 110, date: '2023-01-01' },
        { id: 10, customerId: 'C3', name: 'Charlie', amount: 55, date: '2023-03-15' },
        { id: 11, customerId: 'C3', name: 'Charlie', amount: 105, date: '2023-03-21' },
      ]
      resolve(data)
    }, 800)
  })
}
