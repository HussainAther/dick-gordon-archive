import Image from "next/image";
import Link from "next/link";
import { ArchiveShell, RecordCard } from "./archive-shell";
import { areas } from "./archive-data";

const lenses = [
  { n:"01", label:"Research", title:"Follow the questions", text:"Follow recurring scientific programs and questions without confusing curatorial interpretation with original folder order.", href:"/research" },
  { n:"02", label:"Objects", title:"Read the evidence", text:"Treat drafts, notebooks, presentations, code, and publications as archival objects with provenance and access states.", href:"/explore" },
  { n:"03", label:"People", title:"Trace collaboration", text:"Trace collaborators and correspondents documented in the current evidence layer, with confidence made explicit.", href:"/people" },
  { n:"04", label:"Time", title:"See ideas develop", text:"Use chronology to understand how projects, versions, and scientific questions changed across a working life.", href:"/timeline" },
  { n:"05", label:"Space", title:"Enter the Gordon Map", text:"Explore a spatial map of Gordon’s research constellations while keeping uncertain relationships visibly provisional.", href:"/gordon-map" },
];

export default function Home() {
  return <ArchiveShell section="Home">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Remembering a scientist and collaborator</p>
        <h1>
          Dr. Richard <em>“Dick” Gordon</em>
        </h1>
        <p className="lede">
          A growing memorial and scholarly archive preserving Richard Gordon’s
          research, collaborations, working materials, and intellectual legacy.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/research">Explore his research</Link>
          <Link className="button-secondary" href="/about">Remembering Dick</Link>
        </div>
        <p className="hero-note">
          <span>Archive in development</span>
          The website interprets the archive; it never replaces the preserved originals.
        </p>
      </div>

      <div className="hero-portrait">
        <div className="portrait-frame">
        <Image
           src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/richard-gordon-portrait.jpeg`}
           alt='Portrait of Dr. Richard "Dick" Gordon'
           width={668}
           height={700}
           className="portrait-image"
        />
        </div>
        <div className="portrait-caption">
          <span>RICHARD “DICK” GORDON</span>
          <p>Scientist · author · collaborator</p>
        </div>
      </div>
    </section>

    <section className="stat-strip"><div className="stat"><b>13</b><span>Curatorial evidence records</span></div><div className="stat"><b>09</b><span>Research areas</span></div><div className="stat"><b>09</b><span>Curated collections</span></div><div className="stat"><b>V4</b><span>Notes-grounded build</span></div></section>

    <section className="lens-section">
      <div className="section-head lens-head"><div><p className="eyebrow">Five ways into the archive</p><h2>Not a folder tree. A set of scholarly lenses.</h2></div><p className="section-note">The same preserved object may be encountered through topic, person, chronology, collection, or spatial exploration.</p></div>
      <div className="lens-grid">{lenses.map(lens=><Link className="lens-card" href={lens.href} key={lens.n}><span className="lens-number">{lens.n}</span><p>{lens.label}</p><h3>{lens.title}</h3><small>{lens.text}</small><b>Explore →</b></Link>)}</div>
    </section>

    <section className="section"><div className="section-head"><div><p className="eyebrow">Fields of inquiry</p><h2>Research across scales, systems, and disciplines.</h2></div><Link className="text-link" href="/research">All research areas →</Link></div><div className="area-grid">{areas.slice(0,4).map((area,index)=><Link href={`/research/${area.slug}`} className="area-card" data-tone={area.visualTone} key={area.slug}><span className="area-index">0{index+1}</span><p className="area-kicker">{area.kicker}</p><h3>{area.name}</h3><p>{area.description}</p><i/></Link>)}</div></section>

    <section className="curator-band">
      <div className="curator-index">RG<br/><span>ARCHIVE</span></div>
      <div><p className="eyebrow">A three-layer archive</p><h2>Preserve. Describe. Interpret.</h2></div>
      <div className="curator-copy"><p><b>01 — Preserve</b> Original files and their order remain untouched.</p><p><b>02 — Describe</b> Archival records document what can actually be established.</p><p><b>03 — Interpret</b> Curatorial context and spatial experiences sit visibly above that evidence.</p></div>
    </section>

    <section className="section"><div className="section-head"><div><p className="eyebrow">From the curatorial catalog</p><h2>Objects retain their context.</h2></div><Link className="text-link" href="/explore">Browse all records →</Link></div><div className="record-grid"><RecordCard id="RG-C1001"/><RecordCard id="RG-C1003"/><RecordCard id="RG-C1007"/></div></section>

    <section className="principles"><div><p className="eyebrow">Archival commitments</p><h2>Evidence before interpretation.</h2></div><div className="principle-list"><div className="principle"><b>01</b><div><h3>Provenance over convenience</h3><p>Original context stays visible even when the public taxonomy changes.</p></div></div><div className="principle"><b>02</b><div><h3>Uncertainty is information</h3><p>Attribution and classification remain qualified until human review.</p></div></div><div className="principle"><b>03</b><div><h3>Access is deliberate</h3><p>Sensitive and private materials never become public by default.</p></div></div></div></section>
  </ArchiveShell>;
}
