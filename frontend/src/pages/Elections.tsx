import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listElections } from '../services/mockApi'
import type { Election } from '../types'

export default function Elections() {
  const [elections, setElections] = useState<Election[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listElections().then((data) => {
      setElections(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Loading elections…</p>

  return (
    <section>
      <h1>Active elections</h1>
      <ul className="list">
        {elections.map((e) => (
          <li key={e.id} className="card">
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            <Link to={`/elections/${e.id}`}>View details</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
