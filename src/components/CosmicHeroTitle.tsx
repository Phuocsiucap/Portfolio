import type { CSSProperties } from 'react'
import type { Locale } from '../data/portfolioData'

interface CosmicHeroTitleProps {
  line1: string
  line2: string
  locale: Locale
}

interface CraterSpec {
  cx: number
  cy: number
  r: number
  squash?: number
  angle?: number
}

function renderCrater({ cx, cy, r, squash = 0.88, angle = -18 }: CraterSpec): string {
  const ry = +(r * squash).toFixed(2)
  const rimOffX = +(r * 0.14).toFixed(2)
  const rimOffY = +(r * 0.16).toFixed(2)
  const shadowOffX = +(r * 0.28).toFixed(2)
  const shadowOffY = +(r * 0.3).toFixed(2)
  const clipId = `c_${Math.round(cx)}_${Math.round(cy)}_${Math.round(r * 10)}`

  return `
    <g transform="translate(${cx} ${cy}) rotate(${angle})">
      <clipPath id="${clipId}">
        <ellipse cx="0" cy="0" rx="${r}" ry="${ry}" />
      </clipPath>
      <!-- Raised outer sunlit ejecta rim (bottom-right) & subtle upper-left slope -->
      <ellipse cx="${rimOffX}" cy="${rimOffY}" rx="${+(r * 1.16).toFixed(2)}" ry="${+(ry * 1.16).toFixed(2)}" fill="#edf2ef" fill-opacity="0.78" />
      <ellipse cx="${-rimOffX}" cy="${-rimOffY}" rx="${+(r * 1.12).toFixed(2)}" ry="${+(ry * 1.12).toFixed(2)}" fill="#6c7873" fill-opacity="0.52" />
      <!-- Recessed stony-basalt crater bowl -->
      <ellipse cx="0" cy="0" rx="${r}" ry="${ry}" fill="url(#craterBowlGrad)" />
      <!-- Deep concave inner-wall crescent shadow (lit from upper-left) -->
      <g clip-path="url(#${clipId})">
        <ellipse
          cx="0"
          cy="0"
          rx="${r}"
          ry="${ry}"
          fill="none"
          stroke="#1e2623"
          stroke-opacity="0.88"
          stroke-width="${+(r * 0.62).toFixed(2)}"
          transform="translate(${-shadowOffX} ${-shadowOffY})"
        />
        <ellipse
          cx="${shadowOffX}"
          cy="${shadowOffY}"
          rx="${+(r * 0.86).toFixed(2)}"
          ry="${+(ry * 0.86).toFixed(2)}"
          fill="#7f8c86"
          fill-opacity="0.34"
        />
      </g>
      <!-- Crisp inner rim edge -->
      <ellipse cx="0" cy="0" rx="${r}" ry="${ry}" fill="none" stroke="#39443f" stroke-opacity="0.55" stroke-width="0.8" />
    </g>`
}

