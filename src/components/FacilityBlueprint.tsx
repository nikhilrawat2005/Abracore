"use client";

import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type InquiryType } from '../data/abracoreContent';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { PerimeterFillButton } from './PerimeterFillButton';
import { SplitText } from './motion/SplitText';
import { MagneticButton } from './motion/MagneticButton';

interface FacilityZone {
  id: 'hse' | 'epc' | 'digital' | 'products';
  number: string;
  name: string;
  verticalTitle: string;
  inquiryType: InquiryType;
  summary: string;
  deliverables: string[];
  standards: string;
}

const FACILITY_ZONES: FacilityZone[] = [
  {
    id: 'hse',
    number: '01',
    name: 'Process & Containment Perimeter',
    verticalTitle: 'A. HSE & Safety Consulting',
    inquiryType: 'HSE & Safety Consulting',
    summary:
      'Plant-wide hazard identification, process safety management, fire protection engineering, and structured safety culture diagnostics.',
    deliverables: [
      'Industrial safety audits and assessments',
      'Process safety management support',
      'Fire and industrial safety systems',
      'Risk assessment and hazard identification',
    ],
    standards: 'OISD, ISO 45001, HAZOP & PSM Governance',
  },
  {
    id: 'epc',
    number: '02',
    name: 'Structural & Piping Infrastructure',
    verticalTitle: 'B. Engineering & EPC Solutions',
    inquiryType: 'Engineering & EPC',
    summary:
      'Multidisciplinary engineering consultancy, structural piping coordination, procurement support, and EPC execution alignment.',
    deliverables: [
      'Engineering consultancy and project support',
      'Industrial infrastructure solutions',
      'Project management and technical coordination',
      'EPC partnerships and execution support',
    ],
    standards: 'ASME, API, Structural & EPC Controls',
  },
  {
    id: 'digital',
    number: '03',
    name: 'Aerial & Control Telemetry Network',
    verticalTitle: 'C. Safety Technology & Digitalisation',
    inquiryType: 'Safety Tech / Digitalisation',
    summary:
      'Continuous real-time risk monitoring combining AI-enabled surveillance, IoT telemetry nodes, and drone-based asset inspection.',
    deliverables: [
      'AI-enabled safety monitoring',
      'IoT-based industrial safety solutions',
      'Drone-based industrial inspection solutions',
      'Real-time risk monitoring technologies',
    ],
    standards: 'Real-Time Telemetry, AI Vision & UAV Inspection',
  },
  {
    id: 'products',
    number: '04',
    name: 'Gas & Fire Detection Manifold',
    verticalTitle: 'D. Industrial Products & Technology Representation',
    inquiryType: 'Product Sourcing & OEM Partnership',
    summary:
      'Certified industrial safety hardware, fire detection systems, gas monitoring arrays, and global OEM technical representation.',
    deliverables: [
      'Fire detection and protection technologies',
      'Gas detection and monitoring systems',
      'Industrial safety equipment',
      'Product sourcing and technical representation',
    ],
    standards: 'ATEX / IECEx, PESO & Certified OEM Supply',
  },
];

interface FacilityBlueprintProps {
  onSelectZoneForInquiry: (inquiryType: InquiryType, contextNote: string) => void;
}

