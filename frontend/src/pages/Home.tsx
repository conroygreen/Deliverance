import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Deliverance</h1>
      <p>Decentralized, end-to-end verifiable electronic voting.</p>
      <p>
        Get started by browsing <Link to="/elections">active elections</Link>.
      </p>
    </section>
  )
}
