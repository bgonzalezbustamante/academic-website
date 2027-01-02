import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

import {
  getCalendarDisplaySummary,
  getCatholicCalendarState,
} from '@bgonzalezbustamante/catholic-calendar'
import ts from 'typescript'

const MAX_COMPOSED_DISPLAY_CHARACTERS = 85
// The composed display plus the longest date prefix, "16 Sept 2026 · ".
const MAX_VISIBLE_FOOTER_CHARACTERS = 100

const formatterSource = readFileSync(
  new URL('../lib/calendar-footer-date.ts', import.meta.url),
  'utf8'
)
const compiledFormatter = ts.transpileModule(formatterSource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText
const formatterExports = {}

runInNewContext(compiledFormatter, {
  Date,
  Intl,
  Number,
  exports: formatterExports,
})

const { formatFooterCalendarDate } = formatterExports

assert.equal(
  formatFooterCalendarDate('2026-10-07'),
  '7 Oct 2026',
  'Footer date must use D Mon YYYY.'
)
assert.equal(
  formatFooterCalendarDate('2027-11-21'),
  '21 Nov 2027',
  'Stress-test footer date must match the stress-test display date.'
)

const FIXTURES = [
  {
    date: '2027-11-21',
    expected:
      'Our Lord Jesus Christ, King of the Universe · Presentation of the Blessed Virgin Mary',
    purpose: 'Dashboard stress-test composition and maximum-width case',
  },
  {
    date: '2031-09-27',
    expected:
      "St Michael's Lent · 2 days until Saints Michael, Gabriel and Raphael, Archangels",
    purpose: 'longest period-plus-countdown composition',
  },
  {
    date: '2027-09-28',
    expected: "Mary, Untier of Knots · St Michael's Lent",
    purpose: 'curated memorial added in package 0.2.0-beta.1',
  },
  {
    date: '2026-10-05',
    expected: '2 days until Our Lady of the Rosary',
    purpose: 'current-day integration sample',
  },
]

for (const fixture of FIXTURES) {
  const display = getCalendarDisplaySummary(
    getCatholicCalendarState(fixture.date)
  )

  assert.equal(
    display.text,
    fixture.expected,
    `Unexpected ${fixture.purpose} on ${fixture.date}.`
  )

  assert.ok(
    display.text.length <= MAX_COMPOSED_DISPLAY_CHARACTERS,
    `Footer display exceeds the reviewed ${MAX_COMPOSED_DISPLAY_CHARACTERS}-character width envelope on ${fixture.date}.`
  )

  const visibleText = `${formatFooterCalendarDate(fixture.date)} · ${display.text}`

  assert.ok(
    visibleText.length <= MAX_VISIBLE_FOOTER_CHARACTERS,
    `Dated footer display exceeds the reviewed ${MAX_VISIBLE_FOOTER_CHARACTERS}-character width envelope on ${fixture.date}.`
  )

  assert.ok(
    display.items.length <= 2,
    `Composed display exceeded two items on ${fixture.date}.`
  )

  for (const item of display.items) {
    assert.ok(item.icon, `Missing composed-display icon on ${fixture.date}.`)
    assert.ok(item.label, `Missing composed-display label on ${fixture.date}.`)
  }

  console.log(
    `✓ Catholic footer calendar (${visibleText.length} chars): ${visibleText}`
  )
}
