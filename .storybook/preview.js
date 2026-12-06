import './../src/styles/index.scss'

import React from 'react'
import { createMemoryHistory } from 'history'
import { Router, Route } from 'react-router-dom'

const history = createMemoryHistory({ initialEntries: ['/'] })

export const decorators = [
  (story) => (
    <Router history={history}>
      <Route path="/" component={() => story()} />
    </Router>
  ),
]
