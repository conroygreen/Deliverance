import { Link, Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Elections from './pages/Elections'
import ElectionDetail from './pages/ElectionDetail'
import Ballot from './pages/Ballot'
import Review from './pages/Review'
import Receipt from './pages/Receipt'
import Audit from './pages/Audit'
import { BallotProvider } from './context/BallotContext'

export default function App() {
  return (
    <BallotProvider>
      <header className="app-header">
        <nav className="nav">
          <Link to="/" className="brand">Deliverance</Link>
          <div className="spacer" />
          <Link to="/elections">Elections</Link>
          <Link to="/audit">Audit</Link>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/elections" element={<Elections />} />
          <Route path="/elections/:id" element={<ElectionDetail />} />
          <Route path="/elections/:id/ballot" element={<Ballot />} />
          <Route path="/elections/:id/review" element={<Review />} />
          <Route path="/elections/:id/receipt" element={<Receipt />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BallotProvider>
  )
}