const CRATERS: CraterSpec[] = [
  // Row 1 zone (NGUYEN: y = 0..120)
  { cx: 32, cy: 42, r: 10.5, squash: 0.86, angle: -22 },
  { cx: 48, cy: 53, r: 3.4, squash: 0.9, angle: 12 },
  { cx: 88, cy: 86, r: 7.2, squash: 0.84, angle: 18 },
  { cx: 118, cy: 26, r: 4.2, squash: 0.92, angle: -10 },
  { cx: 158, cy: 52, r: 12.2, squash: 0.85, angle: -15 },
  { cx: 174, cy: 38, r: 3.8, squash: 0.88, angle: 24 },
  { cx: 218, cy: 92, r: 8.4, squash: 0.86, angle: -28 },
  { cx: 256, cy: 34, r: 6.2, squash: 0.9, angle: 14 },
  { cx: 298, cy: 68, r: 11.4, squash: 0.84, angle: -19 },
  { cx: 314, cy: 80, r: 3.6, squash: 0.9, angle: 8 },
  { cx: 356, cy: 32, r: 7.8, squash: 0.87, angle: 21 },
  { cx: 398, cy: 78, r: 9.6, squash: 0.85, angle: -14 },
  { cx: 432, cy: 40, r: 4.6, squash: 0.9, angle: -8 },
  { cx: 478, cy: 64, r: 8.8, squash: 0.86, angle: 16 },

  // Row 2 zone (VAN PHUOC: y = 120..240, staggered cleanly across beforeO / O / C)
  { cx: 44, cy: 166, r: 9.2, squash: 0.86, angle: -16 },
  { cx: 96, cy: 204, r: 6.8, squash: 0.88, angle: 22 },
  { cx: 138, cy: 152, r: 11.6, squash: 0.84, angle: -24 },
  { cx: 154, cy: 166, r: 3.5, squash: 0.92, angle: 10 },
  { cx: 202, cy: 196, r: 8.6, squash: 0.85, angle: 15 },
  { cx: 248, cy: 148, r: 5.4, squash: 0.9, angle: -12 },
  { cx: 292, cy: 182, r: 12.0, squash: 0.85, angle: -20 },
  { cx: 346, cy: 150, r: 7.4, squash: 0.87, angle: 19 },
  { cx: 378, cy: 206, r: 5.8, squash: 0.88, angle: -15 },
  // Slice around O (x ~ 410..465) -> 1 distinct crater + 2 micro-pits (never polka-dotted!)
  { cx: 434, cy: 162, r: 8.4, squash: 0.86, angle: -18 },
  { cx: 452, cy: 202, r: 3.4, squash: 0.9, angle: 14 },
  // Slice around C (x ~ 472..520) -> 1 distinct crater + 1 micro-pit
  { cx: 494, cy: 186, r: 7.8, squash: 0.85, angle: 20 },
  { cx: 508, cy: 146, r: 3.2, squash: 0.9, angle: -12 },
]

