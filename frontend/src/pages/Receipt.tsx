import { useLocation, useParams } from 'react-router-dom'

export default function Receipt() {
  const { id } = useParams()
  const params = new URLSearchParams(useLocation().search)
  const rid = params.get('rid')
  return (
    <section>
      <h1>Ballot submitted</h1>
      <p>Election: {id}</p>
      <p>Your receipt ID:</p>
      <pre className="code">{rid}</pre>
      <p>Save this ID to verify inclusion when results are published.</p>
    </section>
  )
}
