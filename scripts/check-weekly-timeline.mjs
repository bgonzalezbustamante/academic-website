import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

import ts from 'typescript'

const ALIAS = '@/lib/weekly-timeline/'
const loaded = new Map()

function load(name) {
  if (loaded.has(name)) return loaded.get(name)

  const source = readFileSync(
    new URL(`../lib/weekly-timeline/${name}.ts`, import.meta.url),
    'utf8'
  )
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText
  const exports = {}

  loaded.set(name, exports)
  runInNewContext(compiled, {
    exports,
    require(specifier) {
      assert.ok(
        specifier.startsWith(ALIAS),
        `${name}.ts imports ${specifier}, which this check does not load`
      )
      return load(specifier.slice(ALIAS.length))
    },
  })

  return exports
}

const { describeDay, yearsForWorkAnalyticsWindow } = load('timeline')

const day = {
  weekday: 'Monday',
  isFuture: false,
  specialLabel: null,
  workLabel: '4–8h',
  coffeeLabel: '3–4',
}

assert.equal(
  describeDay(day),
  'Monday: 4–8h work, 3–4 coffees',
  'a past day must name its work and coffee'
)
assert.equal(
  describeDay({ ...day, isFuture: true, workLabel: '0h', coffeeLabel: '0' }),
  'Monday: Upcoming',
  'a future day must not report zero work and coffee'
)
assert.equal(
  describeDay({
    ...day,
    weekday: 'Friday',
    isFuture: true,
    specialLabel: 'Christmas',
  }),
  'Friday: Christmas',
  'a special label must take precedence'
)

function analyticsYears(now) {
  return Array.from(
    yearsForWorkAnalyticsWindow(new Date(now), 'Europe/Amsterdam', 0, 0)
  )
}

assert.deepEqual(
  analyticsYears('2026-12-31T22:30:00Z'),
  [2026],
  'the new year must not be requested before midnight in Amsterdam'
)
assert.deepEqual(
  analyticsYears('2026-12-31T23:30:00Z'),
  [2026, 2027],
  'the new year must be requested from midnight in Amsterdam'
)

console.log('Weekly timeline checks passed')
