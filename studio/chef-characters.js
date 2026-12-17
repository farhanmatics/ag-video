/**
 * Original flat SVG character builders for Chef LLM (dark-isometric-tech friendly).
 * Thick #131313 outlines with crisp light fills so characters pop on #0A0D12.
 */

export function headChefSvg(expr = "normal", size = 220) {
  const brows = {
    normal: `<path d="M72 88 Q84 82 94 88 M106 88 Q116 82 128 88" stroke="#131313" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    stressed: `<path d="M70 84 L94 92 M130 84 L106 92" stroke="#131313" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    smug: `<path d="M72 86 Q84 80 94 87 M106 89 L128 84" stroke="#131313" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    proud: `<path d="M72 83 Q83 76 94 83 M106 83 Q117 76 128 83" stroke="#131313" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  }[expr] || "";

  const eyes =
    expr === "proud"
      ? `<path d="M78 98 Q84 92 90 98 M110 98 Q116 92 122 98" stroke="#131313" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<circle cx="84" cy="98" r="5" fill="#131313"/><circle cx="116" cy="98" r="5" fill="#131313"/>`;

  const mouth = {
    normal: `<path d="M90 120 Q100 126 110 120" stroke="#131313" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    stressed: `<ellipse cx="100" cy="124" rx="10" ry="7" fill="#DF2C1D" stroke="#131313" stroke-width="3"/>`,
    smug: `<path d="M88 120 Q102 128 114 117" stroke="#131313" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    proud: `<path d="M86 118 Q100 132 114 118" stroke="#131313" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  }[expr] || "";

  const sweat =
    expr === "stressed"
      ? `<path d="M138 78 C144 88 144 96 138 96 C132 96 132 88 138 78 Z" fill="#38BDF8" stroke="#131313" stroke-width="2.5"/>`
      : "";

  return `
  <svg viewBox="0 0 200 220" width="${size}" height="${Math.round(size * 1.1)}">
    <!-- Body & Apron -->
    <rect x="52" y="138" width="96" height="72" rx="18" fill="#F8FAFC" stroke="#131313" stroke-width="5"/>
    <path d="M72 142 L128 142 L124 208 L76 208 Z" fill="#E2E8F0" stroke="#131313" stroke-width="3.5"/>
    <!-- Head -->
    <circle cx="100" cy="102" r="38" fill="#FDE68A" stroke="#131313" stroke-width="5"/>
    <!-- Chef Hat -->
    <path d="M62 72 C52 46 72 22 100 26 C128 22 148 46 138 72 Z" fill="#FFFFFF" stroke="#131313" stroke-width="5"/>
    <rect x="64" y="64" width="72" height="16" rx="4" fill="#FFFFFF" stroke="#131313" stroke-width="4"/>
    <!-- Red LLM Badge -->
    <rect x="82" y="36" width="36" height="20" rx="5" fill="#DF2C1D" stroke="#131313" stroke-width="2.5"/>
    <text x="100" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#FFFFFF">LLM</text>
    <!-- Face -->
    ${brows}
    ${eyes}
    <!-- Big Moustache -->
    <path d="M100 108 C88 104 72 110 70 118 C80 120 92 116 100 113 C108 116 120 120 130 118 C128 110 112 104 100 108 Z" fill="#131313"/>
    ${mouth}
    ${sweat}
  </svg>`;
}

export function loneChefSvg(size = 190) {
  return `
  <svg viewBox="0 0 200 220" width="${size}" height="${Math.round(size * 1.1)}">
    <rect x="62" y="144" width="76" height="64" rx="14" fill="#F8FAFC" stroke="#131313" stroke-width="5"/>
    <circle cx="100" cy="112" r="32" fill="#FDE68A" stroke="#131313" stroke-width="5"/>
    <path d="M68 86 C60 64 78 46 100 48 C122 46 140 64 132 86 Z" fill="#FFFFFF" stroke="#131313" stroke-width="5"/>
    <rect x="70" y="80" width="60" height="12" rx="3" fill="#FFFFFF" stroke="#131313" stroke-width="3.5"/>
    <path d="M78 100 L94 106 M122 100 L106 106" stroke="#131313" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="88" cy="112" r="4" fill="#131313"/><circle cx="112" cy="112" r="4" fill="#131313"/>
    <path d="M90 128 Q100 122 110 128" stroke="#131313" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M134 94 C139 102 139 108 134 108 C129 108 129 102 134 94 Z" fill="#38BDF8" stroke="#131313" stroke-width="2.5"/>
    <!-- Tiny Knife -->
    <rect x="144" y="150" width="12" height="24" rx="3" fill="#F2B544" stroke="#131313" stroke-width="3"/>
    <path d="M144 150 L156 150 L156 122 L144 134 Z" fill="#CBD5E1" stroke="#131313" stroke-width="3"/>
  </svg>`;
}

export function miniCookSvg(size = 44) {
  return `
  <svg viewBox="0 0 48 54" width="${size}" height="${Math.round(size * 1.12)}">
    <rect x="12" y="32" width="24" height="18" rx="6" fill="#A3E635" stroke="#131313" stroke-width="3"/>
    <circle cx="24" cy="24" r="9" fill="#FDE68A" stroke="#131313" stroke-width="3"/>
    <path d="M14 16 C12 9 18 4 24 5 C30 4 36 9 34 16 Z" fill="#FFFFFF" stroke="#131313" stroke-width="3"/>
  </svg>`;
}

export function fridgeSvg(expr = "calm", size = 200) {
  const isPanic = expr === "panicking";
  const face = isPanic
    ? `<circle cx="82" cy="76" r="7" fill="#131313"/><circle cx="118" cy="76" r="7" fill="#131313"/>
       <circle cx="82" cy="76" r="2.5" fill="#FFFFFF"/><circle cx="118" cy="76" r="2.5" fill="#FFFFFF"/>
       <ellipse cx="100" cy="102" rx="14" ry="11" fill="#DF2C1D" stroke="#131313" stroke-width="3.5"/>`
    : `<circle cx="82" cy="78" r="5" fill="#131313"/><circle cx="118" cy="78" r="5" fill="#131313"/>
       <path d="M88 96 Q100 104 112 96" stroke="#131313" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

  const badge = isPanic
    ? `<rect x="44" y="18" width="112" height="28" rx="6" fill="#DF2C1D" stroke="#131313" stroke-width="3"/>
       <text x="100" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800" fill="#FFFFFF">FRIDGE FULL!</text>`
    : "";

  return `
  <svg viewBox="0 0 200 240" width="${size}" height="${Math.round(size * 1.2)}">
    <rect x="40" y="28" width="120" height="196" rx="16" fill="#9CA3AF" stroke="#131313" stroke-width="5"/>
    <line x1="40" y1="128" x2="160" y2="128" stroke="#131313" stroke-width="4"/>
    <rect x="136" y="74" width="8" height="34" rx="4" fill="#F8FAFC" stroke="#131313" stroke-width="2.5"/>
    <rect x="136" y="146" width="8" height="44" rx="4" fill="#F8FAFC" stroke="#131313" stroke-width="2.5"/>
    ${face}
    ${badge}
  </svg>`;
}
