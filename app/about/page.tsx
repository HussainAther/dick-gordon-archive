import { ArchiveShell, PageIntro } from "../archive-shell";

export default function AboutPage() {
  return <ArchiveShell section="About">
    <PageIntro eyebrow="About the project" title="An archive built around context." text="The Richard Gordon Digital Archive is being designed as a scholarly record of research, collaboration, working thought, and intellectual development—not as a public mirror of a hard drive." />
    <section className="split-section">
      <article><p className="eyebrow">Purpose</p><h2>Preserve the evidence. Explain the relationships.</h2><p>The eventual archive will preserve original order and provenance while giving researchers additional pathways through topics, people, versions, projects, and time.</p></article>
      <article><p className="eyebrow">Current stage</p><h2>Prototype before ingestion.</h2><p>No real Gordon files are represented in this interface yet. The present records are fictional and are used to test design, metadata, privacy states, and relationships before any source archive is processed.</p></article>
    </section>
    <section className="principles light"><div><p className="eyebrow">Editorial boundary</p><h2>Evidence and interpretation stay visibly separate.</h2></div><div className="principle-list"><div className="principle"><b>01</b><div><h3>Archival evidence</h3><p>What the source object itself, its path, metadata, or verified publication record establishes.</p></div></div><div className="principle"><b>02</b><div><h3>Curatorial interpretation</h3><p>Context supplied by human review, including project relationships, intellectual significance, and unresolved questions.</p></div></div><div className="principle"><b>03</b><div><h3>Access review</h3><p>Private correspondence, health, legal, financial, credential, and living-person material stays non-public unless explicitly cleared.</p></div></div></div></section>
  </ArchiveShell>;
}
