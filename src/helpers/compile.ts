export type StyleLanguage = 'scss' | 'sass' | 'less'

// Compiles a stylesheet written in SCSS, indented Sass or Less to plain CSS.
// The compilers are loaded on first use so they stay out of the main bundle.
export async function compileStyles(language: StyleLanguage, source: string): Promise<string> {
  if (language === 'less') {
    // The package's own browser entry is a CommonJS bundle that the build can't load,
    // so its browser factory is imported directly instead.
    const createLess = (await import('less/lib/less-browser/index.js')).default
    const less = createLess(window, {})
    const result = await less.render(source, { javascriptEnabled: false })
    return result.css
  }

  const sass = await import('sass')
  return sass.compileString(source, {
    syntax: language === 'sass' ? 'indented' : 'scss',
    logger: sass.Logger.silent,
  }).css
}
