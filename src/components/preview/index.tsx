import React from 'react';
import { useDebouncedValue } from './../../hooks'

import './preview.scss';

type Props = {
  html: string,
  css: string,
  reduceMotion?: boolean,
  title?: string,
}

// The loader's markup and styles in their own document. Edited code can't reach the site's
// styles, and the sandbox stops it running scripts.
export function buildPreviewDocument(html: string, css: string, reduceMotion: boolean) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
html, body {
  margin: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
}
body {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Manrope, sans-serif;
  font-size: 16px;
}
${reduceMotion ? '*, *::before, *::after { animation: none !important; transition: none !important; }' : ''}
</style>
<style>
${css}
</style>
</head>
<body>
${html}
</body>
</html>`
}

export default function Preview({
  html,
  css,
  reduceMotion = false,
  title = 'Loader preview',
} : Props) {
  // Wait for typing to pause before reloading the frame, so the animation isn't restarted on every keystroke.
  const srcDoc = useDebouncedValue(buildPreviewDocument(html, css, reduceMotion), 150)

  return (
    <div className="loader loader_preview">
      <iframe
        className="loader_preview_frame"
        title={title}
        sandbox=""
        srcDoc={srcDoc}
        scrolling="no"
      />
    </div>
  )
}
