import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getElection } from '../services/mockApi'
import type { Election } from '../types'

export default function ElectionDetail() {
  const { id } = useParams()
  const [election, setElection] = useState<Election | null>(null)

  useEffect(() => {
    if (id) getElection(id).then(setElection)
  }, [id])

  if (!election) return <p>Loading…</p>

  return (
    <section>
      <h1>{election.title}</h1>
      <p>{election.description}</p>
      <p>Status: <strong>{election.status}</strong></p>
      <h3>Contests</h3>
      <ul className="list">
        {election.contests.map((c) => (
          <li className="card" key={c.id}>
            <h4>{c.title}</h4>
            <p>{c.description}</p>
            <small>Max selections: {c.maxSelections}</small>
          </li>
        ))}
      </ul>
      {election.status === 'open' && (
        <Link className="btn" to={`/elections/${election.id}/ballot`}>Start ballot</Link>
      )}
    </section>
  )
}
