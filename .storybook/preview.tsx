import './../src/styles/index.scss'

import type React from 'react'
import { withRouter } from './withRouter'

export const decorators = [
  (story: () => React.ReactNode, context: { parameters?: { router?: boolean } }) =>
    withRouter(story(), context.parameters),
]
