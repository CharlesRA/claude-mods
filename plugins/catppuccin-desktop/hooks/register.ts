import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Latte in light mode, Catppuccin Mocha in dark mode.
// Palette: https://catppuccin.com/palette
const { theme } = makeColors({
  label: 'Catppuccin',
  // The code blocks use the official Catppuccin highlighting.
  codeTheme: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' },
  light: {
    // Mauve, red, green, yellow, blue.
    roles: { accent: '#8839ef', danger: '#d20f39', success: '#40a02b', warning: '#df8e1d', pro: '#1e66f5' },
    gray: {
      anchors: {
        'surface-0': '#eff1f5', // base
        'surface-1': '#f5f6f9', // lighter than base: Latte has no such color
        'surface-2': '#fbfcfd',
        'text-primary': '#4c4f69', // text
        'text-secondary': '#5c5f77', // subtext1
        'text-muted': '#676a80', // subtext0, a little darker to stay readable on base
      },
      // surface0, surface1, surface2, overlay0, overlay1, overlay2
      stops: { 100: '#ccd0da', 150: '#bcc0cc', 200: '#acb0be', 250: '#9ca0b0', 300: '#8c8fa1', 350: '#7c7f93' },
    },
    // Latte's colors, darkened where needed to reach 4.6:1 on base.
    git: {
      added: '#317b21',
      removed: '#c80e36',
      modified: '#955f13',
      merged: '#8839ef',
      closed: '#c33b47',
      conflicting: '#b94908',
      draft: '#686b80',
    },
  },
  dark: {
    // Mauve, red, green, yellow, blue.
    roles: { accent: '#cba6f7', danger: '#f38ba8', success: '#a6e3a1', warning: '#f9e2af', pro: '#89b4fa' },
    gray: {
      anchors: {
        'surface-0': '#1e1e2e', // base
        'surface-1': '#232334', // between base and surface0, so that text stays readable
        'surface-2': '#262637',
        'surface-3': '#28293b',
        'text-primary': '#cdd6f4', // text
        'text-secondary': '#bac2de', // subtext1
        'text-muted': '#a6adc8', // subtext0
      },
      // overlay2, overlay1, overlay0, surface2, surface1
      stops: { 450: '#9399b2', 500: '#7f849c', 600: '#6c7086', 650: '#585b70', 700: '#45475a' },
    },
    git: {
      added: '#a6e3a1', // green
      removed: '#f38ba8', // red
      modified: '#f9e2af', // yellow
      merged: '#cba6f7', // mauve
      closed: '#eba0ac', // maroon
      conflicting: '#fab387', // peach
      draft: '#bac2de', // subtext1
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    // A terminal draws no theme: a line in the log, nothing on screen.
    if (!set.isDrawn) {
      $.ui.log(set.reason)
    }

    return next(e)
  })
}
