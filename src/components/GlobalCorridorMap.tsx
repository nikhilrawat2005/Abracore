"use client";

import { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { type PartnershipCorridor } from '../data/abracoreContent';

interface GlobalCorridorMapProps {
  corridors: PartnershipCorridor[];
  activeCorridorId: string;
  onSelectCorridor: (id: string) => void;
  backdropImage: string;
  backdropAlt: string;
}

const INDIA_HUB = { x: 642, y: 214 };

/**
 * Deterministic continent coordinate boxes in 960x440 projection space
 * used to generate an ultra-lightweight dot-matrix world backdrop with zero external GeoJSON.
 */
const LAND_BOXES: Array<[number, number, number, number]> = [
  // North America
  [110, 90, 275, 165],
  [145, 165, 255, 215],
  [185, 215, 235, 245],
  // South America
  [250, 250, 325, 315],
  [265, 315, 305, 385],
  // Europe
  [445, 85, 535, 148],
  [455, 148, 520, 165],
  // Africa
  [448, 175, 545, 245],
  [475, 245, 540, 330],
  // Middle East & Central Asia
  [538, 158, 610, 215],
  [550, 98, 725, 160],
  // India & South Asia
  [615, 175, 675, 245],
  // East & Southeast Asia
  [685, 130, 810, 215],
  [705, 215, 785, 265],
  // Australia
  [745, 295, 845, 358],
];

export function GlobalCorridorMap({
  corridors,
  activeCorridorId,
  onSelectCorridor,
  backdropImage,
  backdropAlt,
}: GlobalCorridorMapProps) {
  const dotMatrix = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = [];
    const step = 14;
    for (let x = 80; x <= 880; x += step) {
      for (let y = 70; y <= 395; y += step) {
        const inside = LAND_BOXES.some(
          ([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2
        );
        if (inside) {
          pts.push({ x, y });
        }
      }
    }
    return pts;
  }, []);

  const activeCorridor =
    corridors.find((c) => c.id === activeCorridorId) ?? corridors[0];

  return (
    <div className="overflow-hidden rounded-sm border border-white/10 bg-[#173152]">
      <div className="relative overflow-hidden bg-[#0F233C] p-4 sm:p-6">
        <img
          src={backdropImage}
          alt={backdropAlt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 35, 60, 0.82) 0%, rgba(15, 35, 60, 0.68) 50%, rgba(15, 35, 60, 0.88) 100%)',
          }}
        />
        <svg
          viewBox="0 0 960 430"
          className="relative z-10 h-auto w-full select-none"
          role="img"
          aria-label="Global Technology Corridors vector map linking Europe, North America, East Asia, and the Middle East into India"
        >

          {/* Latitude reference lines */}
          {[120, 215, 310].map((y) => (
            <line
              key={y}
              x1="40"
              y1={y}
              x2="920"
              y2={y}
              stroke="#1E3B61"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}

          {/* Dot-matrix continental silhouette */}
          {dotMatrix.map((pt) => (
            <circle
              key={`${pt.x}-${pt.y}`}
              cx={pt.x}
              cy={pt.y}
              r="2.1"
              fill="#2B4C78"
            />
          ))}

          {/* Curved Quadratic Bezier Transfer Arcs into India */}
          {corridors.map((corridor) => {
            const isSelected = corridor.id === activeCorridorId;
            const midX = (corridor.coords.x + INDIA_HUB.x) / 2;
            const dist = Math.hypot(
              INDIA_HUB.x - corridor.coords.x,
              INDIA_HUB.y - corridor.coords.y
            );
            const midY =
              Math.min(corridor.coords.y, INDIA_HUB.y) - Math.max(36, dist * 0.24);
            const d = `M ${corridor.coords.x} ${corridor.coords.y} Q ${midX} ${midY} ${INDIA_HUB.x} ${INDIA_HUB.y}`;

            return (
              <g key={corridor.id}>
                <path
                  d={d}
                  fill="none"
                  stroke="#C89D3C"
                  strokeWidth={isSelected ? 2.4 : 1.3}
                  strokeOpacity={isSelected ? 0.95 : 0.38}
                />
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#FAF8F5"
                    strokeWidth="2"
                    className="svg-signal-flow"
                  />
                )}
              </g>
            );
          })}

          {/* India Primary Hub Marker */}
          <g>
            <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="14" fill="#C89D3C" fillOpacity="0.22" />
            <circle
              cx={INDIA_HUB.x}
              cy={INDIA_HUB.y}
              r="6"
              fill="#C89D3C"
              stroke="#FAF8F5"
              strokeWidth="1.5"
            />
            <text
              x={INDIA_HUB.x}
              y={INDIA_HUB.y + 24}
              textAnchor="middle"
              fill="#FAF8F5"
              fontSize="12"
              fontWeight="600"
            >
              India Industrial Corridors
            </text>
          </g>

          {/* Interactive Global Tech Hub Pins */}
          {corridors.map((corridor) => {
            const isSelected = corridor.id === activeCorridorId;
            return (
              <g
                key={corridor.id}
                className="cursor-pointer"
                onClick={() => onSelectCorridor(corridor.id)}
                onMouseEnter={() => onSelectCorridor(corridor.id)}
              >
                <circle
                  cx={corridor.coords.x}
                  cy={corridor.coords.y}
                  r={isSelected ? 15 : 10}
                  fill="#C89D3C"
                  fillOpacity={isSelected ? 0.25 : 0.12}
                />
                <circle
                  cx={corridor.coords.x}
                  cy={corridor.coords.y}
                  r={isSelected ? 6 : 4.5}
                  fill={isSelected ? '#C89D3C' : '#FAF8F5'}
                  stroke="#0F233C"
                  strokeWidth="1.5"
                />
                <text
                  x={corridor.coords.x}
                  y={corridor.coords.y - 14}
                  textAnchor="middle"
                  fill={isSelected ? '#FAF8F5' : '#D1D9E6'}
                  fontSize="11.5"
                  fontWeight={isSelected ? '600' : '500'}
                >
                  {corridor.region}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Hub Transfer Detail Strip */}
      <div className="border-t border-white/10 bg-[#0F233C] px-6 py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCorridor.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-base font-semibold text-[#FAF8F5]">
                {activeCorridor.region} ({activeCorridor.hubCity})
              </div>
              <span className="text-xs font-medium text-[#D1D9E6]">{activeCorridor.focus}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#D1D9E6]">
              {activeCorridor.transferDetail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
