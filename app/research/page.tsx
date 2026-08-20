import Link from "next/link";
import { ArchiveShell, PageIntro } from "../archive-shell";
import { areas } from "../archive-data";
export default function ResearchPage(){return <ArchiveShell section="Research"><PageIntro eyebrow="Provisional taxonomy" title="Research Areas" text="Seven provisional pathways into a complex body of scientific work. These categories are interpretive aids, not replacements for original order." count="07"/><section className="research-list">{areas.map((area,index)=><Link href={`/research/${area.slug}`} className="research-row" data-tone={area.visualTone} key={area.slug}><b>0{index+1}</b><div><h2>{area.name}</h2><small>{area.kicker}</small></div><p>{area.description}</p><i/></Link>)}</section></ArchiveShell>}
