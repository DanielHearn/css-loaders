import type * as Sass from 'sass'

export type StyleLanguage = 'scss' | 'sass' | 'less'

type SassModule = typeof Sass

// Dart Sass is served from public/sass (copied there by scripts/copy-sass.js) rather than bundled,
// because webpack can't analyse the bundle's require() calls and warns about them.
type SassGlobals = {
  Immutable?: unknown,
  require?: (id: string) => unknown,
  _cliPkgExports?: { load: (requires: object, exports: object) => void }[],
}

// The Dart Sass bundle calls require() when it loads (for 'url', among others). Browsers don't
// have one. Compiling from a string doesn't use these modules, so an empty stand-in is enough.
const browserRequire = (): unknown => ({})

let sassModule: Promise<SassModule> | undefined

// Runs a script from public/ in the global scope, as a <script> tag would.
async function runScript(url: string): Promise<void> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not load ${url}`)
  // Indirect eval runs the source in the global scope, as a <script> tag would. Sass ships as a
  // script rather than a module, so this is the only way to run it from a fetched file.
  // eslint-disable-next-line no-eval
  ;(0, eval)(await response.text())
}

function loadSass(): Promise<SassModule> {
  if (!sassModule) {
    sassModule = (async () => {
      const base = `${process.env.PUBLIC_URL}/sass`
      const globals = globalThis as unknown as SassGlobals
      if (!globals.Immutable) await runScript(`${base}/immutable.js`)
      globals.require ??= browserRequire
      await runScript(`${base}/sass.dart.js`)

      // The Dart Sass bundle registers itself on a global stack; this mirrors how sass's own
      // browser entry (sass.default.js) takes its exports from there.
      const stack = globals._cliPkgExports ?? []
      const library = stack.pop()
      if (!library) throw new Error('Sass did not register its exports')
      if (stack.length === 0) delete globals._cliPkgExports

      const exports = {}
      library.load({ immutable: globals.Immutable }, exports)
      return exports as SassModule
    })()
    sassModule.catch(() => { sassModule = undefined })
  }
  return sassModule
}

// Compiles a stylesheet written in SCSS, indented Sass or Less to plain CSS.
// The compilers are loaded on first use so they stay out of the main bundle.
export async function compileStyles(language: StyleLanguage, source: string): Promise<string> {
  if (language === 'less') {
    // Use the package's declared browser build. Importing lib/ directly also triggered a source-map warning.
    const less = (await import('less')).default
    const result = await less.render(source, { javascriptEnabled: false })
    return result.css
  }

  const sass = await loadSass()
  return sass.compileString(source, {
    syntax: language === 'sass' ? 'indented' : 'scss',
    logger: sass.Logger.silent,
  }).css
}
