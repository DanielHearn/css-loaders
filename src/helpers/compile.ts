export type StyleLanguage = 'scss' | 'sass' | 'less'

// Compiles a stylesheet written in SCSS, indented Sass or Less to plain CSS.
// The compilers are loaded on first use so they stay out of the main bundle.
export async function compileStyles(language: StyleLanguage, source: string): Promise<string> {
  if (language === 'less') {
    // Use the package's declared browser build. Importing lib/ directly also triggered a source-map warning.
    const less = (await import('less')).default
    const result = await less.render(source, { javascriptEnabled: false })
    return result.css
  }

  const sass = await import('sass')
  return sass.compileString(source, {
    syntax: language === 'sass' ? 'indented' : 'scss',
    logger: sass.Logger.silent,
  }).css
}
