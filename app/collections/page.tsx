import { ArchiveShell, PageIntro } from "../archive-shell";
import { collections } from "../archive-data";

export default function CollectionsPage() {
  return <ArchiveShell section="Collections"><PageIntro eyebrow="Curated groupings" title="Collections without rearranging originals." text="Collections provide thematic and evidentiary groupings while the original filesystem and Drive locations remain preserved as provenance." count={String(collections.length).padStart(2,"0")} />
    <section className="directory-grid">{collections.map(collection => <article className="directory-card" key={collection.id}><div className="record-topline"><span>{collection.id}</span><span>PROTOTYPE</span></div><h2>{collection.name}</h2><p>{collection.description}</p><div className="scope-note"><b>Scope note</b><br/>{collection.scopeNote}</div></article>)}</section>
  </ArchiveShell>;
}
