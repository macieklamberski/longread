import { describe, expect, it } from 'bun:test'
import { join } from 'node:path'

const publicRegex = /(?<![\w-])--prose-[\w-]+/g
const internalRegex = /--_prose-[\w-]+/g
const declarationRegex = /(?<![\w-])(--_?prose-[\w-]+):/g
const colorRegex = /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch|oklab|lab|lch)a?\(/i

const readText = (path: string): Promise<string> => {
  return Bun.file(join(import.meta.dirname, path)).text()
}

const toSortedUnique = (values: Array<string>): Array<string> => {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b))
}

const prose = await readText('../src/prose.css')
const compact = await readText('../src/compact.css')
const readme = await readText('../README.md')
const declared = toSortedUnique(
  Array.from(prose.matchAll(declarationRegex), (match) => match[1] ?? ''),
)
const internal = toSortedUnique(prose.match(internalRegex) ?? [])

describe('prose.css', () => {
  it('should declare every internal variable and no public one', () => {
    expect(declared).toEqual(internal)
  })

  it('should ship no colors', () => {
    expect(prose).not.toMatch(colorRegex)
  })
})

describe('compact.css', () => {
  it('should use only variables from prose.css', () => {
    expect(internal).toEqual(
      expect.arrayContaining(toSortedUnique(compact.match(internalRegex) ?? [])),
    )
  })
})

describe('README', () => {
  it('should list exactly the public variables', () => {
    expect(toSortedUnique(readme.match(publicRegex) ?? [])).toEqual(
      toSortedUnique(prose.match(publicRegex) ?? []),
    )
  })
})
