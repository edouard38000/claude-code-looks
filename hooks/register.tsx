import type { Register, ThemeSetArgs } from 'claude-code'

import { ALL_LOOKS, DEFAULT_LOOK, LOOKS, type Look } from './looks'

const STORE_KEY = 'look'

function find(id: string): Look | undefined {
  const wanted = id.trim().toLowerCase()

  return ALL_LOOKS.find(one => one.id === wanted || one.name.toLowerCase() === wanted)
}

function args(chosen: Look): ThemeSetArgs {
  return { colors: chosen.colors, backdrop: { scene: chosen.id, glass: chosen.glass } }
}

function menu(current: string): string {
  const rows = LOOKS.map(
    (one, i) =>
      `${i + 1}. ${one.id}${one.id === current ? ' (on)' : ''}: ${one.blurb}${one.mode === 'light' ? ' [light]' : ''}`,
  )

  const extras = ALL_LOOKS.filter(one => one.isExtra === true).map(
    one => `Extra: ${one.id}${one.id === current ? ' (on)' : ''}: ${one.blurb}`,
  )

  return ['Looks (run /look <name> or /look <number>):', ...rows, ...extras].join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'look',
      description: 'Pick a background look: /look to list them, /look <name> to switch',
      argumentHint: '[name or number]',
      immediate: true,
    })
    const stored = await $.store.get(STORE_KEY)
    const chosen = (typeof stored === 'string' ? find(stored) : undefined) ?? find(DEFAULT_LOOK)

    if (chosen !== undefined) {
      const unpainted = chosen.problems.find(line => line.startsWith("Desktop won't paint"))

      if (unpainted !== undefined) {
        $.ui.toast(`${chosen.name}: ${unpainted}`)
      }
      const set = await $.theme.set(args(chosen))

      if (!set.isDrawn) {
        $.ui.toast(`${chosen.name} not drawn: ${set.reason}`)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'look' }, async ($, e) => {
    const stored = await $.store.get(STORE_KEY)
    const current = typeof stored === 'string' ? stored : DEFAULT_LOOK
    const pick = (e.args ?? '').trim()

    if (pick === '') {
      return { text: menu(current) }
    }
    const byNumber = /^\d+$/.test(pick) ? LOOKS[Number(pick) - 1] : undefined
    const chosen = byNumber ?? find(pick)

    if (chosen === undefined) {
      return { text: `No look called "${pick}".\n${menu(current)}` }
    }
    await $.store.set(STORE_KEY, chosen.id)
    const set = await $.theme.set(args(chosen))

    return {
      text: set.isDrawn
        ? `${chosen.name} is on. It stays your look in new sessions too.`
        : `${chosen.name} saved, but not drawn here: ${set.reason}`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const chosen = ALL_LOOKS.find(one => one.id === e.props.scene)

    if (chosen === undefined || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={chosen.scene()} alt={chosen.blurb} isInteractive />
  })
}
