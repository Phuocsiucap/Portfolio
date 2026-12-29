import { useEffect, useRef } from 'react'

const POSTER_STARS = [
  // Far-left edge & upper-left sky
  { x: '1.8%', y: '18px', size: 2, delay: '0s', dur: '5.2s', tone: 'gold' },
  { x: '3.2%', y: '76px', size: 1.8, delay: '-1.8s', dur: '6.4s', tone: 'cyan' },
  { x: '2.1%', y: '132px', size: 1.6, delay: '-3.4s', dur: '7.1s', tone: 'ivory' },
  { x: '3.6%', y: '188px', size: 2, delay: '-0.9s', dur: '5.9s', tone: 'emerald' },
  { x: '7.5%', y: '28px', size: 1.8, delay: '-2.6s', dur: '6.8s', tone: 'ivory' },
  { x: '15.5%', y: '11px', size: 2.2, delay: '-4.2s', dur: '6.2s', tone: 'gold' },
  { x: '25.5%', y: '22px', size: 1.6, delay: '-1.3s', dur: '8s', tone: 'ivory' },
  { x: '36.5%', y: '12px', size: 2.1, delay: '-3.6s', dur: '6.8s', tone: 'emerald' },
  { x: '34%', y: '38px', size: 1.5, delay: '-5.4s', dur: '7.5s', tone: 'ivory' },
  { x: '46%', y: '18px', size: 1.8, delay: '-0.8s', dur: '5.8s', tone: 'gold' },
  { x: '53.5%', y: '22px', size: 2, delay: '-2.9s', dur: '6.4s', tone: 'cyan' },
  { x: '63.5%', y: '34px', size: 1.7, delay: '-4.7s', dur: '7.2s', tone: 'ivory' },
  { x: '67.5%', y: '13px', size: 2.2, delay: '-1.7s', dur: '5.9s', tone: 'gold' },
  { x: '77.5%', y: '26px', size: 1.8, delay: '-3.3s', dur: '8.4s', tone: 'emerald' },
  { x: '85.5%', y: '14px', size: 2, delay: '-5.1s', dur: '6.6s', tone: 'ivory' },
  // Far-right edge & upper-right gutter
  { x: '96.2%', y: '18px', size: 2.1, delay: '-1.1s', dur: '5.7s', tone: 'gold' },
  { x: '97.8%', y: '72px', size: 1.8, delay: '-3.9s', dur: '6.9s', tone: 'cyan' },
  { x: '96.5%', y: '146px', size: 1.9, delay: '-2.2s', dur: '6.3s', tone: 'emerald' },
  { x: '98.1%', y: '196px', size: 1.6, delay: '-4.6s', dur: '7.4s', tone: 'ivory' },
] as const

const OUTER_MARGIN_STARS = [
  // Left outer viewport margin (x: 1%..10%)
  { x: '2.2%', y: '4%', size: 2.2, delay: '-0.6s', dur: '5.8s', tone: 'gold' },
  { x: '5.8%', y: '8%', size: 1.8, delay: '-2.4s', dur: '6.6s', tone: 'cyan' },
  { x: '8.6%', y: '3.2%', size: 2, delay: '-4.1s', dur: '7.2s', tone: 'ivory' },
  { x: '3.4%', y: '15%', size: 1.7, delay: '-1.5s', dur: '6.1s', tone: 'emerald' },
  { x: '7.4%', y: '19%', size: 2.3, delay: '-3.2s', dur: '5.4s', tone: 'gold' },
  { x: '2.6%', y: '26%', size: 1.8, delay: '-5.0s', dur: '7.6s', tone: 'ivory' },
  { x: '6.5%', y: '31%', size: 2, delay: '-1.9s', dur: '6.5s', tone: 'cyan' },
  { x: '4.1%', y: '39%', size: 1.6, delay: '-3.7s', dur: '7.0s', tone: 'emerald' },
  // Right outer viewport margin (x: 90%..99%)
  { x: '91.5%', y: '3.5%', size: 2, delay: '-1.2s', dur: '6.2s', tone: 'cyan' },
  { x: '95.2%', y: '7.5%', size: 2.3, delay: '-3.5s', dur: '5.6s', tone: 'gold' },
  { x: '97.8%', y: '4.2%', size: 1.7, delay: '-0.4s', dur: '6.9s', tone: 'ivory' },
  { x: '92.8%', y: '14%', size: 1.9, delay: '-2.8s', dur: '7.3s', tone: 'emerald' },
  { x: '96.6%', y: '20%', size: 2.1, delay: '-4.5s', dur: '5.9s', tone: 'gold' },
  { x: '93.4%', y: '27%', size: 1.7, delay: '-1.7s', dur: '6.7s', tone: 'ivory' },
  { x: '97.2%', y: '33%', size: 2, delay: '-3.9s', dur: '6.3s', tone: 'cyan' },
  { x: '94.5%', y: '41%', size: 1.6, delay: '-0.8s', dur: '7.5s', tone: 'emerald' },
] as const

interface WaterDropWave {
  xRatio: number
  yRatio: number
  bornAt: number
  duration: number
  maxRadiusRatio: number
  hueShift: 'emerald' | 'cyan' | 'gold'
}

/**
 * Outer viewport left & right wing cosmos (crescent moon, spiral galaxy,
 * constellations, space probe, twin planets, space telescope, asteroids,
 * shooting stars, and shimmering water glints along both side margins).
 */
