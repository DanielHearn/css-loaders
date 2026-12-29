import postcss from 'postcss'
import loaders from './index'
import { compileStyles } from '../helpers/compile'

// Normalises values so harmless differences (quote style, number precision, spacing) don't count.
const normalise = (value: string) =>
  value
    .replace(/'/g, '"')
    .replace(/-?\d+\.\d+/g, (number) => Number(number).toFixed(4))
    .replace(/\s+/g, ' ')
    .replace(/\s*([>+~,])\s*/g, '$1')
    .trim()

// Describes one node and everything inside it as lines of text.
// Where a rule repeats an identical declaration, only the last copy is kept, as the browser applies the last one.
function describeNode(node: any, depth: string, lines: string[]) {
  if (node.type === 'decl') {
    lines.push(`${depth}${node.prop}: ${normalise(node.value)}`)
    return
  }
  if (node.type === 'rule') {
    lines.push(`${depth}RULE ${node.selectors.map(normalise).sort().join(',')}`)
  } else if (node.type === 'atrule') {
    lines.push(`${depth}@${node.name} ${normalise(node.params)}`)
  }
  if (!node.nodes) return

  const decls: any[] = node.nodes.filter((child: any) => child.type === 'decl' && !child.prop.startsWith('-webkit-'))
  const kept = new Set(decls.filter((decl, i) => !decls.slice(i + 1).some((later) => later.prop === decl.prop && later.value === decl.value)))
  node.nodes.forEach((child: any) => {
    if (child.type === 'decl' && (child.prop.startsWith('-webkit-') || !kept.has(child))) return
    describeNode(child, `${depth}  `, lines)
  })
}

// The stylesheet as a sorted list of top-level blocks. Order between blocks is ignored
// (the loaders' selectors don't overlap), but everything inside each block is compared in order.
function canonical(css: string): string[] {
  const blocks: string[] = []
  postcss.parse(css).each((node: any) => {
    const lines: string[] = []
    describeNode(node, '', lines)
    blocks.push(lines.join('\n'))
  })
  return blocks.sort()
}

function classNamesIn(css: string): string[] {
  const names = new Set<string>()
  postcss.parse(css).walkRules((rule) => {
    const matches: string[] = rule.selector.match(/\.[A-Za-z_][\w-]*/g) || []
    matches.forEach((match) => names.add(match.slice(1)))
  })
  return Array.from(names)
}

describe.each(loaders.map((loader) => [loader.name, loader]))('%s loader', (_name, loader: any) => {
  it('compiles SCSS, Sass and Less', async () => {
    await expect(compileStyles('scss', loader.code.scss)).resolves.toEqual(expect.any(String))
    await expect(compileStyles('sass', loader.code.sass)).resolves.toEqual(expect.any(String))
    await expect(compileStyles('less', loader.code.less)).resolves.toEqual(expect.any(String))
  })

  it('Sass and Less produce the same CSS as SCSS', async () => {
    const scss = canonical(await compileStyles('scss', loader.code.scss))
    const sass = canonical(await compileStyles('sass', loader.code.sass))
    const less = canonical(await compileStyles('less', loader.code.less))
    expect(sass).toEqual(scss)
    expect(less).toEqual(scss)
  })

  it('only uses class names that exist in its HTML', async () => {
    const css = await compileStyles('scss', loader.code.scss)
    const html: string = loader.code.html
    for (const name of classNamesIn(css)) {
      expect(html).toMatch(new RegExp(`class=['"][^'"]*\\b${name}\\b`))
    }
  })
})
