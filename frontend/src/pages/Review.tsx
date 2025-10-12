import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getElection, submitBallot } from '../services/mockApi'
import type { Election } from '../types'
import { useBallot } from '../context/BallotContext'

export default function Review() {
  const { id } = useParams()
  const [election, setElection] = useState<Election | null>(null)
  const { selections } = useBallot()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (id) getElection(id).then(setElection)
  }, [id])

  if (!election) return <p>Loading…</p>

  const onSubmit = async () => {
    setSubmitting(true)
    const res = await submitBallot(election.id, { selections })
    navigate(`/elections/${election.id}/receipt?rid=${res.receiptId}`)
  }

  return (
    <section>
      <h1>Review selections</h1>
      {election.contests.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.title}</h3>
          <ul>
            {(selections[c.id] ?? []).map((opt) => (
              <li key={opt}>{c.options.find((o) => o.id === opt)?.label}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="actions">
        <button className="btn" disabled={submitting} onClick={onSubmit}>
          {submitting ? 'Submitting…' : 'Submit ballot'}
        </button>
      </div>
    </section>
  )
}
