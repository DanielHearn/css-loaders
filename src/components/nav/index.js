// @flow

import React, { useState } from 'react';
import type { Node } from 'react'
import { Link } from 'react-router-dom'
import loaders from '../../loaders'
import './nav.scss';

const loaderChangelog = loaders.slice().sort((a, b) =>
  b.date.localeCompare(a.date) || a.name.localeCompare(b.name)
)

export default function Nav(): Node {
  const [changelogOpen, setChangelogOpen] = useState(false)

  return (
    <nav className="nav">
      <span className="nav_title">CSS Loaders</span>
      <div className="nav_tools">
        <button
          type="button"
          className="nav_changelog_button"
          aria-expanded={changelogOpen}
          aria-controls="loader-changelog"
          onClick={() => setChangelogOpen(!changelogOpen)}
        >
          Changelog
        </button>
        <div className="nav_subtitle">By <a href="https://danielhearn.co.uk" className="link">Daniel Hearn</a></div>
        <section
          className="nav_changelog"
          id="loader-changelog"
          aria-labelledby="loader-changelog-title"
          hidden={!changelogOpen}
        >
          <h2 id="loader-changelog-title">Loader changelog</h2>
          <ol>
            {loaderChangelog.map((loader) => (
              <li key={`${loader.date}-${loader.key}`}>
                <Link to={`/${loader.key}`} onClick={() => setChangelogOpen(false)}>
                  {loader.name}
                </Link>
                <time dateTime={loader.date}>{new Date(`${loader.date}T00:00:00`).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}</time>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </nav>
  )
}