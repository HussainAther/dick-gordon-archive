"use client";
import { useMemo, useState } from "react";
import { ArchiveShell } from "../archive-shell";
import { areas, records } from "../archive-data";
type Mode="ideas"|"works"|"time";
const positions:Record<string,{x:number;y:number;size:number;depth:string}>={
"CT, ART & MART":{x:34,y:48,size:112,depth:"70px"},
"Development & Differentiation":{x:14,y:22,size:112,depth:"35px"},
"Origin of Life & Homochirality":{x:57,y:13,size:106,depth:"10px"},
"Diatoms":{x:78,y:34,size:82,depth:"55px"},
"Patterns, Swarming & Biological Form":{x:77,y:69,size:105,depth:"60px"},
"Breast Imaging & RBYRCT":{x:42,y:76,size:110,depth:"25px"},
"Education & Outreach":{x:12,y:74,size:80,depth:"0px"},
"Scientific Method & Working Practice":{x:50,y:38,size:92,depth:"105px"},
"Unfinished Questions":{x:65,y:53,size:88,depth:"40px"},
};
export default function GordonMap(){const[mode,setMode]=useState<Mode>("ideas");const[selected,setSelected]=useState(areas[0].name);const selectedArea=areas.find(a=>a.name===selected)??areas[0];const related=useMemo(()=>records.filter(r=>r.topics.includes(selectedArea.name)),[selectedArea.name]);return <ArchiveShell section="Gordon Map"><section className="map-layout"><aside className="map-panel"><p className="eyebrow">Interactive research map</p><h1>The Gordon Map</h1><p>A spatial index of research programs, unfinished questions, educational work, and working practice reconstructed from the current curatorial evidence layer.</p><div className="map-modes" aria-label="Gordon Map view mode">{(["ideas","works","time"] as Mode[]).map(v=><button type="button" key={v} className={mode===v?"active":""} onClick={()=>setMode(v)}>{v}</button>)}</div><div className="map-legend">{areas.map(a=><button type="button" data-tone={a.visualTone} className={selected===a.name?"selected":""} key={a.slug} onClick={()=>setSelected(a.name)}><i/>{a.name}</button>)}</div></aside><div className="map-canvas" aria-label="Interactive concept map of Richard Gordon research areas"><div className="map-field">{areas.map(a=>{const pos=positions[a.name];return <button type="button" data-tone={a.visualTone} aria-pressed={selected===a.name} className={`map-node ${selected===a.name?"selected":""}`} key={a.slug} onClick={()=>setSelected(a.name)} style={{left:`${pos.x}%`,top:`${pos.y}%`,"--size":`${pos.size}px`,"--depth":pos.depth} as React.CSSProperties}>{a.name}</button>})}</div><div className="map-inspector" aria-live="polite"><span className="viz-kicker">{mode==="ideas"?"Research constellation":mode==="works"?"Curatorial records":"Chronological lens"}</span><h2>{selectedArea.name}</h2>{mode==="ideas"&&<p>{selectedArea.description}</p>}{mode==="works"&&<p>{related.length?`${related.length} related ${related.length===1?"record":"records"}: ${related.map(i=>i.id).join(", ")}.`:"No current records linked."}</p>}{mode==="time"&&<p>This lens will become more precise as original files receive dates and provenance. For now, the archive avoids inventing exact chronology where the notes only support a broad period.</p>}</div></div></section></ArchiveShell>}
