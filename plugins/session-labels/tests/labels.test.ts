import { expect, test } from 'claude-code/testing'

import {
  bareTitle,
  filterSessions,
  nextColor,
  parseNames,
  titleWithDots,
  withNewLabel,
  withRenamedLabel,
} from '../hooks/labels'
import type { Label } from '../types'

const review: Label = { id: 'r', name: 'Review', color: 'purple' }
const bug: Label = { id: 'b', name: 'Bug', color: 'red' }
const longName: Label = { id: 'l', name: 'À relire demain', color: 'blue' }
const labels = [review, bug, longName]

test('the dots of a title follow its labels and never pile up', () => {
  const once = titleWithDots('Task detail', [review, bug])

  expect(once).toBe('🟣🔴 Task detail')
  expect(titleWithDots(once, [bug])).toBe('🔴 Task detail')
  expect(titleWithDots(once, [])).toBe('Task detail')
  expect(bareTitle('Un point 🔴 au milieu')).toBe('Un point 🔴 au milieu')
})

test('names are split on spaces, on commas, or kept whole when a label has them', () => {
  expect(parseNames('  ', labels)).toEqual([])
  expect(parseNames('review bug', labels)).toEqual(['review', 'bug'])
  expect(parseNames('à relire demain', labels)).toEqual(['à relire demain'])
  expect(parseNames('À relire demain, bug', labels)).toEqual(['À relire demain', 'bug'])
})

test('a label name exists once, whatever its case', () => {
  expect(withNewLabel(labels, ' BUG ', 'x')).toEqual(labels)
  expect(withNewLabel(labels, '  ', 'x')).toEqual(labels)
  expect(withNewLabel([], 'Perso', 'x')).toEqual([{ id: 'x', name: 'Perso', color: 'red' }])
  expect(withRenamedLabel(labels, 'r', 'bug')).toEqual(labels)
  expect(withRenamedLabel(labels, 'b', 'BUG')[1]?.name).toBe('BUG')
})

test('a new label takes a color nobody uses yet', () => {
  expect(nextColor([])).toBe('red')
  expect(nextColor([bug])).toBe('orange')
})

test('the filter keeps the sessions that carry every label, archived ones last', () => {
  const sessions = [
    { id: '1', title: 'A', labelIds: ['r'] },
    { id: '2', title: 'B', labelIds: ['r', 'b'] },
  ]
  const known = [{ id: '1', title: '🟣 A renommée', isArchived: true }]

  expect(filterSessions(sessions, known, []).map(row => row.title)).toEqual(['B', 'A renommée'])
  expect(filterSessions(sessions, known, ['r', 'b']).map(row => row.id)).toEqual(['2'])
})
