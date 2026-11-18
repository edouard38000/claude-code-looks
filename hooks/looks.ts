import type { ThemeBackdropGlass } from 'claude-code'

import { makeColors } from './make-colors.js'
import { halftoneDawnSvg, halftoneDuskSvg } from './scenes/halftone-dawn'
import { ditherDunesNightSvg } from './scenes/dither-dunes'
import { withFireworks } from './scenes/fireworks'
import { honuLagoonSvg } from './scenes/honu-lagoon'
import { nightReefSvg } from './scenes/night-reef'
import { afterglowSvg, synthwaveSvg } from './scenes/own'
import { paperGardenSvg } from './scenes/paper-garden'
import { snowPinesSvg } from './scenes/snow-pines'
import { vectorRangeSvg } from './scenes/vector-range'

// The ten looks are the ones in the Claude Code themes video (x.com/ClaudeDevs/status/2121392666244186327).
// Eight scenes come from Anthropic's theme-examples plugin (Apache-2.0, see NOTICE); the synthwave sunset
// and the fireworks layer are drawn here. Each look adds a palette that matches its scene.

type Mode = 'light' | 'dark'

type Anchors = {
  'surface-0': string
  'surface-1': string
  'surface-2': string
  'surface-3'?: string
  'text-primary': string
  'text-secondary': string
  'text-muted': string
}

type Roles = { accent: string; danger: string; success: string; warning: string; pro: string }

export type Look = {
  id: string
  name: string
  blurb: string
  mode: Mode
  isExtra?: true
  colors: ReturnType<typeof makeColors>['theme']
  problems: string[]
  glass: ThemeBackdropGlass
  scene: () => string
}

function look(
  id: string,
  name: string,
  blurb: string,
  mode: Mode,
  glass: ThemeBackdropGlass,
  roles: Roles,
  anchors: Anchors,
  draw: () => string,
): Look {
  const { theme, problems } = makeColors({ label: name, only: mode, roles, [mode]: { gray: { anchors } } })
  let cached: string | undefined

  return {
    id,
    name,
    blurb,
    mode,
    colors: theme,
    problems,
    glass,
    scene: () => (cached ??= draw()),
  }
}

const DARK_ROLES = { danger: '#f2555a', success: '#6fd38a', warning: '#f5c04a', pro: '#b99cff' }
const LIGHT_ROLES = { danger: '#b42318', success: '#2f7d45', warning: '#9a5b0c', pro: '#6b48a8' }

const SNOW: Anchors = {
  'surface-0': '#0f1030', 'surface-1': '#15163a', 'surface-2': '#1a1b42', 'surface-3': '#20214b',
  'text-primary': '#eceeff', 'text-secondary': '#c4c7e6', 'text-muted': '#9da1c6',
}

