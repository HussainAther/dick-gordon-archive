import { ArchiveShell, PageIntro, RecordCard } from "../archive-shell";
import { records } from "../archive-data";
export default function ExplorePage(){return <ArchiveShell section="Explore"><PageIntro eyebrow="Prototype catalog" title="Explore records" text="Twelve fictional sample records demonstrating the intended catalog hierarchy, access states, and scholarly context." count="12"/><section className="section"><div className="record-grid">{records.map(record=><RecordCard id={record.id} key={record.id}/>)}</div></section></ArchiveShell>}
