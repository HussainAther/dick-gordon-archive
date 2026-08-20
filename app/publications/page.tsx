import { ArchiveShell, PageIntro, RecordCard } from "../archive-shell";
import { records } from "../archive-data";

export default function Publications(){
  const publicationLike = records.filter(record => ["Draft","Working draft","Unpublished"].includes(record.status) || record.type === "Book chapter");
  const collected = records.filter(record => record.status === "Collected material");
  return <ArchiveShell section="Publications"><PageIntro eyebrow="Bibliographic pathway" title="Publications & versions" text="A future bibliographic view will distinguish verified publications from drafts, preprints, proofs, chapters, and reference literature. The samples below exist only to test those distinctions." count={String(publicationLike.length + collected.length).padStart(2,"0")}/>
    <section className="section"><div className="section-head"><div><p className="eyebrow">Publication pathway samples</p><h2>Versions are records, not clutter.</h2></div></div><div className="record-grid">{publicationLike.map(record=><RecordCard id={record.id} key={record.id}/>)}</div></section>
    <section className="section"><div className="section-head"><div><p className="eyebrow">Collected literature</p><h2>Possession is not authorship.</h2></div></div><div className="notice"><b>Archival distinction:</b> Papers found on Gordon’s laptop or Drive may have been collected for reference. The public archive must not imply that Gordon authored them.</div><div className="record-grid" style={{marginTop:30}}>{collected.map(record=><RecordCard id={record.id} key={record.id}/>)}</div></section>
  </ArchiveShell>;
}