const METEORITE_SURFACE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="240" viewBox="0 0 520 240">
  <defs>
    <linearGradient id="stoneBase" x1="0%" y1="0%" x2="22%" y2="100%">
      <stop offset="0%" stop-color="#e7ece9" />
      <stop offset="28%" stop-color="#ccd5d0" />
      <stop offset="56%" stop-color="#b2beb8" />
      <stop offset="78%" stop-color="#bfb6a6" />
      <stop offset="100%" stop-color="#96a39d" />
    </linearGradient>
    <linearGradient id="craterBowlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3c4742" />
      <stop offset="58%" stop-color="#58655f" />
      <stop offset="100%" stop-color="#76837d" />
    </linearGradient>
  </defs>

  <!-- Solid monolithic chondrite-basalt stone base -->
  <rect width="520" height="240" fill="url(#stoneBase)" />

  <!-- Chiseled angular rock facet planes (solid stone geometry, zero cloudy/tin-foil noise) -->
  <polygon points="0,0 138,0 104,76 0,62" fill="#f3f7f5" fill-opacity="0.22" />
  <polygon points="138,0 286,0 244,88 104,76" fill="#7c8983" fill-opacity="0.14" />
  <polygon points="286,0 426,0 392,82 244,88" fill="#eef3f0" fill-opacity="0.18" />
  <polygon points="426,0 520,0 520,94 392,82" fill="#6f7c76" fill-opacity="0.16" />
  <polygon points="0,62 104,76 146,158 0,148" fill="#75827c" fill-opacity="0.15" />
  <polygon points="104,76 244,88 272,168 146,158" fill="#f0f4f2" fill-opacity="0.16" />
  <polygon points="244,88 392,82 418,164 272,168" fill="#6d7a74" fill-opacity="0.16" />
  <polygon points="392,82 520,94 520,174 418,164" fill="#edf2ef" fill-opacity="0.16" />
  <polygon points="0,148 146,158 118,240 0,240" fill="#eef3f0" fill-opacity="0.15" />
  <polygon points="146,158 272,168 308,240 118,240" fill="#68756f" fill-opacity="0.18" />
  <polygon points="272,168 418,164 446,240 308,240" fill="#e8eeeb" fill-opacity="0.14" />
  <polygon points="418,164 520,174 520,240 446,240" fill="#66736d" fill-opacity="0.18" />

  <!-- Sharp branching meteorite fracture cracks (sunlit lip + dark stone fissure) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 42 43 L 64 58 L 82 54 L 103 69" stroke="#eef3f0" stroke-opacity="0.55" stroke-width="1.2" transform="translate(0.9 1)" />
    <path d="M 42 43 L 64 58 L 82 54 L 103 69 M 64 58 L 59 77" stroke="#333e39" stroke-opacity="0.68" stroke-width="1.25" />

    <path d="M 169 54 L 196 66 L 218 61 L 242 74" stroke="#eef3f0" stroke-opacity="0.55" stroke-width="1.2" transform="translate(0.9 1)" />
    <path d="M 169 54 L 196 66 L 218 61 L 242 74 M 196 66 L 205 84" stroke="#333e39" stroke-opacity="0.68" stroke-width="1.2" />

    <path d="M 308 66 L 336 52 L 358 57 L 382 44" stroke="#eef3f0" stroke-opacity="0.52" stroke-width="1.15" transform="translate(0.9 1)" />
    <path d="M 308 66 L 336 52 L 358 57 L 382 44 M 336 52 L 342 33" stroke="#333e39" stroke-opacity="0.66" stroke-width="1.2" />

    <path d="M 149 154 L 178 168 L 198 162 L 224 176" stroke="#eef3f0" stroke-opacity="0.55" stroke-width="1.2" transform="translate(0.9 1)" />
    <path d="M 149 154 L 178 168 L 198 162 L 224 176 M 178 168 L 171 190" stroke="#333e39" stroke-opacity="0.68" stroke-width="1.25" />

    <path d="M 303 180 L 332 168 L 356 174 L 384 162" stroke="#eef3f0" stroke-opacity="0.52" stroke-width="1.15" transform="translate(0.9 1)" />
    <path d="M 303 180 L 332 168 L 356 174 L 384 162" stroke="#333e39" stroke-opacity="0.66" stroke-width="1.2" />

    <path d="M 442 165 L 466 178 L 486 174" stroke="#333e39" stroke-opacity="0.62" stroke-width="1.15" />
  </g>

  <!-- Multi-scale 3D asteroid impact craters -->
  ${CRATERS.map(renderCrater).join('')}

  <!-- Subtle dark chondrite & warm pallasite mineral inclusions -->
  <g fill="#3a4540" fill-opacity="0.48">
    <circle cx="18" cy="22" r="1.4" />
    <circle cx="74" cy="34" r="1.2" />
    <circle cx="134" cy="84" r="1.6" />
    <circle cx="204" cy="28" r="1.3" />
    <circle cx="274" cy="94" r="1.5" />
    <circle cx="342" cy="88" r="1.3" />
    <circle cx="418" cy="24" r="1.5" />
    <circle cx="462" cy="92" r="1.3" />
    <circle cx="68" cy="142" r="1.5" />
    <circle cx="182" cy="214" r="1.4" />
    <circle cx="264" cy="212" r="1.5" />
    <circle cx="328" cy="136" r="1.3" />
    <circle cx="416" cy="212" r="1.4" />
    <circle cx="478" cy="138" r="1.3" />
  </g>
  <g fill="#dfaf62" fill-opacity="0.42">
    <polygon points="61,56 64,54 65,58 62,59" />
    <polygon points="228,46 231,44 232,48 229,49" />
    <polygon points="368,66 371,64 372,68 369,69" />
    <polygon points="116,178 119,176 120,180 117,181" />
    <polygon points="338,194 341,192 342,196 339,197" />
    <polygon points="464,154 467,152 468,156 465,157" />
  </g>
