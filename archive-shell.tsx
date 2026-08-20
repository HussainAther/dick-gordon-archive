import Link from "next/link";
import type { ReactNode } from "react";
import { records } from "./archive-data";

const navigation = [
  ["Home", "/"], ["Research", "/research"], ["Publications", "/publications"],
  ["Timeline", "/timeline"], ["People", "/people"], ["Collections", "/collections"],
  ["Explore", "/explore"], ["Gordon Map", "/gordon-map"], ["About", "/about"],
];

export function ArchiveShell({ children, section }: { children: ReactNode; section?: string }) {
  return <div className="archive-site">
    <div className="prototype-bar">
      <span>STATIC PROTOTYPE · V3</span>
      <p>No real archival files are connected. All catalog records remain demonstration metadata.</p>
    </div>
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Richard Gordon Digital Archive home">
        <span className="monogram">RG</span>
        <span className="wordmark-copy"><strong>Richard Gordon</strong><small>Digital Archive</small></span>
      </Link>
      <div className="header-right">
        <p className="header-status"><i/> Prototype collection · human review first</p>
        <nav aria-label="Primary navigation">{navigation.map(([label, href]) => <Link key={href} href={href} className={section === label ? "active" : ""}>{label}</Link>)}</nav>
      </div>
    </header>
    <main>{children}</main>
    <footer>
      <div><span className="monogram small">RG</span><p>A prototype scholarly archive for the scientific work and intellectual legacy of Richard Gordon.</p></div>
      <p>Sample metadata only · Provenance before publication · Human review expected</p>
    </footer>
  </div>;
}

export function PageIntro({ eyebrow, title, text, count }: { eyebrow: string; title: string; text: string; count?: string }) {
  return <section className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{text}</p></div>{count && <span className="folio">{count}</span>}</section>;
}

export function RecordCard({ id }: { id: string }) {
  const item = records.find(record => record.id === id)!;
  return <Link href={`/works/${item.id.toLowerCase()}`} className="record-card">
    <div className="record-topline"><span>{item.id}</span><span className={`access ${item.access.toLowerCase().replace(" ", "-")}`}>{item.access}</span></div>
    <p className="record-kind">{item.type} · {item.date}</p>
    <h3>{item.title}</h3>
    <p className="record-summary">{item.description}</p>
    <div className="tags">{item.topics.slice(0, 2).map(topic => <span key={topic}>{topic}</span>)}</div>
    <div className="record-footer"><span>{item.sourceType === "MOCK" ? "Prototype source" : item.sourceType}</span><span className="record-link">Open record <b>↗</b></span></div>
  </Link>;
}

export function PlaceholderIndex({ section, title, text }: { section: string; title: string; text: string }) {
  return <ArchiveShell section={section}><PageIntro eyebrow="Prototype directory" title={title} text={text}/><section className="placeholder-panel"><p className="eyebrow">Information architecture preview</p><h2>This directory is intentionally lightweight.</h2><p>It establishes the route and visual hierarchy without asserting real archival facts. Records will appear here only after provenance, authorship, rights, and access review.</p><Link href="/explore" className="text-link">Explore the 12 demonstration records →</Link></section></ArchiveShell>;
}
