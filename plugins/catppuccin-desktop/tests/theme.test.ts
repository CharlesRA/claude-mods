import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

import { checkColors } from '../hooks/make-colors.js'

test('a session starts with Latte in light mode and Mocha in dark mode', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })

  await $.session.start({ cwd: '/work', surface: null, isInteractive: false })

  expect(sets.length).toBe(1)
  const colors = sets[0]?.colors
  expect(colors?.inputs.light?.['gray-20']).toBe('#eff1f5')
  expect(colors?.inputs.dark?.['gray-900']).toBe('#1e1e2e')
  expect(colors?.codeTheme).toEqual({ light: 'catppuccin-latte', dark: 'catppuccin-mocha' })
  expect(checkColors(colors).filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})
