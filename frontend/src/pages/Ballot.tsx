import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getElection } from '../services/mockApi'
import type { Election } from '../types'
import { useBallot } from '../context/BallotContext'

export default function Ballot() {
  const { id } = useParams()
  const [election, setElection] = useState<Election | null>(null)
  const { selections, setSelection } = useBallot()
  const navigate = useNavigate()

  useEffect(() => {
    if (id) getElection(id).then(setElection)
  }, [id])

  if (!election) return <p>Loading…</p>

  return (
    <section>
      <h1>{election.title} — Ballot</h1>
      {election.contests.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.title}</h3>
          <p>{c.description}</p>
          <small>Select up to {c.maxSelections}</small>
          <ul className="list">
            {c.options.map((o) => {
              const checked = selections[c.id]?.includes(o.id) ?? false
              return (
                <li key={o.id}>
                  <label className="option">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => setSelection(c.id, o.id, e.target.checked, c.maxSelections)}
                    />
                    <span>{o.label}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <div className="actions">
        <Link to={`/elections/${election.id}`}>Back</Link>
        <button className="btn" onClick={() => navigate(`/elections/${election.id}/review`)}>Review</button>
      </div>
    </section>
  )
}
