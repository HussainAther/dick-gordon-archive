import { ArchiveShell, PageIntro } from "../archive-shell";
import { people } from "../archive-data";

export default function PeoplePage() {
  return <ArchiveShell section="People"><PageIntro eyebrow="People & collaboration" title="A network, not a name index." text="The eventual people directory will connect collaborators, coauthors, correspondents, editors, students, and other participants to the archival evidence that establishes those relationships." count={String(people.length).padStart(2,"0")} />
    <section className="directory-grid">{people.map(person => <article className="directory-card" key={person.id}><div className="record-topline"><span>{person.id}</span><span>{person.confidence}</span></div><h2>{person.name}</h2><p className="directory-role">{person.role}</p><p>{person.note}</p></article>)}</section>
    <p className="directory-note">Only Richard Gordon is a real identity in this prototype. All other entries are explicitly fictional placeholders.</p>
  </ArchiveShell>;
}
