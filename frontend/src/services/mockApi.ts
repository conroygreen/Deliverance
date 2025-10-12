import type { Election } from '../types'

const demoElection: Election = {
  id: 'demo-2025',
  title: 'Deliverance Demo Election 2025',
  description: 'Sample election showcasing the ballot flow.',
  status: 'open',
  contests: [
    {
      id: 'president',
      title: 'President',
      description: 'Select one candidate',
      type: 'plurality',
      maxSelections: 1,
      options: [
        { id: 'alice', label: 'Alice' },
        { id: 'bob', label: 'Bob' },
        { id: 'carol', label: 'Carol' }
      ]
    },
    {
      id: 'council',
      title: 'Council Members',
      description: 'Select up to two',
      type: 'plurality',
      maxSelections: 2,
      options: [
        { id: 'dave', label: 'Dave' },
        { id: 'eve', label: 'Eve' },
        { id: 'frank', label: 'Frank' }
      ]
    }
  ]
}

export async function listElections(): Promise<Election[]> {
  await delay(200)
  return [demoElection]
}

export async function getElection(id: string): Promise<Election | null> {
  await delay(150)
  return id === demoElection.id ? demoElection : null
}

export async function submitBallot(electionId: string, payload: unknown): Promise<{ receiptId: string }> {
  console.log('submitBallot', { electionId, payload })
  await delay(400)
  return { receiptId: Math.random().toString(36).slice(2) }
}

function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms))
}
