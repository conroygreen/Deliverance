import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Selections } from '../types'

interface Ctx {
  selections: Selections
  setSelection: (contestId: string, optionId: string, checked: boolean, max: number) => void
  reset: () => void
}

const BallotContext = createContext<Ctx | null>(null)

export function BallotProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<Selections>({})

  const setSelection = (contestId: string, optionId: string, checked: boolean, max: number) => {
    setSelections((prev) => {
      const current = new Set(prev[contestId] ?? [])
      if (checked) {
        current.add(optionId)
        if (current.size > max) {
          // remove oldest
          const first = current.values().next().value as string | undefined
          if (first && first !== optionId) current.delete(first)
        }
      } else {
        current.delete(optionId)
      }
      return { ...prev, [contestId]: Array.from(current) }
    })
  }

  const reset = () => setSelections({})

  const value = useMemo(() => ({ selections, setSelection, reset }), [selections])
  return <BallotContext.Provider value={value}>{children}</BallotContext.Provider>
}

export function useBallot() {
  const ctx = useContext(BallotContext)
  if (!ctx) throw new Error('useBallot must be used within BallotProvider')
  return ctx
}
