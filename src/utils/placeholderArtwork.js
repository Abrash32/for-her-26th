/**
 * Generates warm, luxury-editorial SVG placeholder artwork as data URIs
 * so <img> elements never fail offline or produce broken-image icons.
 */
export function createEditorialPlaceholder({
  label = 'Our Memory',
  sublabel = 'Add your favorite photo here',
  variant = 'hero',
}) {
  const palettes = {
    hero: {
      bg1: '#F8F4EE',
      bg2: '#DFC2C4',
      bg3: '#EFE4D7',
      accent: '#C59B27',
      merlot: '#6B2737',
      ink: '#231A18',
    },
    milestone1: {
      bg1: '#F8F4EE',
      bg2: '#DFC2C4',
      bg3: '#EBDCCB',
      accent: '#C59B27',
      merlot: '#6B2737',
      ink: '#231A18',
    },
    milestone13: {
      bg1: '#F5EDE8',
      bg2: '#DFC2C4',
      bg3: '#EAE0D5',
      accent: '#C59B27',
      merlot: '#6B2737',
      ink: '#231A18',
    },
    milestone26: {
      bg1: '#F8F4EE',
      bg2: '#DFC2C4',
      bg3: '#EDE0CE',
      accent: '#C59B27',
      merlot: '#6B2737',
      ink: '#231A18',
    },
  }

  const p = palettes[variant] || palettes.hero

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.bg1}" />
          <stop offset="55%" stop-color="${p.bg2}" stop-opacity="0.65" />
          <stop offset="100%" stop-color="${p.bg3}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stop-color="#F8F4EE" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#F8F4EE" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#g)" />
      <rect width="800" height="1000" fill="url(#glow)" />

      <rect x="44" y="44" width="712" height="912" fill="none" stroke="${p.accent}" stroke-opacity="0.5" stroke-width="1.5" />
      <rect x="58" y="58" width="684" height="884" fill="none" stroke="${p.ink}" stroke-opacity="0.14" stroke-width="1" />

      <g transform="translate(400 410)" fill="none" stroke="${p.ink}" stroke-opacity="0.28" stroke-width="2">
        <circle cx="0" cy="0" r="148" stroke="${p.accent}" stroke-opacity="0.55" stroke-dasharray="4 8" />
        <path d="M0 78 C-56 38 -92 -4 -92 -42 C-92 -72 -68 -94 -40 -94 C-18 -94 -4 -80 0 -66 C4 -80 18 -94 40 -94 C68 -94 92 -72 92 -42 C92 -4 56 38 0 78 Z" fill="${p.merlot}" fill-opacity="0.14" stroke="${p.accent}" stroke-width="2.2" />
        <path d="M-118 112 Q0 42 118 112" stroke="${p.ink}" stroke-opacity="0.22" stroke-width="1.5" />
      </g>

      <text x="400" y="650" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="38" fill="${p.ink}" fill-opacity="0.85">${label}</text>
      <text x="400" y="700" text-anchor="middle" font-family="sans-serif" letter-spacing="3" font-size="16" fill="${p.ink}" fill-opacity="0.55">${sublabel.toUpperCase()}</text>
    </svg>
  `.trim()

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