export const LOOKS: Look[] = [
  look('honu-lagoon', 'Honu Lagoon', 'A lagoon from above: a tile turtle swims by a sand island', 'light',
    { blur: 7, tint: '#e6fbff', opacity: 0.42 },
    { accent: '#0b7f96', ...LIGHT_ROLES },
    { 'surface-0': '#d2ecf1', 'surface-1': '#e0f4f7', 'surface-2': '#f1fbfd', 'text-primary': '#0e2930', 'text-secondary': '#2d4a53', 'text-muted': '#46636c' },
    honuLagoonSvg),
  look('paper-garden', 'Paper Garden', 'Cut-paper leaves at the edges of a warm white sheet, one coral bloom', 'light',
    { blur: 16, tint: '#fbf6ec', opacity: 0.5 },
    { accent: '#c4432f', ...LIGHT_ROLES },
    { 'surface-0': '#ebe3d2', 'surface-1': '#f3ede0', 'surface-2': '#fbf8f1', 'text-primary': '#23241b', 'text-secondary': '#46483a', 'text-muted': '#5f6150' },
    paperGardenSvg),
  look('halftone-dawn', 'Halftone Dawn', 'A two-ink riso sunrise in breathing halftone dots', 'light',
    { blur: 14, tint: '#f6ead9', opacity: 0.55 },
    { accent: '#cf4a30', ...LIGHT_ROLES },
    { 'surface-0': '#ecdbc3', 'surface-1': '#f3e6d3', 'surface-2': '#faf3e8', 'text-primary': '#28202e', 'text-secondary': '#4b4051', 'text-muted': '#63586a' },
    halftoneDawnSvg),
  look('halftone-dusk', 'Halftone Dusk', 'The riso sunrise on night-blue stock: an ember sun in dots', 'dark',
    { blur: 14, tint: '#1f2336', opacity: 0.5 },
    { accent: '#ff6a4a', ...DARK_ROLES },
    { 'surface-0': '#161927', 'surface-1': '#1c2031', 'surface-2': '#222739', 'surface-3': '#282e43', 'text-primary': '#eef0f8', 'text-secondary': '#c6cadc', 'text-muted': '#9ea4bb' },
    halftoneDuskSvg),
  look('snow-pines', 'Snow Pines', 'A pixel pine forest at dusk, snow drifting through the trees', 'dark',
    { blur: 16, tint: '#14143a', opacity: 0.5 },
    { accent: '#6fd6bd', ...DARK_ROLES },
    SNOW,
    snowPinesSvg),
  look('vector-range', 'Vector Range', 'Phosphor mountains on black, an amber beam retracing them', 'dark',
    { blur: 22, tint: '#0e2f27', opacity: 0.42 },
    { accent: '#f2b13e', ...DARK_ROLES },
    { 'surface-0': '#0a1f1a', 'surface-1': '#0e2721', 'surface-2': '#122d26', 'surface-3': '#17342c', 'text-primary': '#e6f6ef', 'text-secondary': '#bcd7cc', 'text-muted': '#93b1a5' },
    vectorRangeSvg),
  look('night-reef', 'Night Reef', 'The lagoon after dark: a turtle and a ray that glow as they swim', 'dark',
    { blur: 14, tint: '#0a1430', opacity: 0.4 },
    { accent: '#3fdcc4', ...DARK_ROLES },
    { 'surface-0': '#08102a', 'surface-1': '#0d1633', 'surface-2': '#111b3b', 'surface-3': '#162144', 'text-primary': '#e8eeff', 'text-secondary': '#bcc6e6', 'text-muted': '#94a0c4' },
    nightReefSvg),
  look('dither-dunes-night', 'Dither Dunes Night', 'Dotted dunes after dark under an ember sun', 'dark',
    { blur: 18, tint: '#1c1712', opacity: 0.4 },
    { accent: '#e8573a', ...DARK_ROLES },
    { 'surface-0': '#15110d', 'surface-1': '#1c1712', 'surface-2': '#221c16', 'surface-3': '#29221b', 'text-primary': '#f4ece0', 'text-secondary': '#d3c6b4', 'text-muted': '#ab9e8c' },
    ditherDunesNightSvg),
  look('synthwave', 'Synthwave Sunset', 'Striped sun, neon grid and hot pink accents', 'dark',
    { blur: 18, tint: '#120922', opacity: 0.55 },
    { accent: '#ff3ea5', danger: '#ff4d6d', success: '#5ee6b0', warning: '#ffc14d', pro: '#a77bff' },
    { 'surface-0': '#120922', 'surface-1': '#190e2d', 'surface-2': '#1f1236', 'surface-3': '#26173f', 'text-primary': '#f7eaff', 'text-secondary': '#d9c4ec', 'text-muted': '#b39cc9' },
    () => synthwaveSvg),
  look('fireworks', 'Fireworks Night', 'Snow Pines with fireworks bursting over the trees', 'dark',
    { blur: 16, tint: '#14143a', opacity: 0.5 },
    { accent: '#ff7ad9', ...DARK_ROLES },
    SNOW,
    () => withFireworks(snowPinesSvg())),
]

// Edouard's own look, kept as an extra beside the ten.
const extra = look('afterglow', 'Afterglow', 'Orange glow and a breathing sun over warm black', 'dark',
  { blur: 18, tint: '#140805', opacity: 0.55 },
  { accent: '#ff6a1a', danger: '#e5484d', success: '#8fbf5a', warning: '#f2b33d', pro: '#c58bd8' },
  { 'surface-0': '#140805', 'surface-1': '#1c0d08', 'surface-2': '#22110a', 'surface-3': '#2a150d', 'text-primary': '#f6ebe0', 'text-secondary': '#d8c3b2', 'text-muted': '#b39a88' },
  () => afterglowSvg)
extra.isExtra = true

export const ALL_LOOKS: Look[] = [...LOOKS, extra]

export const DEFAULT_LOOK = 'afterglow'
