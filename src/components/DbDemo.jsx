import { useState, useMemo } from 'react'
import './DbDemo.css'

const initialData = [
  { id: 'ORD-001', client: 'istikbalturut.com', total: '$1,250', status: 'Shipped', date: '2025-05-10' },
  { id: 'ORD-002', client: 'Arsiv Docs', total: '$450', status: 'Processing', date: '2025-05-11' },
  { id: 'ORD-003', client: 'iTurut LLC', total: '$2,100', status: 'Delivered', date: '2025-05-08' },
  { id: 'ORD-004', client: 'Datominds', total: '$8,000', status: 'Processing', date: '2025-05-12' },
  { id: 'ORD-005', client: 'Local Retailer', total: '$320', status: 'Cancelled', date: '2025-05-09' },
]

export default function DbDemo() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  
  const filteredData = useMemo(() => {
    return initialData.filter(item => {
      const matchesSearch = item.client.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === 'All' || item.status === filter
      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  return (
    <section className="db-demo">
      <div className="wrap">
        <div className="db-demo__header">
          <div>
            <span className="eyebrow">Database Systems</span>
            <h2 className="db-demo__title">Custom internal tools.</h2>
            <p className="db-demo__desc">
              We replace messy spreadsheets with secure, cloud-based database dashboards. Try the live demo below.
            </p>
          </div>
        </div>

        <div className="db-demo__app">
          <div className="db-demo__app-top">
            <div className="db-demo__search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <input 
                type="text" 
                placeholder="Search orders or clients..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="db-demo__filters">
              {['All', 'Processing', 'Shipped', 'Delivered'].map(f => (
                <button 
                  key={f} 
                  className={filter === f ? 'active' : ''}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="db-demo__table-wrap">
            <table className="db-demo__table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Client Name</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map(row => (
                    <tr key={row.id}>
                      <td className="db-demo__td-id">{row.id}</td>
                      <td className="db-demo__td-client">{row.client}</td>
                      <td className="db-demo__td-date">{row.date}</td>
                      <td className="db-demo__td-total">{row.total}</td>
                      <td>
                        <span className={`db-demo__status db-demo__status--${row.status.toLowerCase()}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="db-demo__empty">No records found matching your criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="db-demo__app-foot">
            Showing {filteredData.length} of {initialData.length} records. Powered by PostgreSQL & React.
          </div>
        </div>
      </div>
    </section>
  )
}
