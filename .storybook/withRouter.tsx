import React from 'react'
import { MemoryRouter } from 'react-router-dom'

// Gives a story a router. Stories that bring their own router (App) opt out with `parameters: { router: false }`.
export function withRouter(story: React.ReactNode, parameters?: { router?: boolean }): React.ReactNode {
  if (parameters?.router === false) return story
  return <MemoryRouter initialEntries={['/']}>{story}</MemoryRouter>
}
