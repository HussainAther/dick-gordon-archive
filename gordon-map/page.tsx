"use client";

import { useMemo, useState } from "react";
import { ArchiveShell } from "../archive-shell";
import { areas, records } from "../archive-data";

type Mode = "ideas" | "works" | "time";

const positions: Record<string, { x: number; y: number; size: number; depth: string }> = {
  "Embryogenesis": { x: 18, y: 25, size: 120, depth: "35px" },
  "Origin of Life": { x: 57, y: 14, size: 96, depth: "10px" },
  "Diatoms": { x: 76, y: 48, size: 86, depth: "55px" },
  "Computed Tomography & Imaging": { x: 35, y: 56, size: 112, depth: "80px" },
  "Breast Cancer": { x: 58, y: 72, size: 88, depth: "25px" },
  "Public Health": { x: 16, y: 75, size: 70, depth: "0px" },
  "Mathematical Biology": { x: 48, y: 39, size: 78, depth: "110px" },
};

export default function GordonMap() {
  const [mode, setMode] = useState<Mode>("ideas");
  const [selected, setSelected] = useState("Embryogenesis");
  const selectedArea = areas.find(area => area.name === selected) ?? areas[0];
  const related = useMemo(() => records.filter(record => record.topics.includes(selectedArea.name)), [selectedArea.name]);

  return <ArchiveShell section="Gordon Map">
    <section className="map-layout">
      <aside className="map-panel">
        <p className="eyebrow">Interactive concept study</p><h1>The Gordon Map</h1>
        <p>A lightweight spatial interface for exploring themes, works, and chronology. It remains mock-data only and deliberately avoids WebXR until the archival model is proven.</p>
        <div className="map-modes" aria-label="Gordon Map view mode">
          {(["ideas","works","time"] as Mode[]).map(value => <button type="button" key={value} className={mode===value?"active":""} onClick={()=>setMode(value)}>{value}</button>)}
        </div>
        <div className="map-legend">{areas.map(area=><button type="button" data-tone={area.visualTone} className={selected===area.name?"selected":""} key={area.slug} onClick={()=>setSelected(area.name)}><i/>{area.name}</button>)}</div>
      </aside>
      <div className="map-canvas" aria-label="Interactive concept map of provisional research areas">
        <div className="map-field">{areas.map(area => { const pos=positions[area.name]; return <button type="button" data-tone={area.visualTone} aria-pressed={selected===area.name} className={`map-node ${selected===area.name?"selected":""}`} key={area.slug} onClick={()=>setSelected(area.name)} style={{left:`${pos.x}%`,top:`${pos.y}%`,"--size":`${pos.size}px`,"--depth":pos.depth} as React.CSSProperties}>{area.name}</button> })}</div>
        <div className="map-inspector" aria-live="polite">
          <span className="viz-kicker">{mode === "ideas" ? "Research idea" : mode === "works" ? "Associated sample works" : "Chronological lens"}</span>
          <h2>{selectedArea.name}</h2>
          {mode === "ideas" && <p>{selectedArea.description}</p>}
          {mode === "works" && <p>{related.length ? `${related.length} demonstration ${related.length===1?"record":"records"}: ${related.map(item=>item.id).join(", ")}.` : "No demonstration records are currently linked."}</p>}
          {mode === "time" && <p>Future mode: show when verified works, collaborators, and projects enter or leave this research constellation. No historical claim is made by this prototype.</p>}
        </div>
      </div>
    </section>
  </ArchiveShell>;
}
