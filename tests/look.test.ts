import { expect, test } from 'claude-code/testing'

test('/look lists ten looks, switches by number and remembers the pick', async ($, on) => {
  const sets: string[] = []
  const store = new Map<string, unknown>()
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('store.get', (_, e) => ({ value: store.get(e.key) }))
  on('store.set', (_, e) => {
    store.set(e.key, e.value)

    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    const backdrop = e.backdrop as { scene?: string } | undefined
    sets.push(backdrop?.scene ?? '')

    return { value: { isDrawn: true, requestId: 'r1' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(sets).toEqual(['afterglow'])

  // The test passes the two fields a person's run carries; the engine stamps the rest.
  const run = (args: string) => $.command.run({ command: 'look', args } as Parameters<typeof $.command.run>[0])
  const list = await run('')
  expect((list.text ?? '').split('\n').length).toBe(12)

  const picked = await run('9')
  expect(picked.text).toContain('Synthwave Sunset is on')
  expect(store.get('look')).toBe('synthwave')
  expect(sets.at(-1)).toBe('synthwave')
})
