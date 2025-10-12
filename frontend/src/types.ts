export type ElectionStatus = 'upcoming' | 'open' | 'closed'

export interface Option {
  id: string
  label: string
}

export interface Contest {
  id: string
  title: string
  description?: string
  type: 'plurality' | 'ranked'
  maxSelections: number
  options: Option[]
}

export interface Election {
  id: string
  title: string
  description: string
  status: ElectionStatus
  contests: Contest[]
}

export type Selections = Record<string, string[]> // contestId -> optionIds