</svg>`

const METEORITE_DATA_URI = `url("data:image/svg+xml,${encodeURIComponent(METEORITE_SURFACE_SVG)}")`

/**
 * Bespoke Sculpted Meteorite / Asteroid Monolith Logotype ("NGUYEN / VAN PHUOC"):
 * - Seamless 520x240 vector asteroid geology map (chiseled stone facets, 27 multi-scale
 *   3D concave impact craters, branching rock fissures, and chondrite/pallasite flecks)
 *   staggered in world-space across all spans so 'O' and 'C' never repeat polka-dots.
 * - Clean chiseled rock-edge SVG filter (`#meteorite-stone` / `#meteorite-stone-vi`):
 *   crisp notched/chipped asteroid silhouette + weathered dark fusion-crust rim +
 *   smooth monolithic 3D overhead stone shading (zero crumpled tin-foil noise!) +
 *   2-tier dark basalt cliff extrusion.
 */
export function CosmicHeroTitle({ line1, line2, locale }: CosmicHeroTitleProps) {
  const targetChar = locale === 'vi' ? 'Ớ' : 'O'
  const oIndex = line2.lastIndexOf(targetChar)
  const beforeO = oIndex >= 0 ? line2.slice(0, oIndex) : line2
  const charO = oIndex >= 0 ? line2[oIndex] : ''
  const afterO = oIndex >= 0 ? line2.slice(oIndex + 1) : ''

  const titleStyle = {
    '--meteorite-surface': METEORITE_DATA_URI,
  } as CSSProperties

  return (
    <h1
      id="hero-title"
      className="cosmic-hero-title"
      style={titleStyle}
      aria-label={`${line1} ${line2}`}
    >
      {/* Hidden SVG Chiseled Asteroid Silhouette & Matte Monolithic Bevel Filters */}
      <svg className="meteorite-svg-defs" width="0" height="0" aria-hidden="true">
        <defs>
          {[
            { id: 'meteorite-stone', macroScale: 7.4, chipScale: 3.1, erodeRadius: 1.4 },
            { id: 'meteorite-stone-vi', macroScale: 5.2, chipScale: 2.1, erodeRadius: 1.0 },
          ].map(({ id, macroScale, chipScale, erodeRadius }) => (
            <filter
              key={id}
              id={id}
              x="-35%"
              y="-28%"
              width="170%"
              height="160%"
              colorInterpolationFilters="sRGB"
            >
              {/* 1A. Broad carved stone ledges & uneven asteroid contour (2 octaves = solid rock, no fuzz) */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.032 0.042"
                numOctaves="2"
                seed="14"
                result="macroRockEdge"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="macroRockEdge"
                scale={macroScale}
                xChannelSelector="R"
                yChannelSelector="G"
                result="hewnStone"
              />

              {/* 1B. Crisp angular rock chips along the border (medium-coarse, zero tin-foil ripples) */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.086 0.098"
                numOctaves="2"
                seed="41"
                result="edgeChips"
              />
              <feDisplacementMap
                in="hewnStone"
                in2="edgeChips"
                scale={chipScale}
                xChannelSelector="G"
                yChannelSelector="B"
                result="displacedStone"
              />

              {/* Snap into a razor-crisp chiseled rock silhouette */}
              <feComponentTransfer in="displacedStone" result="crispStone">
                <feFuncA type="linear" slope="7.2" intercept="-2.65" />
              </feComponentTransfer>
              <feColorMatrix
                in="crispStone"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="rockMask"
              />

              {/* 2. Broad, smooth monolithic 3D rock volume + perimeter bevel (NO noisy bump static!) */}
              <feGaussianBlur in="rockMask" stdDeviation="2.4" result="edgeBevelDome" />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.02"
                numOctaves="2"
                seed="29"
                result="broadPlanes"
              />
              <feGaussianBlur in="broadPlanes" stdDeviation="1.4" result="smoothPlanes" />
              <feComposite
                in="edgeBevelDome"
                in2="smoothPlanes"
                operator="arithmetic"
                k1="0"
                k2="0.45"
                k3="0.55"
                k4="0"
                result="monolithHeight"
              />

              <feDiffuseLighting
                in="monolithHeight"
                surfaceScale="1.85"
                diffuseConstant="1.14"
                lightingColor="#f4f7f5"
                result="matteStoneLight"
              >
                <feDistantLight azimuth="252" elevation="52" />
              </feDiffuseLighting>

              {/* 3. Weathered dark fusion-crust rim hugging the chiseled outer edge */}
              <feMorphology
                in="rockMask"
                operator="erode"
                radius={erodeRadius}
                result="innerCore"
              />
              <feGaussianBlur in="innerCore" stdDeviation="1.5" result="softCore" />
              <feComponentTransfer in="softCore" result="rimAlpha">
                <feFuncA type="linear" slope="0.34" intercept="0.66" />
              </feComponentTransfer>
              <feColorMatrix
                in="rimAlpha"
                type="matrix"
                values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 0 1"
                result="fusionRim"
              />

              {/* Combine crisp vector craters & cracks + matte 3D stone volume + dark fusion rim */}
              <feBlend in="matteStoneLight" in2="crispStone" mode="multiply" result="litMonolith" />
              <feBlend in="fusionRim" in2="litMonolith" mode="multiply" result="rimmedMeteorite" />
              <feComposite
                in="rimmedMeteorite"
                in2="rockMask"
                operator="in"
                result="carvedMeteorite"
              />

              {/* 4. Two-Tier Chiseled 3D Dark Basalt Cliff & Gallery Drop Shadow */}
              <feOffset in="rockMask" dx="2.2" dy="3.2" result="midCliffOffset" />
              <feFlood floodColor="#2d3934" floodOpacity="0.98" result="midCliffColor" />
              <feComposite
                in="midCliffColor"
                in2="midCliffOffset"
                operator="in"
                result="midRockCliff"
              />

              <feOffset in="rockMask" dx="4.4" dy="6.2" result="deepCliffOffset" />
              <feFlood floodColor="#121916" floodOpacity="0.98" result="deepCliffColor" />
              <feComposite
                in="deepCliffColor"
                in2="deepCliffOffset"
                operator="in"
                result="deepRockCliff"
              />

              <feDropShadow
                in="deepRockCliff"
                dx="0"
                dy="8"
                stdDeviation="6"
                floodColor="#020504"
                floodOpacity="0.86"
                result="cliffWithShadow"
              />

              <feMerge>
                <feMergeNode in="cliffWithShadow" />
                <feMergeNode in="midRockCliff" />
                <feMergeNode in="carvedMeteorite" />
              </feMerge>
            </filter>
          ))}
        </defs>
      </svg>

      {/* Floating faceted meteorite boulders & calved stone chips drifting off the letters */}
      <svg
        className="meteorite-debris-field"
        viewBox="0 0 680 280"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse
          cx="318"
          cy="142"
          rx="320"
          ry="80"
          fill="none"
          stroke="rgba(168, 188, 180, 0.18)"
          strokeWidth="1"
          strokeDasharray="2 6"
          transform="rotate(-10 318 142)"
        />
        {/* Cratered meteorite chunk 1 (top-left of N) */}
        <g className="debris-shard debris-shard--1">
          <polygon points="4,19 11,11 21,13 25,21 18,28 8,26" fill="#a8b6b0" />
          <polygon points="15,12 21,13 25,21 18,28 14,20" fill="#46534e" />
          <circle cx="11" cy="19" r="2.1" fill="#35403c" />
          <circle cx="15" cy="16" r="1.1" fill="#dfaf62" />
        </g>
        {/* Cratered meteorite chunk 2 (upper-right of NGUYEN) */}
        <g className="debris-shard debris-shard--2">
          <polygon points="442,31 451,23 461,26 465,36 455,44 444,40" fill="#b2c0ba" />
          <polygon points="454,24 461,26 465,36 455,44 451,34" fill="#414e49" />
          <circle cx="449" cy="33" r="2.2" fill="#343f3b" />
          <circle cx="456" cy="30" r="1.2" fill="#42d3a5" />
        </g>
        {/* Jagged rock splinter 3 (between NGUYEN and VAN) */}
        <g className="debris-shard debris-shard--3">
          <polygon points="38,131 46,126 53,131 50,139 41,138" fill="#92a29b" />
          <polygon points="46,126 53,131 50,139 46,133" fill="#3f4b47" />
        </g>
        {/* Cratered meteorite boulderlet 4 (off right of PHUOC) */}
        <g className="debris-shard debris-shard--4">
          <polygon points="620,160 629,153 639,157 642,167 632,174 622,170" fill="#a6b5af" />
          <polygon points="631,154 639,157 642,167 632,174 629,164" fill="#3d4945" />
          <circle cx="627" cy="163" r="2" fill="#313c38" />
        </g>
        <polygon points="184,6 191,3 194,9 187,12" fill="#83938c" opacity="0.85" />
        <polygon points="296,126 303,122 306,128 299,131" fill="#91a19a" opacity="0.82" />
        <polygon points="498,266 506,263 509,269 501,272" fill="#7c8b85" opacity="0.8" />
        <circle cx="28" cy="8" r="1.5" fill="#dfaf62" opacity="0.7" />
        <circle cx="472" cy="52" r="1.4" fill="#9fb2ab" opacity="0.7" />
        <circle cx="614" cy="144" r="1.6" fill="#dfaf62" opacity="0.65" />
      </svg>

      {/* LINE 1: NGUYEN / NGUYỄN — Chiseled & Cratered Meteorite Monolith */}
      <span className="hero-name-line hero-anim hero-anim--1 cosmic-line-1" aria-hidden="true">
        <span className="meteorite-text meteorite-text--l1">{line1}</span>
      </span>

      {/* LINE 2: VAN PHU[O]C / VĂN PHƯ[Ớ]C — Cratered Meteorite + Rocky Asteroid Belt Ring */}
      <span className="hero-name-line hero-anim hero-anim--2 cosmic-line-2" aria-hidden="true">
        <span className="meteorite-text meteorite-text--l2a">{beforeO}</span>

        {charO && (
          <span className="cosmic-planet-o">
            {/* Back arc of dusty rocky asteroid belt (behind 'O') */}
            <svg className="o-ring o-ring--back" viewBox="0 0 140 80">
              <path
                d="M 10 40 A 60 17 0 0 1 130 40"
                fill="none"
                stroke="rgba(164, 182, 175, 0.42)"
                strokeWidth="2.6"
                strokeDasharray="5 3 2 4"
                strokeLinecap="round"
              />
            </svg>

            {/* Real font glyph 'O' / 'Ớ' in seamless world-space meteorite stone */}
            <span className="meteorite-text meteorite-text--o cosmic-o-char">{charO}</span>

            {/* Front arc of rocky asteroid belt + orbiting craggy asteroid moonlets */}
            <svg className="o-ring o-ring--front" viewBox="0 0 140 80">
              <defs>
                <linearGradient id="asteroidBeltGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8fa39b" />
                  <stop offset="48%" stopColor="#e8dfd0" />
                  <stop offset="100%" stopColor="#cfa35c" />
                </linearGradient>
              </defs>
              <path
                d="M 130 40 A 60 17 0 0 1 10 40"
                fill="none"
                stroke="url(#asteroidBeltGrad)"
                strokeWidth="2.8"
                strokeDasharray="8 3 3 4 11 3"
                strokeLinecap="round"
              />
              <g className="o-ring-moon">
                <polygon points="37,52 44,49 48,55 42,60 36,57" fill="#d8cfc0" />
                <polygon points="44,49 48,55 42,60 41,54" fill="#686256" />
              </g>
              <polygon points="94,53 99,51 101,56 96,58" fill="#dfaf62" />
            </svg>
          </span>
        )}

        <span className="meteorite-text meteorite-text--c">{afterO}</span>
      </span>
    </h1>
  )
}
