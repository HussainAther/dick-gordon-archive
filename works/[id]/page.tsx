import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveShell } from "../../archive-shell";
import { getCollectionNames, records } from "../../archive-data";

export function generateStaticParams(){return records.map(record=>({id:record.id.toLowerCase()}))}
function getRecord(id:string){return records.find(record=>record.id.toLowerCase()===id)}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const {id}=await params;const record=getRecord(id);if(!record)return{};return{title:`${record.id}: ${record.title}`,description:record.description}}

export default async function WorkDetail({params}:{params:Promise<{id:string}>}){
  const {id}=await params;const record=getRecord(id);if(!record)notFound();
  const rows=[["Archival ID",record.id],["Intellectual work",record.workId],["Title",record.title],["Creators",record.creators.join("; ")],["Attribution confidence",record.attributionConfidence],["Date",record.date],["Object type",record.type],["Publication / work status",record.status],["Research topics",record.topics.join(" · ")],["Access level",record.access],["Collections",getCollectionNames(record.collectionIds).join(" · ")]];
  return <ArchiveShell>
    <div className="record-breadcrumb"><Link href="/explore">Explore</Link><span>→</span><span>{record.id}</span></div>
    <section className="record-masthead">
      <div><p className="eyebrow">Curatorial evidence record</p><span className="record-id-large">{record.id}</span><h1>{record.title}</h1><p>{record.type} · {record.date} · {record.status}</p></div>
      <div className="record-state"><span className={`access ${record.access.toLowerCase().replace(" ", "-")}`}>{record.access}</span><small>Attribution</small><b>{record.attributionConfidence}</b><small>Source</small><b>{record.sourceType}</b></div>
    </section>
    <div className="detail-grid"><article className="detail-main">
      <div className="notice"><b>Evidence layer:</b> This record is derived from supplied meeting notes or correspondence context. It may describe a real project, publication pathway, recollection, or proposed collection, but primary Gordon source files must still be cataloged separately.</div>
      <p className="detail-description">{record.description}</p>
      <section className="evidence-grid"><div><p className="eyebrow">Archival evidence</p><h2>What the source establishes</h2><p>{record.evidenceNote}</p></div><div><p className="eyebrow">Curatorial interpretation</p><h2>What still requires judgment</h2><p>{record.interpretationNote}</p></div></section>
      <div className="metadata-heading"><p className="eyebrow">Catalog description</p><h2>Record metadata</h2></div>
      <dl className="metadata">{rows.map(([label,value])=><div className="metadata-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </article>
    <aside className="detail-side"><div className="stamp"><span><b>CURATORIAL</b>verify originals</span></div><div className="side-block"><p className="eyebrow">Source & provenance</p><p><b>Source type:</b> {record.sourceType}</p><p>{record.provenance}</p></div><div className="side-block"><h3>Original source path</h3><code className="source-path">{record.originalSource}</code></div><div className="side-block"><h3>Related people</h3><ul>{record.relatedPeople.map(person=><li key={person}>{person}</li>)}</ul></div><div className="side-block"><h3>Related works</h3>{record.relatedWorks.length?<ul>{record.relatedWorks.map(work=><li key={work}><Link href={`/works/${work.toLowerCase()}`}>{work}</Link></li>)}</ul>:<p>None assigned yet.</p>}</div><div className="side-block archival-note"><span>Archive rule</span><p>The preserved original is authoritative. This public record is a descriptive and interpretive layer.</p></div></aside></div>
  </ArchiveShell>
}