export function FacilityBlueprint({ onSelectZoneForInquiry }: FacilityBlueprintProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeZoneId, setActiveZoneId] = useState<FacilityZone['id']>('hse');
  const activeZone = FACILITY_ZONES.find((z) => z.id === activeZoneId) ?? FACILITY_ZONES[0];

  useSectionReveal(sectionRef);

  const strokeFor = (id: FacilityZone['id']) => (activeZoneId === id ? '#C89D3C' : '#0F233C');
  const fillOpacityFor = (id: FacilityZone['id']) => (activeZoneId === id ? 0.12 : 0.03);

  return (
    <section
      ref={sectionRef}
      id="facility-blueprint"
      className="border-t border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#181A1F] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E2DC] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitText
              text="Zone-by-Zone Plant Safety & Engineering Blueprint"
              as="h2"
              splitBy="words"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            />
            <div className="reveal-rule mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          </div>

          <p className="reveal-heading max-w-md text-sm leading-relaxed text-[#3A3F4B] sm:text-base">
            Select any operational zone on the schematic to inspect how Abracore integrates safety
            consulting, EPC execution, digital monitoring, and OEM hardware across an industrial
            plant.
          </p>
        </div>

        {/* Zone Quick-Selector Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITY_ZONES.map((zone) => {
            const isSelected = zone.id === activeZoneId;
            return (
              <PerimeterFillButton
                key={zone.id}
                active={isSelected}
                onClick={() => setActiveZoneId(zone.id)}
                ariaPressed={isSelected}
                radius={4}
                className="reveal-item w-full px-4 py-3 text-left"
                inactiveClassName="border border-[#E5E2DC] bg-white hover:border-[#0F233C]/40"
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <span>
                    <span className="perimeter-subtext block text-xs font-semibold tabular-nums">
                      Zone {zone.number}
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold">
                      {zone.name}
                    </span>
                  </span>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                      isSelected ? 'bg-[#C89D3C]' : 'bg-[#E5E2DC]'
                    }`}
                  />
                </span>
              </PerimeterFillButton>
            );
          })}
        </div>

        {/* Blueprint Schematic + Live Specification Panel */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Custom 100% Vector Orthographic Facility Cross-Section */}
          <div className="rounded-sm border border-[#E5E2DC] bg-white p-4 sm:p-6 lg:col-span-7">
            <svg
              viewBox="0 0 760 440"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive orthographic cross-section of an industrial plant showing four engineering and safety zones"
            >
              {/* Subtle Architectural Drafting Border & Datum Baseline */}
              <rect
                x="14"
                y="14"
                width="732"
                height="412"
                fill="#FAF8F5"
                stroke="#E5E2DC"
                strokeWidth="1.2"
              />
              <line x1="36" y1="366" x2="724" y2="366" stroke="#0F233C" strokeWidth="1.5" />
              <line
                x1="36"
                y1="376"
                x2="724"
                y2="376"
                stroke="#E5E2DC"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* ZONE 01: Process & Containment Perimeter (Left Containment Dyke & Fire Water Tank) */}
              <g
                className="cursor-pointer"
                onClick={() => setActiveZoneId('hse')}
                onMouseEnter={() => setActiveZoneId('hse')}
              >
                <rect
                  x="48"
                  y="214"
                  width="176"
                  height="152"
                  fill={strokeFor('hse')}
                  fillOpacity={fillOpacityFor('hse')}
                  stroke={strokeFor('hse')}
                  strokeWidth={activeZoneId === 'hse' ? 2 : 1.5}
                />
                {/* Fire Protection Storage Tank & Deluge Header */}
                <rect
                  x="68"
                  y="246"
                  width="74"
                  height="120"
                  fill="#FFFFFF"
                  stroke={strokeFor('hse')}
                  strokeWidth="1.5"
                />
                <path
                  d="M68 246 Q105 228 142 246"
                  fill="#FFFFFF"
                  stroke={strokeFor('hse')}
                  strokeWidth="1.5"
                />
                <line x1="68" y1="286" x2="142" y2="286" stroke={strokeFor('hse')} strokeWidth="1.2" />
                <line x1="68" y1="326" x2="142" y2="326" stroke={strokeFor('hse')} strokeWidth="1.2" />
                {/* Deluge Spray Riser */}
                <path
                  d="M142 270 H196 V366 M174 270 V252 H208"
                  fill="none"
                  stroke={strokeFor('hse')}
                  strokeWidth="1.5"
                  className={activeZoneId === 'hse' ? 'svg-signal-flow' : undefined}
                />
                <circle
                  cx="196"
                  cy="270"
                  r="5"
                  fill={activeZoneId === 'hse' ? '#C89D3C' : '#0F233C'}
                />
                <text x="58" y="202" fill="#181A1F" fontSize="12" fontWeight="600">
                  01 Process &amp; Containment
                </text>
              </g>

              {/* ZONE 02: Structural & Piping Infrastructure (Central Distillation Column & Pipe Rack) */}
              <g
                className="cursor-pointer"
                onClick={() => setActiveZoneId('epc')}
                onMouseEnter={() => setActiveZoneId('epc')}
              >
                <rect
                  x="248"
                  y="114"
                  width="242"
                  height="252"
                  fill={strokeFor('epc')}
                  fillOpacity={fillOpacityFor('epc')}
                  stroke={strokeFor('epc')}
                  strokeWidth={activeZoneId === 'epc' ? 2 : 1.5}
                />
                {/* Structural Steel Truss Frame */}
                <rect
                  x="276"
                  y="144"
                  width="124"
                  height="222"
                  fill="none"
                  stroke={strokeFor('epc')}
                  strokeWidth="1.5"
                />
                <line x1="276" y1="208" x2="400" y2="208" stroke={strokeFor('epc')} strokeWidth="1.2" />
                <line x1="276" y1="278" x2="400" y2="278" stroke={strokeFor('epc')} strokeWidth="1.2" />
                <line x1="276" y1="144" x2="400" y2="208" stroke={strokeFor('epc')} strokeWidth="1" />
                <line x1="400" y1="144" x2="276" y2="208" stroke={strokeFor('epc')} strokeWidth="1" />
                {/* Main Process Fractionation Column */}
                <rect
                  x="318"
                  y="128"
                  width="42"
                  height="238"
                  rx="18"
                  fill="#FFFFFF"
                  stroke={strokeFor('epc')}
                  strokeWidth="1.5"
                />
                {/* Overhead Process Piping Manifold */}
                <path
                  d="M360 176 H468 V302 H524"
                  fill="none"
                  stroke={strokeFor('epc')}
                  strokeWidth="1.8"
                  className={activeZoneId === 'epc' ? 'svg-signal-flow' : undefined}
                />
                <path
                  d="M360 242 H446 V324 H524"
                  fill="none"
                  stroke={strokeFor('epc')}
                  strokeWidth="1.5"
                />
                {/* Horizontal Heat Exchanger */}
                <rect
                  x="412"
                  y="314"
                  width="66"
                  height="32"
                  rx="14"
                  fill="#FFFFFF"
                  stroke={strokeFor('epc')}
                  strokeWidth="1.5"
                />
                <circle
                  cx="339"
                  cy="176"
                  r="5"
                  fill={activeZoneId === 'epc' ? '#C89D3C' : '#0F233C'}
                />
                <text x="248" y="106" fill="#181A1F" fontSize="12" fontWeight="600">
                  02 Structural &amp; Piping EPC
                </text>
              </g>

              {/* ZONE 03: Aerial & Control Telemetry Network (Top Drone Corridor & Sensor Mast) */}
              <g
                className="cursor-pointer"
                onClick={() => setActiveZoneId('digital')}
                onMouseEnter={() => setActiveZoneId('digital')}
              >
                <rect
                  x="248"
                  y="28"
                  width="460"
                  height="58"
                  fill={strokeFor('digital')}
                  fillOpacity={fillOpacityFor('digital')}
                  stroke={strokeFor('digital')}
                  strokeWidth={activeZoneId === 'digital' ? 2 : 1.5}
                  strokeDasharray="6 4"
                />
                {/* Telemetry Mast */}
                <line x1="339" y1="58" x2="339" y2="128" stroke={strokeFor('digital')} strokeWidth="1.5" />
                <circle cx="339" cy="54" r="5" fill={activeZoneId === 'digital' ? '#C89D3C' : '#0F233C'} />
                {/* Inspection Drone Silhouette */}
                <g transform="translate(494, 54)">
                  <line x1="-22" y1="0" x2="22" y2="0" stroke={strokeFor('digital')} strokeWidth="1.5" />
                  <line x1="-28" y1="-6" x2="-14" y2="-6" stroke={strokeFor('digital')} strokeWidth="1.5" />
                  <line x1="14" y1="-6" x2="28" y2="-6" stroke={strokeFor('digital')} strokeWidth="1.5" />
                  <rect
                    x="-10"
                    y="-4"
                    width="20"
                    height="10"
                    fill="#FFFFFF"
                    stroke={strokeFor('digital')}
                    strokeWidth="1.5"
                  />
                  <circle cx="0" cy="10" r="3.5" fill={activeZoneId === 'digital' ? '#C89D3C' : '#0F233C'} />
                </g>
                {/* Wireless Telemetry Link Line */}
                <path
                  d="M346 54 Q408 38 468 54"
                  fill="none"
                  stroke={strokeFor('digital')}
                  strokeWidth="1.5"
                  className={activeZoneId === 'digital' ? 'svg-signal-flow' : undefined}
                />
                {/* Downlink to Control & Instrumentation */}
                <path
                  d="M494 68 V146 H616"
                  fill="none"
                  stroke={strokeFor('digital')}
                  strokeWidth="1.4"
                  className={activeZoneId === 'digital' ? 'svg-signal-flow' : undefined}
                />
                <text x="538" y="61" fill="#181A1F" fontSize="12" fontWeight="600">
                  03 Aerial &amp; IoT Telemetry
                </text>
              </g>

              {/* ZONE 04: Gas & Fire Detection Manifold (Right Metering & Safety Instrumentation Skid) */}
              <g
                className="cursor-pointer"
                onClick={() => setActiveZoneId('products')}
                onMouseEnter={() => setActiveZoneId('products')}
              >
                <rect
                  x="524"
                  y="174"
                  width="184"
                  height="192"
                  fill={strokeFor('products')}
                  fillOpacity={fillOpacityFor('products')}
                  stroke={strokeFor('products')}
                  strokeWidth={activeZoneId === 'products' ? 2 : 1.5}
                />
                {/* Skid Platform */}
                <rect
                  x="546"
                  y="334"
                  width="142"
                  height="32"
                  fill="#FFFFFF"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                />
                {/* Twin Gas Analyser Columns & Valve Manifold */}
                <rect
                  x="564"
                  y="236"
                  width="26"
                  height="98"
                  fill="#FFFFFF"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                />
                <rect
                  x="612"
                  y="252"
                  width="26"
                  height="82"
                  fill="#FFFFFF"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                />
                <rect
                  x="654"
                  y="220"
                  width="22"
                  height="114"
                  fill="#FFFFFF"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                />
                {/* Pressure Transmitter Dial */}
                <circle
                  cx="577"
                  cy="214"
                  r="11"
                  fill="#FFFFFF"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                />
                <line x1="577" y1="214" x2="583" y2="208" stroke={strokeFor('products')} strokeWidth="1.5" />
                {/* Signal Routing Path */}
                <path
                  d="M577 225 V236 M590 278 H612 M638 278 H654"
                  fill="none"
                  stroke={strokeFor('products')}
                  strokeWidth="1.5"
                  className={activeZoneId === 'products' ? 'svg-signal-flow' : undefined}
                />
                <circle
                  cx="625"
                  cy="242"
                  r="5"
                  fill={activeZoneId === 'products' ? '#C89D3C' : '#0F233C'}
                />
                <text x="534" y="162" fill="#181A1F" fontSize="12" fontWeight="600">
                  04 Gas &amp; Fire Skid
                </text>
              </g>

              {/* Footer Legend inside SVG */}
              <circle cx="48" cy="402" r="4" fill="#C89D3C" />
              <text x="60" y="406" fill="#3A3F4B" fontSize="11">
                Active Zone Circuit
              </text>
              <circle cx="204" cy="402" r="4" fill="#0F233C" />
              <text x="216" y="406" fill="#3A3F4B" fontSize="11">
                Click or hover any zone to inspect deliverables
              </text>
            </svg>
          </div>

          {/* Right: Live Zone Architectural Specification Panel */}
          <div className="flex flex-col justify-between rounded-sm border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#0F233C]">
                    Zone {activeZone.number} Specification
                  </span>
                  <span className="h-[2px] w-10 bg-[#C89D3C]" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#181A1F]">
                  {activeZone.name}
                </h3>
                <div className="mt-1.5 text-sm font-medium text-[#0F233C]">
                  {activeZone.verticalTitle}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3A3F4B] sm:text-base">
                  {activeZone.summary}
                </p>

                <div className="mt-6 rounded-sm border border-[#E5E2DC] bg-[#FAF8F5] p-4">
                  <div className="text-xs font-semibold text-[#181A1F]">
                    Applicable Scope &amp; Frameworks
                  </div>
                  <div className="mt-1 text-sm text-[#3A3F4B]">{activeZone.standards}</div>
                </div>

                <div className="mt-6">
                  <div className="mb-3 text-xs font-semibold text-[#181A1F]">
                    Zone Deliverables
                  </div>
                  <ul className="space-y-2.5">
                    {activeZone.deliverables.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.24, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-2.5 text-sm text-[#3A3F4B]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C89D3C]" aria-hidden="true" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 border-t border-[#E5E2DC] pt-6">
              <MagneticButton
                type="button"
                variant="gold"
                className="w-full"
                onClick={() =>
                  onSelectZoneForInquiry(
                    activeZone.inquiryType,
                    `Zone Focus: ${activeZone.name} (${activeZone.verticalTitle})\nScope: ${activeZone.deliverables.join(', ')}.`
                  )
                }
              >
                <span>Request Proposal for Zone {activeZone.number}</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
