// Scenes of our own: Afterglow, and the synthwave sunset Claude builds in the Claude Code themes video.

export const MOTION_OFF = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

const GRAIN = `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"/></filter>`

export function svg(style: string, defs: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><style>${style}${MOTION_OFF}</style><defs>${defs}</defs>${body}</svg>`
}

// A small seeded random, so every scene is the same on every load.
export function seeded(seed: number): () => number {
  let s = seed

  return () => {
    s = (s * 16807) % 2147483647

    return (s - 1) / 2147483646
  }
}

// 1. Afterglow: an orange glow and a breathing sun over warm black.
export const afterglowSvg = svg(
  `.sun{transform-origin:1320px 230px;animation:br 9s ease-in-out infinite}
.halo{transform-origin:1320px 230px;animation:ha 9s ease-in-out infinite}
.ghost{animation:dr 26s ease-in-out infinite}
@keyframes br{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes ha{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
@keyframes dr{0%,100%{transform:translateX(0)}50%{transform:translateX(-60px)}}`,
  `<radialGradient id="glow" cx="0.85" cy="0.12" r="1.05"><stop offset="0" stop-color="#ff6a1a"/><stop offset="0.22" stop-color="#d4400a"/><stop offset="0.55" stop-color="#4a1203"/><stop offset="1" stop-color="#0e0503"/></radialGradient>
<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff7a26"/><stop offset="0.7" stop-color="#ff4d0d"/><stop offset="1" stop-color="#e2300a"/></radialGradient>
<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff5a12" stop-opacity="0.7"/><stop offset="1" stop-color="#ff5a12" stop-opacity="0"/></radialGradient>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="gb" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="14 6"/></filter>${GRAIN}`,
  `<rect width="1600" height="1000" fill="url(#glow)"/>
<circle class="halo" cx="1320" cy="230" r="300" fill="url(#halo)"/>
<circle class="sun" cx="1320" cy="230" r="125" fill="url(#sun)" filter="url(#soft)"/>
<g class="ghost" filter="url(#gb)" fill="#1a0703" opacity="0.55"><ellipse cx="1360" cy="560" rx="26" ry="32"/><path d="M1322 600 Q1360 586 1398 600 L1414 780 Q1392 800 1382 900 L1340 900 Q1330 800 1306 780 Z"/></g>
<rect width="1600" height="1000" filter="url(#grain)" opacity="0.18"/>`,
)

// 2. Synthwave sunset: the look built on camera in the Claude Code themes video.
const synthStripes = Array.from({ length: 7 }, (_, i) => {
  const y = 470 + i * 26
  const h = 4 + i * 2.6

  return `<rect x="900" y="${y}" width="520" height="${h}"/>`
}).join('')
const gridH = Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${640 + i * 40}" x2="1600" y2="${640 + i * 40}"/>`).join('')
const gridV = Array.from({ length: 25 }, (_, i) => {
  const x = -400 + i * 100

  return `<line x1="${800 + (x - 800) * 0.12}" y1="640" x2="${x * 1.6 - 480}" y2="1000"/>`
}).join('')
export const synthwaveSvg = svg(
  `.floor{animation:run 2.4s linear infinite}
.sun{animation:pulse 7s ease-in-out infinite}
@keyframes run{from{transform:translateY(0)}to{transform:translateY(40px)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.88}}`,
  `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0620"/><stop offset="0.45" stop-color="#2b0c4a"/><stop offset="0.62" stop-color="#7a1a6e"/><stop offset="0.64" stop-color="#140826"/><stop offset="1" stop-color="#0a0418"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="0.55" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ff2e88"/></linearGradient>
<mask id="cut"><rect width="1600" height="1000" fill="#fff"/><g fill="#000">${synthStripes}</g></mask>
<clipPath id="above"><rect width="1600" height="640"/></clipPath>
<clipPath id="below"><rect y="640" width="1600" height="360"/></clipPath>
<radialGradient id="haze" cx="0.72" cy="0.64" r="0.5"><stop offset="0" stop-color="#ff2e88" stop-opacity="0.45"/><stop offset="1" stop-color="#ff2e88" stop-opacity="0"/></radialGradient>`,
  `<rect width="1600" height="1000" fill="url(#sky)"/>
<rect width="1600" height="1000" fill="url(#haze)"/>
<g clip-path="url(#above)"><circle class="sun" cx="1160" cy="540" r="240" fill="url(#sun)" mask="url(#cut)"/></g>
<path d="M0 640 L120 520 L210 580 L330 470 L470 640 Z" fill="#1a0a33" stroke="#ff3ea5" stroke-width="2"/>
<path d="M1380 640 L1470 560 L1530 600 L1600 530 L1600 640 Z" fill="#1a0a33" stroke="#ff3ea5" stroke-width="2"/>
<g clip-path="url(#below)" stroke="#ff3ea5" stroke-width="2" opacity="0.75"><g class="floor">${gridH}<line x1="0" y1="600" x2="1600" y2="600"/></g>${gridV}</g>
<line x1="0" y1="640" x2="1600" y2="640" stroke="#ff8ad0" stroke-width="3"/>`,
)

