"use client";

import { useState } from "react";
import styles from "./HomeSignature.module.css";

const orientationZones = [
  { id: "A", name: "Arrival Grove", description: "Reception, guest lounge, transfer drop-off, and the primary buggy point.", x: 888, y: 248, labelAnchor: "end" as const, dx: -22, dy: 5 },
  { id: "B", name: "Grove Quarter", description: "Eight Grove Pavilions, quiet paths, and an accessible accommodation route.", x: 726, y: 204, labelAnchor: "middle" as const, dx: 0, dy: -26 },
  { id: "C", name: "Family Garden", description: "Six Family Pool Villas with planted separation near the main pool and restaurant.", x: 642, y: 296, labelAnchor: "middle" as const, dx: 0, dy: 34 },
  { id: "D", name: "Social Heart", description: "Shore Kitchen, Canopy Bar, Garden Table, Main Pool, and shaded seating.", x: 518, y: 196, labelAnchor: "middle" as const, dx: 0, dy: -26 },
  { id: "E", name: "Shore Line", description: "Ten Shore Pavilions and pedestrian paths toward public beach access.", x: 304, y: 214, labelAnchor: "start" as const, dx: 22, dy: 5 },
  { id: "F", name: "Pool Villa Garden", description: "Six adults-only Pool Villas in the quieter north-western garden.", x: 430, y: 112, labelAnchor: "start" as const, dx: 22, dy: 5 },
  { id: "G", name: "Quiet North", description: "Wellness House, Movement Pavilion, fitness room, and quiet courtyard.", x: 626, y: 88, labelAnchor: "start" as const, dx: 22, dy: 5 },
  { id: "H", name: "Dalisara Houses", description: "Two separated outer coastal anchors for larger parties.", x: 316, y: 318, labelAnchor: "start" as const, dx: 22, dy: 5 },
  { id: "I", name: "Service Edge", description: "Screened non-public receiving, staff, housekeeping, waste, plant, and utility functions.", x: 856, y: 118, labelAnchor: "end" as const, dx: -22, dy: 5 },
] as const;

type ZoneId = (typeof orientationZones)[number]["id"];

export function HomeZoneAtlas() {
  const [activeId, setActiveId] = useState<ZoneId>("A");
  const activeZone = orientationZones.find((zone) => zone.id === activeId) ?? orientationZones[0];

  return (
    <div className={styles.orientation} id="property-atlas">
      <header>
        <p>Property orientation</p>
        <h3>Nine zones, held in one coastal sequence.</h3>
        <span>Qualitative relationships only. Select or hover any zone to highlight its place along the coastal sequence. Not to scale; no real coordinates or street address.</span>
      </header>

      <div className={styles.atlasDiagramWrap}>
        <div className={styles.atlasReadout} aria-live="polite">
          <span className={styles.atlasReadoutBadge}>{activeZone.id}</span>
          <div>
            <strong>{activeZone.name}</strong>
            <small>{activeZone.description}</small>
          </div>
        </div>

        <svg
          className={styles.atlasSvg}
          viewBox="0 0 1000 380"
          role="group"
          aria-label="Interactive fictional property orientation diagram showing nine zones from inland Arrival Grove to the western sea."
        >
          {/* Western Sea Band */}
          <path d="M0 0 H196 C234 74 176 146 218 228 C250 290 212 340 232 380 H0 Z" fill="#c7d8d6" />
          <path d="M196 0 C234 74 176 146 218 228 C250 290 212 340 232 380" fill="none" stroke="#537877" strokeWidth="1.75" />
          <text x="96" y="198" textAnchor="middle" className={styles.atlasSeaLabel}>WESTERN</text>
          <text x="96" y="216" textAnchor="middle" className={styles.atlasSeaLabel}>SEA</text>

          {/* Subtle Topographic Contours */}
          <path d="M960 40 C790 88 710 68 576 142 C432 222 330 206 248 264" fill="none" stroke="#8a968b" strokeWidth="1" opacity="0.34" />
          <path d="M980 156 C824 182 746 154 612 214 C488 268 386 276 266 340" fill="none" stroke="#8a968b" strokeWidth="1" opacity="0.3" />
          <path d="M940 310 C772 288 696 312 560 344 C448 370 364 366 268 372" fill="none" stroke="#8a968b" strokeWidth="1" opacity="0.26" />

          {/* Inland-to-Coast Guest Route */}
          <path
            d="M888 248 C836 226 786 214 726 204 C658 192 590 192 518 196 C446 200 374 206 304 214"
            fill="none"
            stroke="#6e503d"
            strokeWidth="2.2"
            strokeDasharray="6 6"
            opacity="0.72"
          />
          <path
            d="M518 196 C484 160 462 132 430 112"
            fill="none"
            stroke="#6e503d"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.45"
          />
          <path
            d="M518 196 C552 152 586 116 626 88"
            fill="none"
            stroke="#6e503d"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.45"
          />
          <path
            d="M518 196 C560 232 598 268 642 296"
            fill="none"
            stroke="#6e503d"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.45"
          />
          <path
            d="M304 214 C306 250 310 284 316 318"
            fill="none"
            stroke="#6e503d"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.45"
          />

          {/* Interactive Zone Markers */}
          {orientationZones.map((zone) => {
            const isActive = zone.id === activeId;
            return (
              <g
                key={zone.id}
                className={styles.atlasMarkerGroup}
                data-active={isActive ? "true" : "false"}
                role="button"
                tabIndex={0}
                aria-label={`${zone.id}: ${zone.name}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(zone.id)}
                onFocus={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveId(zone.id);
                  }
                }}
              >
                <circle cx={zone.x} cy={zone.y} r={24} fill="transparent" />
                <circle className={styles.atlasMarkerHalo} cx={zone.x} cy={zone.y} r={isActive ? 24 : 15} />
                <circle className={styles.atlasMarkerDot} cx={zone.x} cy={zone.y} r={14} />
                <text className={styles.atlasMarkerLetter} x={zone.x} y={zone.y + 4.5} textAnchor="middle">{zone.id}</text>
                <text
                  className={styles.atlasMarkerText}
                  x={zone.x + zone.dx}
                  y={zone.y + zone.dy}
                  textAnchor={zone.labelAnchor}
                >
                  {zone.name}
                </text>
              </g>
            );
          })}

          {/* Subtle Compass / Orientation Note */}
          <text x="974" y="362" textAnchor="end" className={styles.atlasAxisNote}>← SHORE · INLAND</text>
        </svg>
      </div>

      <ol>
        {orientationZones.map((zone) => {
          const isActive = zone.id === activeId;
          return (
            <li key={zone.id} data-active={isActive ? "true" : "false"}>
              <button
                type="button"
                className={styles.zoneCardButton}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(zone.id)}
                onFocus={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
              >
                <span className={styles.zoneBadge}>{zone.id}</span>
                <div className={styles.zoneBody}>
                  <strong>{zone.name}</strong>
                  <small>{zone.description}</small>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
