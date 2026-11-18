# Afterglow Looks for Claude Code

Afterglow plus ten animated backgrounds for the Claude Code desktop app, the ones shown in the Claude Code themes video, each with a color palette made to match it. Pick your favorite with one command and it stays on in every new session.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install afterglow-looks --marketplace edouard38000/claude-code-looks
```

From a shell:

```
claude plugin install afterglow-looks --marketplace edouard38000/claude-code-looks
```

Answer `y` to add the marketplace, then pick the user scope so it loads in every session.

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `edouard38000/claude-code-looks`, then Add plugin.

The background shows in Claude Code on the desktop app and on mobile. The terminal draws no backgrounds.

## Pick a look

- `/look` lists the looks and marks the one that is on.
- `/look <name>` or `/look <number>` switches, for example `/look synthwave` or `/look 9`.

| # | Look | Window |
| --- | --- | --- |
| 1 | Honu Lagoon: a lagoon from above, a tile turtle swims by a sand island | light |
| 2 | Paper Garden: cut-paper leaves on a warm white sheet, one coral bloom | light |
| 3 | Halftone Dawn: a two-ink riso sunrise in breathing dots | light |
| 4 | Halftone Dusk: the riso sunrise on night-blue stock | dark |
| 5 | Snow Pines: a pixel pine forest at dusk, snow drifting | dark |
| 6 | Vector Range: phosphor mountains, an amber beam retracing them | dark |
| 7 | Night Reef: a turtle and a ray that glow as they swim | dark |
| 8 | Dither Dunes Night: dotted dunes under an ember sun | dark |
| 9 | Synthwave Sunset: striped sun, neon grid, hot pink accents | dark |
| 10 | Fireworks Night: Snow Pines with fireworks over the trees | dark |

It starts on `afterglow`, the default: an orange glow and a breathing sun over warm black, with a blurred figure and film grain. Type `/look afterglow` to come back to it.

Each look is made for a light or a dark window and asks the app to show that mode. Animations stop when your system asks for reduced motion.

## What it stores

The id of the look you picked, in the plugin's own store, so new sessions open with it. It reads nothing else and sends nothing anywhere.

## Credits

Eight of the scenes come from Anthropic's [theme-examples](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/theme-examples) plugin, under the Apache License 2.0. See `NOTICE` and `LICENSE`.
