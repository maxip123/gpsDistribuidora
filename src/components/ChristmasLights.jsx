import React from 'react';

// Guirnalda de luces que cuelga debajo de la barra de navegación.
const COLORS = ['#e23b4a', '#f4c24d', '#2fa36b', '#5cb8e8'];
const SEGMENTS = 30;

// Bombitas sobre la curva Q(48,22) de cada tramo: posición y ángulo de la tangente.
const BULBS = [
  { x: 20, y: 8.6, rot: -24 },
  { x: 48, y: 12, rot: 0 },
  { x: 76, y: 8.6, rot: 24 },
];

export default function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="xmas-lights pointer-events-none absolute left-0 right-0 top-full h-7 overflow-hidden"
    >
      <div className="flex w-max">
        {Array.from({ length: SEGMENTS }).map((_, s) => (
          <svg key={s} width="96" height="28" viewBox="0 0 96 28" className="shrink-0 block">
            <path d="M0 2 Q48 22 96 2" fill="none" stroke="#4a6b58" strokeWidth="1.5" />
            {BULBS.map((b, i) => {
              const color = COLORS[(s * 3 + i) % COLORS.length];
              return (
                <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`}>
                  <rect x="-1.6" y="0" width="3.2" height="3" rx="0.6" fill="#2b3b33" />
                  <ellipse
                    className="xmas-bulb"
                    style={{ '--bulb': color, animationDelay: `${((s * 3 + i) % 7) * 0.45}s` }}
                    cx="0"
                    cy="7.5"
                    rx="3"
                    ry="4.6"
                    fill={color}
                  />
                  <ellipse cx="-0.9" cy="6" rx="0.8" ry="1.6" fill="#fff" opacity="0.55" />
                </g>
              );
            })}
          </svg>
        ))}
      </div>
    </div>
  );
}