export function OuterWingCosmos() {
  return (
    <div className="outer-wing-cosmos" aria-hidden="true">
      {/* Left & Right Nebula Edge Glows */}
      <div className="wing-nebula wing-nebula--left" />
      <div className="wing-nebula wing-nebula--right" />

      {/* Outer Margin Starfield */}
      {OUTER_MARGIN_STARS.map((star, idx) => (
        <span
          key={idx}
          className={`cosmos-star cosmos-star--${star.tone}`}
          style={{
            left: star.x,
            top: star.y,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.dur,
          }}
        />
      ))}

      {/* Left Wing Constellation: Astronomical Orion (The Hunter — hourglass, 3-star belt, head, club & bow) */}
      <svg className="wing-constellation wing-constellation--left" viewBox="0 0 104 188">
        <g
          fill="none"
          stroke="rgba(186, 228, 232, 0.28)"
          strokeWidth="0.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Head triangle (Meissa -> Betelgeuse & Bellatrix) */}
          <path d="M 24 48 L 50 26 L 74 54" />
          {/* Upper torso -> 3-star Belt -> lower hourglass legs */}
          <path d="M 24 48 L 41 95 L 29 144 L 78 150 L 59 89 L 74 54" />
          {/* Orion's Belt (Alnitak - Alnilam - Mintaka) & Sword */}
          <path d="M 41 95 L 50 92 L 59 89 M 50 92 L 52 114" />
          {/* Raised club (left) */}
          <path d="M 24 48 L 15 26 L 11 11 M 15 26 L 23 13" />
          {/* Curved bow / shield arc (right) */}
          <path d="M 74 54 L 91 62 M 86 42 L 90 52 L 91 62 L 89 74 L 84 84" />
        </g>
        {/* Pinpoint astronomical stars by magnitude */}
        <circle cx="24" cy="48" r="1.7" fill="#f5cfa0" />
        <circle cx="78" cy="150" r="1.7" fill="#dff6ff" />
        <circle cx="74" cy="54" r="1.35" fill="#e6f4f1" />
        <circle cx="29" cy="144" r="1.3" fill="#e6f4f1" />
        <circle cx="41" cy="95" r="1.25" fill="#dff6ff" />
        <circle cx="50" cy="92" r="1.4" fill="#ffffff" />
        <circle cx="59" cy="89" r="1.25" fill="#dff6ff" />
        <circle cx="50" cy="26" r="1.05" fill="#d4ece8" />
        <circle cx="52" cy="114" r="1.0" fill="#a8e4dc" />
        <circle cx="15" cy="26" r="0.95" fill="#d4ece8" />
        <circle cx="11" cy="11" r="0.9" fill="#d4ece8" />
        <circle cx="23" cy="13" r="0.9" fill="#d4ece8" />
        <circle cx="86" cy="42" r="0.85" fill="#cfe8e4" />
        <circle cx="90" cy="52" r="0.9" fill="#cfe8e4" />
        <circle cx="91" cy="62" r="1.05" fill="#cfe8e4" />
        <circle cx="89" cy="74" r="0.9" fill="#cfe8e4" />
        <circle cx="84" cy="84" r="0.85" fill="#cfe8e4" />
      </svg>

      {/* Right Wing Constellation: Astronomical Scorpius (3-star head arc, Antares, Sargas & Shaula-Lesath hook) */}
      <svg className="wing-constellation wing-constellation--right" viewBox="0 0 104 188">
        <g
          fill="none"
          stroke="rgba(216, 228, 222, 0.28)"
          strokeWidth="0.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* 3-star Northern Crown / Claws (Acrab, Dschubba, Pi Sco) -> Sigma -> Antares -> Tail Hook */}
          <path d="M 24 20 L 36 44 M 15 36 L 36 44 M 21 54 L 36 44 L 47 57 L 56 71 L 63 94 L 60 116 L 51 138 L 64 154 L 81 150 L 87 132 L 77 119 L 72 122" />
          <path d="M 24 20 L 15 36 L 21 54" strokeOpacity="0.5" strokeDasharray="1.8 2.4" />
        </g>
        <circle cx="24" cy="20" r="1.25" fill="#dff6ff" />
        <circle cx="15" cy="36" r="1.35" fill="#e6f4f1" />
        <circle cx="21" cy="54" r="1.2" fill="#dff6ff" />
        <circle cx="36" cy="44" r="1.15" fill="#d8ece8" />
        <circle cx="47" cy="57" r="1.75" fill="#f5c98e" />
        <circle cx="56" cy="71" r="1.15" fill="#d8ece8" />
        <circle cx="63" cy="94" r="1.3" fill="#e6f4f1" />
        <circle cx="60" cy="116" r="1.2" fill="#cfe8e4" />
        <circle cx="51" cy="138" r="1.2" fill="#cfe8e4" />
        <circle cx="64" cy="154" r="1.25" fill="#dff6ff" />
        <circle cx="81" cy="150" r="1.45" fill="#eef6f3" />
        <circle cx="87" cy="132" r="1.15" fill="#cfe8e4" />
        <circle cx="77" cy="119" r="1.5" fill="#fff2d6" />
        <circle cx="72" cy="122" r="1.05" fill="#dff6ff" />
      </svg>

      {/* Left Outer Margin Objects */}
      {/* L1. Glowing Crescent Moon */}
      <div className="cosmos-item wing-crescent">
        <svg viewBox="0 0 28 28">
          <path
            d="M19.5 4.2 A10.5 10.5 0 1 0 23.2 19.8 A8.4 8.4 0 1 1 19.5 4.2 Z"
            fill="#f7dfb0"
          />
          <circle cx="20.5" cy="9.5" r="1.2" fill="#78d8e8" />
        </svg>
      </div>

      {/* L2. Rotating Spiral Galaxy */}
      <div className="cosmos-item wing-galaxy">
        <svg viewBox="0 0 36 36">
          <g className="galaxy-spin">
            <path
              d="M18 18 C21 13 28 14 29 20 C30 26 22 31 14 28 C7 25 6 16 11 10"
              fill="none"
              stroke="rgba(120, 216, 232, 0.58)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M18 18 C15 23 8 22 7 16 C6 10 14 5 22 8 C29 11 30 20 25 26"
              fill="none"
              stroke="rgba(242, 203, 134, 0.55)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="3.2" fill="#fff4d4" />
          </g>
        </svg>
      </div>

      {/* L3. Deep-Space Dish Probe (Voyager) */}
      <div className="cosmos-item wing-probe">
        <svg viewBox="0 0 30 26">
          <line x1="15" y1="13" x2="27" y2="23" stroke="#96b8b0" strokeWidth="1" />
          <line x1="15" y1="13" x2="4" y2="21" stroke="#96b8b0" strokeWidth="1" />
          <ellipse
            cx="14"
            cy="11"
            rx="7.5"
            ry="3.4"
            transform="rotate(-28 14 11)"
            fill="#dce8e3"
            stroke="#78d8e8"
            strokeWidth="1"
          />
          <line x1="11" y1="7" x2="7.5" y2="2.5" stroke="#f2cb86" strokeWidth="1" />
          <circle className="station-beacon" cx="7.2" cy="2.2" r="1.4" fill="#f2cb86" />
        </svg>
      </div>

      {/* L4. Glowing Twin-Tail Fiery Meteorite */}
      <div className="cosmos-item wing-comet">
        <svg viewBox="0 0 52 28">
          <defs>
            <linearGradient id="meteorFlame" x1="0%" y1="30%" x2="100%" y2="65%">
              <stop offset="0%" stopColor="rgba(120, 216, 232, 0)" />
              <stop offset="52%" stopColor="rgba(66, 211, 165, 0.35)" />
              <stop offset="85%" stopColor="rgba(242, 203, 134, 0.78)" />
              <stop offset="100%" stopColor="#fff6dc" />
            </linearGradient>
          </defs>
          <polygon points="2,4 39,13 35,21 6,11" fill="url(#meteorFlame)" />
          {/* Craggy burning meteorite boulder head */}
          <polygon
            points="35,11 42,9 48,13 47,20 40,23 34,19"
            fill="#c8d2ce"
            stroke="#f7d58b"
            strokeWidth="0.9"
          />
          <polygon points="42,9 48,13 47,20 40,23 41,15" fill="#5e6b66" />
          <circle cx="39" cy="15" r="1.8" fill="#3f4a46" />
          <circle cx="43.5" cy="18" r="1.2" fill="#38423e" />
        </svg>
      </div>

      {/* L5. Large Tumbling Cratered Meteorite Boulder (Left Outer Margin) */}
      <div className="cosmos-item wing-meteorite-left">
        <svg viewBox="0 0 48 40">
          <defs>
            <linearGradient id="rockLitL" x1="15%" y1="10%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#e8eeeb" />
              <stop offset="48%" stopColor="#9aa8a2" />
              <stop offset="100%" stopColor="#3c4743" />
            </linearGradient>
          </defs>
          {/* Irregular chiseled meteorite silhouette */}
          <polygon
            points="12,5 28,3 41,10 45,23 37,35 20,37 8,30 4,16"
            fill="url(#rockLitL)"
            stroke="rgba(226, 236, 232, 0.35)"
            strokeWidth="0.8"
          />
          {/* Shaded lower-right rock facets */}
          <polygon
            points="28,3 41,10 45,23 37,35 24,22"
            fill="rgba(24, 34, 30, 0.45)"
          />
          <polygon
            points="4,16 24,22 37,35 20,37 8,30"
            fill="rgba(16, 24, 21, 0.52)"
          />
          {/* Pallasite golden-emerald mineral fissure vein */}
          <polyline
            points="15,12 23,18 21,26"
            fill="none"
            stroke="#dfaf62"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.8"
          />
          {/* 3D Impact craters (dark pit + sunlit lower rim) */}
          <circle cx="17" cy="13" r="4.2" fill="#46524d" />
          <path d="M13.5 15 A 4.2 4.2 0 0 0 20.8 14.5" fill="none" stroke="#dce5e1" strokeWidth="0.9" />
          <circle cx="31" cy="18" r="3.1" fill="#343f3b" />
          <path d="M28.5 19.6 A 3.1 3.1 0 0 0 33.6 19.4" fill="none" stroke="#b9c6c0" strokeWidth="0.8" />
          <circle cx="20" cy="28" r="2.5" fill="#2d3733" />
          {/* Companion mini pebble */}
          <polygon points="42,31 46,30 47,34 43,35" fill="#9aa8a2" />
        </svg>
      </div>

      {/* Right Outer Margin Objects */}
      {/* R1. Orbital Space Telescope (Hubble-style optical barrel + solar wings) */}
      <div className="cosmos-item wing-telescope">
        <svg viewBox="0 0 38 30">
          <g transform="rotate(-24 19 15)">
            {/* Top & bottom solar panels */}
            <rect
              x="14"
              y="2"
              width="7"
              height="8"
              rx="1"
              fill="rgba(120, 216, 232, 0.42)"
              stroke="#78d8e8"
              strokeWidth="0.9"
            />
            <rect
              x="14"
              y="20"
              width="7"
              height="8"
              rx="1"
              fill="rgba(120, 216, 232, 0.42)"
              stroke="#78d8e8"
              strokeWidth="0.9"
            />
            <line x1="17.5" y1="10" x2="17.5" y2="20" stroke="#f2cb86" strokeWidth="1.1" />
            {/* Cylindrical telescope body + wider front aperture barrel */}
            <rect x="8" y="11.5" width="14" height="7" rx="1.8" fill="#cfdcd7" />
            <rect x="20" y="10.2" width="8.5" height="9.6" rx="1.5" fill="#e8f0ed" stroke="#9ab4ab" strokeWidth="0.7" />
            {/* Glowing optical lens & open aperture */}
            <ellipse cx="28.5" cy="15" rx="1.8" ry="4.2" fill="#4cc3d9" stroke="#f2cb86" strokeWidth="0.8" />
            {/* Open aperture flap */}
            <line x1="28.2" y1="10.4" x2="33.5" y2="7.5" stroke="#f2cb86" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* R2. Rotating Orbital Ring Station */}
      <div className="cosmos-item wing-ring-station">
        <svg viewBox="0 0 34 34">
          <g className="galaxy-spin">
            <circle
              cx="17"
              cy="17"
              r="12"
              fill="none"
              stroke="#9be6f5"
              strokeWidth="1.5"
              strokeDasharray="6 3"
            />
            <line x1="17" y1="5" x2="17" y2="29" stroke="#cadad4" strokeWidth="0.9" />
            <line x1="5" y1="17" x2="29" y2="17" stroke="#cadad4" strokeWidth="0.9" />
            <circle cx="17" cy="17" r="3.4" fill="#18332b" stroke="#f2cb86" strokeWidth="1.1" />
          </g>
        </svg>
      </div>

      {/* R3. Binary Orbiting Planets */}
      <div className="cosmos-item wing-binary">
        <span className="binary-orbit">
          <i className="binary-p1" />
          <b className="binary-p2" />
        </span>
      </div>

      {/* R4. Sculpted Cratered Meteorite Cluster (Right Outer Margin) */}
      <div className="cosmos-item wing-asteroids">
        <svg viewBox="0 0 50 40">
          <defs>
            <linearGradient id="rockLitR" x1="12%" y1="8%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#ecefed" />
              <stop offset="52%" stopColor="#94a39d" />
              <stop offset="100%" stopColor="#35403c" />
            </linearGradient>
          </defs>
          {/* Main cratered meteorite boulder */}
          <polygon
            points="10,7 26,4 38,12 40,25 30,35 14,34 5,23"
            fill="url(#rockLitR)"
            stroke="rgba(242, 203, 134, 0.32)"
            strokeWidth="0.8"
          />
          <polygon points="26,4 38,12 40,25 30,35 22,20" fill="rgba(18, 26, 23, 0.48)" />
          <circle cx="16" cy="15" r="3.8" fill="#434f4a" />
          <path d="M12.8 16.8 A 3.8 3.8 0 0 0 19.2 16.6" fill="none" stroke="#dde5e1" strokeWidth="0.85" />
          <circle cx="27" cy="24" r="2.8" fill="#2f3935" />
          <circle cx="14" cy="26" r="1.9" fill="#394540" />
          {/* Secondary companion meteorite chunk */}
          <polygon points="41,6 48,9 47,16 40,14" fill="#b8c4bf" />
          <polygon points="44,29 49,31 47,36 42,34" fill="#d8b97c" />
        </svg>
      </div>

      {/* Outer Left & Right Shooting Stars */}
      <span className="shooting-star shooting-star--wing-left" />
      <span className="shooting-star shooting-star--wing-right" />

      {/* Shimmering horizontal water-reflection bars on lower left & right margins */}
      <div className="wing-water-shimmer wing-water-shimmer--left">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="wing-water-shimmer wing-water-shimmer--right">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

/**
 * Miniature celestial diorama in the upper sky canopy AND left/right inner edges
 * of `.poster-sheet` so both edges feel rich even on narrower split-pane screens.
 */
export function UpperCosmosLayer() {
  return (
    <div className="cosmos-sky" aria-hidden="true">
      {/* Delicate orbital arcs spanning edge-to-edge */}
      <svg
        className="cosmos-orbits-svg"
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(242, 203, 134, 0.22)" />
            <stop offset="26%" stopColor="rgba(120, 216, 232, 0.2)" />
            <stop offset="50%" stopColor="rgba(242, 203, 134, 0.24)" />
            <stop offset="74%" stopColor="rgba(66, 211, 165, 0.2)" />
            <stop offset="100%" stopColor="rgba(120, 216, 232, 0.22)" />
          </linearGradient>
        </defs>
        <ellipse
          cx="600"
          cy="-65"
          rx="585"
          ry="165"
          fill="none"
          stroke="url(#orbitStroke)"
          strokeWidth="0.85"
          strokeDasharray="3 7"
        />
        <ellipse
          cx="600"
          cy="-92"
          rx="410"
          ry="142"
          fill="none"
          stroke="url(#orbitStroke)"
          strokeWidth="0.7"
          strokeDasharray="2 6"
        />
      </svg>

      {/* Twinkling starfield including left & right edge gutters */}
      {POSTER_STARS.map((star, idx) => (
        <span
          key={idx}
          className={`cosmos-star cosmos-star--${star.tone}`}
          style={{
            left: star.x,
            top: star.y,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.dur,
          }}
        />
      ))}

      {/* 4-point diamond glint stars (including both left & right edges!) */}
      <svg className="cosmos-sparkle cosmos-sparkle--edge-l" viewBox="0 0 16 16">
        <path
          d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
          fill="currentColor"
        />
      </svg>
      <svg className="cosmos-sparkle cosmos-sparkle--1" viewBox="0 0 16 16">
        <path
          d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
          fill="currentColor"
        />
      </svg>
      <svg className="cosmos-sparkle cosmos-sparkle--2" viewBox="0 0 16 16">
        <path
          d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
          fill="currentColor"
        />
      </svg>
      <svg className="cosmos-sparkle cosmos-sparkle--3" viewBox="0 0 16 16">
        <path
          d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
          fill="currentColor"
        />
      </svg>
      <svg className="cosmos-sparkle cosmos-sparkle--edge-r" viewBox="0 0 16 16">
        <path
          d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z"
          fill="currentColor"
        />
      </svg>

      {/* Occasional delicate shooting stars */}
      <span className="shooting-star shooting-star--1" />
      <span className="shooting-star shooting-star--2" />

      {/* LEFT EDGE & UPPER-LEFT GROUP */}
      {/* L-Edge 1. Crescent Moon at far top-left corner */}
      <div className="cosmos-item cosmos-crescent-left">
        <svg viewBox="0 0 24 24">
          <path
            d="M16.8 3.5 A9 9 0 1 0 20 17 A7.2 7.2 0 1 1 16.8 3.5 Z"
            fill="#f7dfb0"
          />
        </svg>
      </div>

      {/* L-Edge 2. Mini Spiral Galaxy near top-left */}
      <div className="cosmos-item cosmos-galaxy-left cosmos-hide-mobile">
        <svg viewBox="0 0 30 30">
          <g className="galaxy-spin">
            <path
              d="M15 15 C17.5 11 23 12 24 16.5 C25 21 18.5 25 12 22.5 C6.5 20 6 13 10 8.5"
              fill="none"
              stroke="rgba(120, 216, 232, 0.65)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M15 15 C12.5 19 7 18 6 13.5 C5 9 11.5 5 18 7.5 C23.5 10 24 17 20 21.5"
              fill="none"
              stroke="rgba(242, 203, 134, 0.6)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <circle cx="15" cy="15" r="2.6" fill="#fff4d4" />
          </g>
        </svg>
      </div>

      {/* L-Edge 3. Voyager Probe floating in far-left margin gutter */}
      <div className="cosmos-item cosmos-gutter-probe cosmos-hide-mobile">
        <svg viewBox="0 0 26 24">
          <line x1="13" y1="12" x2="23" y2="21" stroke="#9ab8b0" strokeWidth="0.95" />
          <line x1="13" y1="12" x2="4" y2="19" stroke="#9ab8b0" strokeWidth="0.95" />
          <ellipse
            cx="12.5"
            cy="10"
            rx="6.5"
            ry="2.8"
            transform="rotate(-26 12.5 10)"
            fill="#dce8e3"
            stroke="#78d8e8"
            strokeWidth="0.95"
          />
          <circle className="station-beacon" cx="7.5" cy="3.5" r="1.3" fill="#f2cb86" />
        </svg>
      </div>

      {/* 1. Distant Ice Planet */}
      <span className="cosmos-item cosmos-ice-planet" />

      {/* 2. Miniature Radiant Sun */}
      <div className="cosmos-item cosmos-sun">
        <span className="cosmos-sun-core" />
        <svg className="cosmos-sun-rays" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="11.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2.2 3.4"
          />
          <path
            d="M18 1.8v3.6M18 30.6v3.6M1.8 18h3.6M30.6 18h3.6M6.4 6.4l2.5 2.5M27.1 27.1l2.5 2.5M29.6 6.4l-2.5 2.5M8.9 27.1l-2.5 2.5"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 3. Sleek Star-Shuttle Spaceship (swept wings, twin engines & glass cockpit) */}
      <div className="cosmos-item cosmos-spaceship cosmos-hide-mobile">
        <svg viewBox="0 0 42 24">
          {/* Twin ion engine flames */}
          <polygon
            className="ship-thruster"
            points="2,9.5 10,8.2 10,10.8"
            fill="#78d8e8"
          />
          <polygon
            className="ship-thruster"
            points="2,14.5 10,13.2 10,15.8"
            fill="#f2cb86"
          />
          {/* Top & bottom swept starship wings */}
          <polygon points="12,9 17,2.5 24,9" fill="#4cc3d9" />
          <polygon points="12,15 17,21.5 24,15" fill="#2e8fa3" />
          {/* Twin rear engine pods */}
          <rect x="9.5" y="7.8" width="5" height="3" rx="1" fill="#8ea69e" />
          <rect x="9.5" y="13.2" width="5" height="3" rx="1" fill="#8ea69e" />
          {/* Main sleek fuselage */}
          <path
            d="M11 8.2 L28 8.2 C34 8.2 38.5 10.2 40 12 C38.5 13.8 34 15.8 28 15.8 L11 15.8 Z"
            fill="#eaf2ef"
            stroke="#78d8e8"
            strokeWidth="0.75"
          />
          {/* Tinted cockpit canopy + side portholes */}
          <path
            d="M28.5 9.6 C32.5 9.6 35.5 10.7 36.6 12 C35.5 13.3 32.5 14.4 28.5 14.4 Z"
            fill="#142b26"
            stroke="#f2cb86"
            strokeWidth="0.8"
          />
          <circle cx="23" cy="12" r="1.1" fill="#42d3a5" />
          <circle cx="18.5" cy="12" r="1.1" fill="#78d8e8" />
        </svg>
      </div>

      {/* 4. Faint Astronomical Ursa Major Constellation ("Chòm sao Đại Hùng / Bắc Đẩu" — closed Big Dipper
             trapezoid, Mizar-Alcor bent handle, geometric head kite & branching front/hind leg paws) */}
      <div className="cosmos-item cosmos-constellation-ursa">
        <svg viewBox="0 0 196 88">
          {/* Whisper-faint celestial atlas coordinate arc */}
          <path
            d="M 8 44 Q 98 8 188 38"
            fill="none"
            stroke="rgba(180, 224, 220, 0.12)"
            strokeWidth="0.5"
            strokeDasharray="2 4"
          />

          {/* Authentic IAU / Sky & Telescope Ursa Major polygonal & branching stick figure */}
          <g
            fill="none"
            stroke="rgba(198, 234, 230, 0.34)"
            strokeWidth="0.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Big Dipper Handle: Alkaid -> Mizar -> Alioth -> Megrez */}
            <path d="M 12 29 L 35 19 L 56 23 L 76 27" />
            {/* Closed Big Dipper Bowl Trapezoid: Megrez -> Dubhe -> Merak -> Phecda -> Megrez */}
            <path d="M 76 27 L 115 21 L 112 42 L 81 45 Z" stroke="rgba(214, 240, 236, 0.44)" />
            {/* Closed Bear Head & Neck Kite Polygon: Dubhe -> 23 UMa -> Muscida -> Upsilon -> Merak + neck strut */}
            <path d="M 115 21 L 143 17 L 174 23 L 141 38 L 112 42 M 143 17 L 141 38" />
            {/* Branching Forelegs & Twin Paws: Upsilon -> Theta -> Talitha & Kappa */}
            <path d="M 141 38 L 151 56 L 164 73 M 151 56 L 155 76" />
            {/* Two Branching Hind Legs & Paws: Phecda -> Chi -> Alula, and Phecda -> Psi -> Tania */}
            <path d="M 81 45 L 70 58 L 61 77 M 81 45 L 92 60 L 102 76" />
          </g>

          {/* Soft subtle halos around the 3 brightest Alpha/Epsilon/Eta stars only */}
          <circle cx="115" cy="21" r="3.4" fill="rgba(245, 222, 178, 0.16)" />
          <circle cx="56" cy="23" r="3.1" fill="rgba(216, 246, 255, 0.15)" />
          <circle cx="12" cy="29" r="3.0" fill="rgba(216, 246, 255, 0.14)" />

          {/* Big Dipper 7 core stars (scaled by real apparent magnitude) */}
          <circle className="ursa-alpha" cx="115" cy="21" r="1.65" fill="#fff2d6" />
          <circle cx="112" cy="42" r="1.4" fill="#e8f6f4" />
          <circle cx="81" cy="45" r="1.35" fill="#e8f6f4" />
          <circle cx="76" cy="27" r="1.15" fill="#d4ebe7" />
          <circle className="ursa-eps" cx="56" cy="23" r="1.6" fill="#eef9ff" />
          <circle cx="35" cy="19" r="1.4" fill="#e8f6f4" />
          {/* Famous Mizar-Alcor naked-eye double companion */}
          <circle cx="38.2" cy="16.2" r="0.75" fill="#bfe4e8" opacity="0.85" />
          <circle cx="12" cy="29" r="1.55" fill="#e6f6ff" />

          {/* Head, chest & leg stars (mag 3.0 - 3.8) */}
          <circle cx="143" cy="17" r="1.05" fill="#d2e9e5" />
          <circle cx="174" cy="23" r="1.25" fill="#f3e6cb" />
          <circle cx="141" cy="38" r="1.05" fill="#d2e9e5" />
          <circle cx="151" cy="56" r="1.2" fill="#dcefeC" />
          <circle cx="164" cy="73" r="1.2" fill="#e6f4f1" />
          <circle cx="155" cy="76" r="1.0" fill="#cbe4e0" />
          <circle cx="70" cy="58" r="1.05" fill="#d2e9e5" />
          <circle cx="61" cy="77" r="1.15" fill="#dcefeC" />
          <circle cx="92" cy="60" r="1.2" fill="#f2e4c8" />
          <circle cx="102" cy="76" r="1.2" fill="#e6f4f1" />

          {/* Faint surrounding mag-5 field stars for authentic star-chart depth */}
          <circle cx="24" cy="48" r="0.65" fill="#c8e2de" opacity="0.55" />
          <circle cx="48" cy="64" r="0.6" fill="#c8e2de" opacity="0.45" />
          <circle cx="126" cy="62" r="0.65" fill="#c8e2de" opacity="0.5" />
          <circle cx="184" cy="49" r="0.65" fill="#c8e2de" opacity="0.5" />
        </svg>
      </div>

      {/* 4b. Turquoise Exoplanet + Orbiting Golden Moon (tucked cleanly in upper-right pocket) */}
      <div className="cosmos-item cosmos-exoplanet cosmos-hide-mobile">
        <span className="exoplanet-body" />
        <span className="exoplanet-moon-orbit">
          <i className="exoplanet-moon" />
        </span>
      </div>

      {/* 5. Sleek Miniature Rocket */}
      <div className="cosmos-item cosmos-rocket">
        <svg viewBox="0 0 28 28">
          <g transform="rotate(38 14 14)">
            <path
              className="rocket-flame"
              d="M11.6 19.2 L14 25.4 L16.4 19.2 Z"
              fill="#f5cf86"
            />
            <path d="M10.4 15.4 L7.4 19.2 L11.2 18.4 Z" fill="#42d3a5" />
            <path d="M17.6 15.4 L20.6 19.2 L16.8 18.4 Z" fill="#42d3a5" />
            <path
              d="M14 3.2 C17.2 7.2 17.6 13.2 16.8 19 L11.2 19 C10.4 13.2 10.8 7.2 14 3.2 Z"
              fill="#eef5f2"
              stroke="#78d8e8"
              strokeWidth="0.7"
            />
            <path
              d="M14 3.2 C15.8 5.6 16.4 8 16.5 9.2 L11.5 9.2 C11.6 8 12.2 5.6 14 3.2 Z"
              fill="#dfaf62"
            />
            <circle cx="14" cy="12.2" r="1.9" fill="#132620" stroke="#78d8e8" strokeWidth="0.9" />
          </g>
        </svg>
      </div>

      {/* 6. Orbital Space Station */}
      <div className="cosmos-item cosmos-station cosmos-hide-mobile">
        <svg viewBox="0 0 40 22">
          <rect
            x="1.5"
            y="5.5"
            width="10.5"
            height="11"
            rx="1.2"
            fill="rgba(120, 216, 232, 0.36)"
            stroke="#90e2f0"
            strokeWidth="1"
          />
          <line x1="6.75" y1="5.5" x2="6.75" y2="16.5" stroke="#90e2f0" strokeWidth="0.75" />
          <line x1="1.5" y1="11" x2="12" y2="11" stroke="#90e2f0" strokeWidth="0.75" />
          <rect
            x="28"
            y="5.5"
            width="10.5"
            height="11"
            rx="1.2"
            fill="rgba(120, 216, 232, 0.36)"
            stroke="#90e2f0"
            strokeWidth="1"
          />
          <line x1="33.25" y1="5.5" x2="33.25" y2="16.5" stroke="#90e2f0" strokeWidth="0.75" />
          <line x1="28" y1="11" x2="38.5" y2="11" stroke="#90e2f0" strokeWidth="0.75" />
          <line x1="12" y1="11" x2="28" y2="11" stroke="#e2ece8" strokeWidth="1.3" />
          <rect
            x="15.5"
            y="7.5"
            width="9"
            height="7"
            rx="2.2"
            fill="#dbe7e2"
            stroke="#f2cb86"
            strokeWidth="1"
          />
          <circle className="station-beacon" cx="20" cy="4.6" r="1.6" fill="#f7d58b" />
        </svg>
      </div>

      {/* 7. Zero-Gravity Floating Astronaut */}
      <div className="cosmos-item cosmos-astronaut">
        <svg viewBox="0 0 24 26">
          <path
            d="M1.8 20 Q6.8 24 10 16"
            fill="none"
            stroke="rgba(210, 226, 218, 0.55)"
            strokeWidth="0.9"
            strokeDasharray="1.6 1.6"
          />
          <rect x="8.2" y="9.5" width="6.5" height="7.5" rx="1.5" fill="#8fa69d" />
          <rect x="10" y="10" width="6.5" height="7" rx="2.2" fill="#eef4f1" />
          <path
            d="M10.5 12 L7.4 14.6 M16.2 12 L19.4 10.1 M11.5 17 L10.2 21.2 M15 17 L16.9 20.8"
            stroke="#eef4f1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="6.5" r="3.9" fill="#f5f9f7" />
          <ellipse cx="14.4" cy="6.5" rx="2.3" ry="1.7" fill="#e6b663" />
        </svg>
      </div>

      {/* 8. Ringed Saturn Planet */}
      <div className="cosmos-item cosmos-saturn">
        <svg viewBox="0 0 42 26">
          <defs>
            <radialGradient id="saturnGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fae0a8" />
              <stop offset="55%" stopColor="#d19c4c" />
              <stop offset="100%" stopColor="#5e4219" />
            </radialGradient>
          </defs>
          <circle cx="21" cy="13" r="6.8" fill="url(#saturnGrad)" />
          <ellipse
            cx="21"
            cy="13"
            rx="17.5"
            ry="5.2"
            fill="none"
            stroke="#9ce4f2"
            strokeWidth="1.4"
            transform="rotate(-16 21 13)"
          />
        </svg>
      </div>

      {/* 10. Sculpted 3D Cratered Meteorite Boulder ("Cục thiên thạch" tumbling gently in sky) */}
      <div className="cosmos-item cosmos-meteorite-main">
        <svg viewBox="0 0 48 38">
          <defs>
            <linearGradient id="skyMeteoriteGrad" x1="14%" y1="8%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#f0f4f2" />
              <stop offset="44%" stopColor="#a9b7b1" />
              <stop offset="78%" stopColor="#586660" />
              <stop offset="100%" stopColor="#2b3531" />
            </linearGradient>
          </defs>
          {/* Chiseled polygonal asteroid boulder */}
          <polygon
            points="13,4 29,3 41,10 44,22 35,33 18,35 7,28 4,15"
            fill="url(#skyMeteoriteGrad)"
            stroke="rgba(235, 244, 240, 0.42)"
            strokeWidth="0.85"
          />
          {/* 3D dark fracture planes on right & bottom */}
          <polygon points="29,3 41,10 44,22 35,33 25,20" fill="rgba(18, 26, 23, 0.46)" />
          <polygon points="4,15 25,20 35,33 18,35 7,28" fill="rgba(12, 19, 17, 0.5)" />
          {/* Glowing pallasite golden-emerald mineral crack */}
          <polyline
            points="16,10 24,17 22,25"
            fill="none"
            stroke="#f2cb86"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <polyline
            points="24,17 30,15"
            fill="none"
            stroke="#42d3a5"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          {/* Deep 3D impact craters with sunlit rims */}
          <circle cx="15" cy="14" r="4" fill="#46534e" />
          <path d="M11.6 15.8 A 4 4 0 0 0 18.4 15.6" fill="none" stroke="#e4ece8" strokeWidth="0.9" />
          <circle cx="32" cy="18" r="3.2" fill="#333e3a" />
          <path d="M29.4 19.6 A 3.2 3.2 0 0 0 34.6 19.4" fill="none" stroke="#c0ccc7" strokeWidth="0.8" />
          <circle cx="19" cy="27" r="2.4" fill="#2c3632" />
          {/* Two tiny orbiting rock pebbles */}
          <polygon points="43,6 47,8 45,12 41,10" fill="#cfd8d4" />
          <circle cx="4" cy="31" r="1.6" fill="#dfaf62" />
        </svg>
      </div>

      {/* 11. Burning Fiery Meteoroid ("Thiên thạch bốc cháy" streaking softly in upper sky) */}
      <div className="cosmos-item cosmos-meteoroid-fire cosmos-hide-mobile">
        <svg viewBox="0 0 54 26">
          <defs>
            <linearGradient id="skyMeteorTail" x1="0%" y1="35%" x2="100%" y2="62%">
              <stop offset="0%" stopColor="rgba(120, 216, 232, 0)" />
              <stop offset="48%" stopColor="rgba(66, 211, 165, 0.36)" />
              <stop offset="82%" stopColor="rgba(242, 203, 134, 0.82)" />
              <stop offset="100%" stopColor="#fff7df" />
            </linearGradient>
          </defs>
          {/* Glowing atmospheric entry plasma tail */}
          <polygon points="1,5 41,11 37,20 5,12" fill="url(#skyMeteorTail)" />
          {/* Cratered meteorite rock core */}
          <polygon
            points="36,10 44,8 50,12 49,19 42,22 35,18"
            fill="#dce4e0"
            stroke="#f7d58b"
            strokeWidth="0.95"
          />
          <polygon points="44,8 50,12 49,19 42,22 42,14" fill="#596661" />
          <circle cx="40.5" cy="14" r="1.9" fill="#3e4945" />
          <circle cx="45" cy="17.5" r="1.3" fill="#343e3a" />
        </svg>
      </div>

      {/* RIGHT EDGE & UPPER-RIGHT GROUP */}
      {/* R-Edge 1. Hubble-style Space Telescope near top-right */}
      <div className="cosmos-item cosmos-telescope-right cosmos-hide-mobile">
        <svg viewBox="0 0 36 28">
          <g transform="rotate(-24 18 14)">
            <rect
              x="13"
              y="2"
              width="6.5"
              height="7.2"
              rx="1"
              fill="rgba(120, 216, 232, 0.42)"
              stroke="#78d8e8"
              strokeWidth="0.9"
            />
            <rect
              x="13"
              y="18.8"
              width="6.5"
              height="7.2"
              rx="1"
              fill="rgba(120, 216, 232, 0.42)"
              stroke="#78d8e8"
              strokeWidth="0.9"
            />
            <rect x="7.5" y="10.8" width="13" height="6.4" rx="1.6" fill="#cfdcd7" />
            <rect x="19" y="9.5" width="8" height="9" rx="1.4" fill="#e8f0ed" />
            <ellipse cx="27" cy="14" rx="1.6" ry="3.8" fill="#4cc3d9" stroke="#f2cb86" strokeWidth="0.8" />
            <line x1="26.8" y1="9.8" x2="31.8" y2="7.2" stroke="#f2cb86" strokeWidth="1.05" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* 9. Alien in Glass-Dome Saucer UFO */}
      <div className="cosmos-item cosmos-ufo">
        <svg viewBox="0 0 34 30">
          <polygon
            className="ufo-beam"
            points="12,16 22,16 27,29 7,29"
            fill="rgba(66, 211, 165, 0.24)"
          />
          <path
            d="M10.5 12.2 C10.5 5.8 23.5 5.8 23.5 12.2"
            fill="rgba(144, 228, 242, 0.28)"
            stroke="#9be6f5"
            strokeWidth="1"
          />
          <line x1="17" y1="6.8" x2="17" y2="4.9" stroke="#56eab7" strokeWidth="0.95" />
          <circle cx="17" cy="4.5" r="1" fill="#f7d58b" />
          <ellipse cx="17" cy="9.6" rx="2.5" ry="2.1" fill="#56eab7" />
          <circle cx="16" cy="9.5" r="0.55" fill="#07140f" />
          <circle cx="18" cy="9.5" r="0.55" fill="#07140f" />
          <ellipse
            cx="17"
            cy="13"
            rx="13"
            ry="3.5"
            fill="#cfdcd7"
            stroke="#f2cb86"
            strokeWidth="1"
          />
          <circle cx="10.5" cy="13" r="1" fill="#22b486" />
          <circle cx="17" cy="13.8" r="1" fill="#4cc3d9" />
          <circle cx="23.5" cy="13" r="1" fill="#dfaf62" />
        </svg>
      </div>

      {/* R-Edge 2. Rotating Ring Station in far-right margin gutter */}
      <div className="cosmos-item cosmos-gutter-ring cosmos-hide-mobile">
        <svg viewBox="0 0 30 30">
          <g className="galaxy-spin">
            <circle
              cx="15"
              cy="15"
              r="10.5"
              fill="none"
              stroke="#9be6f5"
              strokeWidth="1.35"
              strokeDasharray="5 2.8"
            />
            <line x1="15" y1="4.5" x2="15" y2="25.5" stroke="#cadad4" strokeWidth="0.8" />
            <line x1="4.5" y1="15" x2="25.5" y2="15" stroke="#cadad4" strokeWidth="0.8" />
            <circle cx="15" cy="15" r="2.8" fill="#18332b" stroke="#f2cb86" strokeWidth="1" />
          </g>
        </svg>
      </div>
    </div>
  )
}

