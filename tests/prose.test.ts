import { describe, expect, it } from 'bun:test'
import { join } from 'node:path'

const variableRegex = /--prose-[\w-]+/g
const declarationRegex = /(--prose-[\w-]+):/g
const settingRegex = /var\((--prose-[\w-]+),/g
const calculatedRegex = /var\((--prose-[\w-]+)\)/g
const colorRegex = /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch|oklab|lab|lch)a?\(/i

const readText = (path: string): Promise<string> => {
  return Bun.file(join(import.meta.dirname, path)).text()
}

const toSortedUnique = (values: Array<string>): Array<string> => {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b))
}

const matchNames = (text: string, regex: RegExp): Array<string> => {
  return toSortedUnique(Array.from(text.matchAll(regex), (match) => match[1] ?? ''))
}

const prose = await readText('../src/prose.css')
const compact = await readText('../src/compact.css')
const readme = await readText('../README.md')
const declared = matchNames(prose, declarationRegex)
const settings = matchNames(prose, settingRegex)

describe('prose.css', () => {
  it('should declare every variable it reads without a fallback', () => {
    expect(declared).toEqual(expect.arrayContaining(matchNames(prose, calculatedRegex)))
  })

  it('should declare no setting', () => {
    expect(declared.filter((name) => settings.includes(name))).toHaveLength(0)
  })

  it('should ship no colors', () => {
    expect(prose).not.toMatch(colorRegex)
  })
})

describe('compact.css', () => {
  it('should use only variables from prose.css', () => {
    expect([...declared, ...settings]).toEqual(
      expect.arrayContaining(toSortedUnique(compact.match(variableRegex) ?? [])),
    )
  })
})

describe('README', () => {
  it('should list exactly the settings', () => {
    const listed = toSortedUnique(readme.match(variableRegex) ?? [])

    expect(listed.filter((name) => !declared.includes(name))).toEqual(settings)
  })
})
