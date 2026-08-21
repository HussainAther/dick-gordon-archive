import Link from "next/link";
import { ArchiveShell, RecordCard } from "./archive-shell";
import { areas } from "./archive-data";

const repo = "dick-gordon-archive";
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const basePath = isGitHubActions ? `/${repo}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

const lenses = [
  { n:"01", label:"Research", title:"Follow the questions", text:"Explore provisional research themes while keeping the original archival order and provenance intact.", href:"/research" },
  { n:"02", label:"Objects", title:"Read the evidence", text:"Encounter drafts, notebooks, presentations, code, books, and publications as archival objects rather than anonymous files.", href:"/explore" },
  { n:"03", label:"People", title:"Trace collaboration", text:"Connect authors, collaborators, correspondents, students, and colleagues only when relationships have been verified.", href:"/people" },
  { n:"04", label:"Time", title:"See ideas develop", text:"Use chronology to understand how questions, projects, versions, and collaborations changed over a scientific life.", href:"/timeline" },
  { n:"05", label:"Space", title:"Enter the Gordon Map", text:"A lightweight spatial interpretation of the archive, with WebXR reserved for later when the relationships are trustworthy.", href:"/gordon-map" },
];

export default function Home() {
  return <ArchiveShell section="Home">
    <section className="memorial-hero">
      <div className="memorial-copy">
        <p className="eyebrow">In memory · Scientist · collaborator · restless thinker</p>
        <h1>Remembering Dr. Richard <em>“Dick” Gordon</em></h1>
        <p className="lede">A memorial and evolving scholarly archive preserving the scientific questions, working materials, collaborations, and intellectual pathways that shaped Richard Gordon’s work.</p>
        <div className="hero-actions">
          <Link className="button" href="/research">Explore his scientific world</Link>
          <Link className="button-secondary" href="/about">About this archive</Link>
        </div>
        <p className="hero-note"><span>Archive in progress</span> The public site is being built carefully from preserved source material. Unverified details remain visibly provisional.</p>
      </div>
      <aside
        className="portrait-placeholder"
        aria-label='Portrait of Dr. Richard "Dick" Gordon'
      >
        <div className="portrait-frame">
        <img
  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/richard-gordon-portrait.jpeg`}
  alt='Portrait of Dr. Richard "Dick" Gordon'
  className="portrait-image"
/>
        </div>

        <div className="portrait-caption">
          <b>Richard “Dick” Gordon</b>
          <span>Scientist, author, collaborator</span>
          <small>Richard Gordon Digital Archive</small>
        </div>
      </aside>
    </section>

    <section className="remembrance-band">
      <p className="eyebrow">A human entrance to the archive</p>
      <blockquote>“The aim is not merely to preserve files. It is to preserve enough context that future readers can understand how ideas developed, who shaped them, and where uncertainty remains.”</blockquote>
      <p className="quote-note">Curatorial statement for this archive · not a quotation attributed to Richard Gordon</p>
    </section>

    <section className="section memory-section">
      <div className="section-head"><div><p className="eyebrow">Remembering Dick</p><h2>A scientific life larger than a publication list.</h2></div></div>
      <div className="memory-grid">
        <div className="memory-copy"><p>This page is intended to become the personal front door to the Richard Gordon Digital Archive: a place for biography, photographs, stories from collaborators, and the context behind the research.</p><p>The deeper archive will remain more exacting—distinguishing published work from drafts, Gordon-authored material from papers he collected, and archival evidence from later interpretation.</p></div>
        <div className="curator-placeholder"><span>CURATOR NOTE · PLACEHOLDER</span><h3>Working together in the final years</h3><p>A first-person remembrance about the final 2.5 years of collaboration will live here after it has been written and reviewed.</p></div>
      </div>
    </section>

    <section className="lens-section">
      <div className="section-head lens-head"><div><p className="eyebrow">Five ways into the archive</p><h2>Not a folder tree. A set of scholarly lenses.</h2></div><p className="section-note">The same preserved object may be encountered through topic, person, chronology, collection, or spatial exploration.</p></div>
      <div className="lens-grid">{lenses.map(lens=><Link className="lens-card" href={lens.href} key={lens.n}><span className="lens-number">{lens.n}</span><p>{lens.label}</p><h3>{lens.title}</h3><small>{lens.text}</small><b>Explore →</b></Link>)}</div>
    </section>

    <section className="section"><div className="section-head"><div><p className="eyebrow">His scientific world</p><h2>Questions across scales, systems, and disciplines.</h2></div><Link className="text-link" href="/research">All research areas →</Link></div><div className="area-grid">{areas.slice(0,4).map((area,index)=><Link href={`/research/${area.slug}`} className="area-card" data-tone={area.visualTone} key={area.slug}><span className="area-index">0{index+1}</span><p className="area-kicker">{area.kicker}</p><h3>{area.name}</h3><p>{area.description}</p><i/></Link>)}</div></section>

    <section className="curator-band">
      <div className="curator-index">RG<br/><span>ARCHIVE</span></div>
      <div><p className="eyebrow">A three-layer archive</p><h2>Preserve. Describe. Interpret.</h2></div>
      <div className="curator-copy"><p><b>01 — Preserve</b> Original files and their order remain untouched.</p><p><b>02 — Describe</b> Archival records document what can actually be established.</p><p><b>03 — Interpret</b> Curatorial context and spatial experiences sit visibly above that evidence.</p></div>
    </section>

    <section className="section"><div className="section-head"><div><p className="eyebrow">From the prototype catalog</p><h2>Objects retain their context.</h2></div><Link className="text-link" href="/explore">Browse all samples →</Link></div><div className="notice"><b>Prototype notice:</b> These are demonstration records only. Real Richard Gordon records will replace them after manual review.</div><div className="record-grid record-grid-spaced"><RecordCard id="RG-P0001"/><RecordCard id="RG-P0008"/><RecordCard id="RG-P0010"/></div></section>

    <section className="contribute-section">
      <div><p className="eyebrow">For collaborators, students, friends & family</p><h2>Help complete the record.</h2></div>
      <div><p>Later versions of the archive can invite verified contributions: missing publications, photographs, memories, contextual notes, and corrections. No public submission system is active yet.</p><Link className="text-link" href="/about">Learn about the archival approach →</Link></div>
    </section>
  </ArchiveShell>;
}
