// Adapted from the theme-examples plugin by Anthropic (Apache-2.0), hooks/fireworks.ts.
// Changed: the bursts loop every 12 seconds over the scene instead of playing once on "merged".
// Bursts start 1 s apart and the sky then rests for 6 s, so the picture changes at most once a second.

type Burst = { x: number; y: number; hue: number; delay: number; size: number }

const BURSTS: readonly Burst[] = [
  { x: 220, y: 230, hue: 48, delay: 0, size: 150 },
  { x: 1380, y: 200, hue: 330, delay: 1, size: 170 },
  { x: 800, y: 40, hue: 190, delay: 2, size: 120 },
  { x: 1470, y: 560, hue: 20, delay: 3, size: 140 },
  { x: 140, y: 620, hue: 280, delay: 4, size: 120 },
  { x: 1340, y: 380, hue: 300, delay: 5, size: 130 },
]

const STYLE =
  '<style>' +
  '.fw-bloom{transform-box:view-box;opacity:0;stroke-width:3;stroke-linecap:round;' +
  'animation:fw-bloom 12s cubic-bezier(.15,.7,.3,1) infinite}' +
  '@keyframes fw-bloom{0%{transform:scale(0);opacity:0}1.7%{opacity:1}9%{transform:scale(1);opacity:1}' +
  '14%{transform:scale(1.12);opacity:0}100%{transform:scale(1.12);opacity:0}}' +
  '@media (prefers-reduced-motion: reduce){.fw-bloom{animation:none;opacity:0}}' +
  '</style>'

function burst(spot: Burst, lightness: number): string {
  const spokes: string[] = []

  for (let index = 0; index < 18; index += 1) {
    const angle = (index / 18) * Math.PI * 2
    const inner = spot.size * 0.18
    const outer = spot.size * (index % 2 === 0 ? 1 : 0.72)
    spokes.push(
      `<line x1="${(spot.x + Math.cos(angle) * inner).toFixed(1)}" y1="${(spot.y + Math.sin(angle) * inner).toFixed(1)}" ` +
        `x2="${(spot.x + Math.cos(angle) * outer).toFixed(1)}" y2="${(spot.y + Math.sin(angle) * outer).toFixed(1)}"/>`,
    )
  }

  return (
    `<g class="fw-bloom" style="transform-origin:${spot.x}px ${spot.y}px;animation-delay:${spot.delay}s" ` +
    `stroke="hsl(${spot.hue} 95% ${lightness}%)"><circle cx="${spot.x}" cy="${spot.y}" r="${(spot.size * 0.12).toFixed(1)}" ` +
    `fill="hsl(${spot.hue} 100% ${lightness + 17}%)" stroke="none"/>${spokes.join('')}</g>`
  )
}

/** A scene with looping bursts drawn over it. */
export function withFireworks(scene: string): string {
  const end = scene.lastIndexOf('</svg>')
  const layer = STYLE + BURSTS.map(spot => burst(spot, 68)).join('')

  return end === -1 ? scene : scene.slice(0, end) + layer + '</svg>'
}