/**
 * Photorealistic 90-degree perpendicular top-down water droplet & giant circular
 * wave simulation (`<canvas>`). Each droplet impact creates a realistic central
 * Worthington rebound bead followed by a dispersive 5-crest 3D refractive wave
 * packet (dark troughs + emerald/cyan glassy swells + wet specular crests)
 * expanding in true 360° circles to ~55%–65% of the page width.
 */
export function AmbientWaterRipples({ variant = 'poster' }: { variant?: 'outer' | 'poster' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (variant === 'outer') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      dpr = 1 // The ripples are soft gradients, so extra pixels only cost GPU time.
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement)
    window.addEventListener('resize', resize)

    const dropPresets: Omit<WaterDropWave, 'bornAt'>[] = [
      { xRatio: 0.5, yRatio: 0.58, duration: 17500, maxRadiusRatio: 0.36, hueShift: 'cyan' },
      { xRatio: 0.3, yRatio: 0.34, duration: 18500, maxRadiusRatio: 0.33, hueShift: 'emerald' },
      { xRatio: 0.68, yRatio: 0.76, duration: 17000, maxRadiusRatio: 0.35, hueShift: 'gold' },
      { xRatio: 0.4, yRatio: 0.82, duration: 19000, maxRadiusRatio: 0.36, hueShift: 'cyan' },
      { xRatio: 0.64, yRatio: 0.42, duration: 18000, maxRadiusRatio: 0.34, hueShift: 'emerald' },
    ]

    let presetIdx = 1
    const now0 = performance.now()
    // Pre-seed one calm, mid-expansion half-page ripple so the scene starts serene and unhurried
    const waves: WaterDropWave[] = [{ ...dropPresets[0], bornAt: now0 - 7800 }]
    let lastSpawn = now0 - 2200

    const drawWavePacket = (wave: WaterDropWave, now: number) => {
      const elapsed = now - wave.bornAt
      if (elapsed < 0 || elapsed > wave.duration) return

      const progress = elapsed / wave.duration
      const cx = wave.xRatio * width
      const cy = wave.yRatio * height
      // Diameter = 2 * maxRadius ≈ 66%–72% of poster width (occupies over half the page)
      const maxRadius = Math.max(width * wave.maxRadiusRatio, 280)

      // Slow, gentle, unhurried outward glide
      const easedFront = 1 - Math.pow(1 - progress, 1.42)
      const frontRadius = maxRadius * easedFront

      // Whisper-soft envelope: gentle fade-in and long, misty dissolve
      const envelope =
        progress < 0.1
          ? progress / 0.1
          : Math.pow(1 - (progress - 0.1) / 0.9, 1.35)

      const swellTint =
        wave.hueShift === 'gold'
          ? '232, 192, 118'
          : wave.hueShift === 'cyan'
            ? '92, 214, 232'
            : '56, 208, 162'

      // 3 wide-spaced concentric circular rings (132px calm water gap, ultra-soft widths)
      const crestOffsets = [0, 132, 264]
      const crestHalfWidths = [42, 35, 28]
      const crestStrengths = [1, 0.68, 0.42]

      for (let i = 0; i < crestOffsets.length; i++) {
        const r = frontRadius - crestOffsets[i] * (0.45 + 0.55 * easedFront)
        const hw = crestHalfWidths[i]
        if (r <= hw + 4) continue

        const a = envelope * crestStrengths[i]
        if (a <= 0.006) continue

        const rIn = Math.max(0.5, r - hw)
        const rOut = r + hw

        // Whisper-faint 360° liquid undulation (barely-there misty swell under the dark surface)
        const grad = ctx.createRadialGradient(cx, cy, rIn, cx, cy, rOut)
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)')
        grad.addColorStop(0.22, `rgba(1, 6, 5, ${(0.075 * a).toFixed(4)})`)
        grad.addColorStop(0.45, `rgba(${swellTint}, ${(0.024 * a).toFixed(4)})`)
        grad.addColorStop(0.53, `rgba(222, 250, 244, ${(0.038 * a).toFixed(4)})`)
        grad.addColorStop(0.63, `rgba(76, 195, 217, ${(0.02 * a).toFixed(4)})`)
        grad.addColorStop(0.82, `rgba(1, 6, 5, ${(0.082 * a).toFixed(4)})`)
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')

        ctx.beginPath()
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2)
        ctx.arc(cx, cy, rIn, 0, Math.PI * 2, true)
        ctx.fillStyle = grad
        ctx.fill()

        // Ultra-faint wet-glass breath on the leading ring only (no sharp line)
        if (i === 0) {
          ctx.save()
          ctx.beginPath()
          ctx.arc(cx, cy, r, -Math.PI * 0.78, -Math.PI * 0.22)
          ctx.strokeStyle = `rgba(235, 252, 248, ${(0.022 * a).toFixed(4)})`
          ctx.lineWidth = 1.4
          ctx.stroke()
          ctx.restore()
        }
      }

      // Barely-perceptible central droplet touch (0ms -> 1800ms)
      if (elapsed < 1800) {
        const jetT = elapsed / 1800
        const jetAlpha = Math.sin(jetT * Math.PI) * 0.15
        const beadRadius = 2.4 + Math.sin(jetT * Math.PI) * 2.6

        const pitGrad = ctx.createRadialGradient(cx, cy + 1.5, 0, cx, cy + 1.5, beadRadius * 3)
        pitGrad.addColorStop(0, `rgba(0, 5, 4, ${(0.22 * jetAlpha).toFixed(4)})`)
        pitGrad.addColorStop(0.6, `rgba(${swellTint}, ${(0.08 * jetAlpha).toFixed(4)})`)
        pitGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.beginPath()
        ctx.arc(cx, cy + 1.5, beadRadius * 3, 0, Math.PI * 2)
        ctx.fillStyle = pitGrad
        ctx.fill()

        const dropGrad = ctx.createRadialGradient(
          cx - beadRadius * 0.3,
          cy - beadRadius * 0.3,
          beadRadius * 0.1,
          cx,
          cy,
          beadRadius
        )
        dropGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.55 * jetAlpha).toFixed(4)})`)
        dropGrad.addColorStop(0.45, `rgba(180, 246, 236, ${(0.28 * jetAlpha).toFixed(4)})`)
        dropGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')

        ctx.beginPath()
        ctx.arc(cx, cy, beadRadius, 0, Math.PI * 2)
        ctx.fillStyle = dropGrad
        ctx.fill()
      }
    }

    let lastPaint = -Infinity
    const renderFrame = (now: number) => {
      if (!prefersReduced) rafId = requestAnimationFrame(renderFrame)
      if (now - lastPaint < 32) return // About 30 fps is enough for waves this slow.
      lastPaint = now
      ctx.clearRect(0, 0, width, height)

      // Spawn a single calm droplet only once every ~10.5 seconds
      if (!prefersReduced && now - lastSpawn > 10500) {
        const preset = dropPresets[presetIdx % dropPresets.length]
        presetIdx += 1
        waves.push({ ...preset, bornAt: now })
        lastSpawn = now
      }

      // Prune finished waves
      for (let i = waves.length - 1; i >= 0; i--) {
        if (now - waves[i].bornAt > waves[i].duration) {
          waves.splice(i, 1)
        }
      }

      for (const wave of waves) {
        drawWavePacket(wave, now)
      }
    }

    renderFrame(now0)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (ro) ro.disconnect()
    }
  }, [variant])

  if (variant === 'outer') {
    return (
      <div className="water-backdrop water-backdrop--outer" aria-hidden="true">
        <div className="water-caustic-horizon" />
      </div>
    )
  }

  return (
    <div className="water-backdrop water-backdrop--poster-full" aria-hidden="true">
      <canvas ref={canvasRef} className="water-simulation-canvas" />
    </div>
  )
}
