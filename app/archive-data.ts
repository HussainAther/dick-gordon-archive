export type AccessLevel = "PUBLIC" | "REVIEW REQUIRED" | "RESTRICTED";
export type Confidence = "VERIFIED" | "PROVISIONAL" | "UNVERIFIED";

export type ResearchArea = {
  slug: string;
  name: string;
  kicker: string;
  description: string;
  visualTone: "rust" | "forest" | "ochre" | "blue" | "rose" | "clay" | "violet";
};

export type Person = {
  id: string;
  name: string;
  role: string;
  note: string;
  confidence: Confidence;
};

export type Work = {
  id: string;
  title: string;
  creators: string[];
  date: string;
  type: string;
  status: string;
  topics: string[];
  abstract: string;
  attributionConfidence: Confidence;
};

export type SourceLocation = {
  id: string;
  label: string;
  sourceType: "MOCK" | "LOCAL_EXTERNAL_DRIVE" | "GOOGLE_DRIVE";
  originalPath: string;
  sourceUrl?: string;
  preservationNote: string;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  scopeNote: string;
};

export type ArchivalItem = {
  id: string;
  workId: string;
  sourceId: string;
  collectionIds: string[];
  objectLabel: string;
  evidenceNote: string;
  interpretationNote: string;
  relatedPeople: string[];
  relatedWorks: string[];
  access: AccessLevel;
};

export type ArchiveRecord = {
  id: string;
  workId: string;
  title: string;
  creators: string[];
  date: string;
  type: string;
  status: string;
  topics: string[];
  description: string;
  evidenceNote: string;
  interpretationNote: string;
  provenance: string;
  originalSource: string;
  sourceType: SourceLocation["sourceType"];
  relatedPeople: string[];
  relatedWorks: string[];
  collectionIds: string[];
  access: AccessLevel;
  attributionConfidence: Confidence;
};

export const areas: ResearchArea[] = [
  { slug: "embryogenesis", name: "Embryogenesis", kicker: "Form, force & differentiation", description: "How living form emerges through cell behavior, physical constraints, and developmental processes.", visualTone: "rust" },
  { slug: "origin-of-life", name: "Origin of Life", kicker: "Prebiotic systems & first organization", description: "Models and arguments concerning the transition from chemistry to organized living systems.", visualTone: "forest" },
  { slug: "diatoms", name: "Diatoms", kicker: "Morphology, taxonomy & evolution", description: "Research materials concerned with diatom structure, classification, and biological significance.", visualTone: "ochre" },
  { slug: "computed-tomography-imaging", name: "Computed Tomography & Imaging", kicker: "Reconstruction & image formation", description: "Computational approaches to tomography, reconstruction, and scientific imaging.", visualTone: "blue" },
  { slug: "breast-cancer", name: "Breast Cancer", kicker: "Imaging & translational research", description: "Materials at the intersection of imaging physics, detection, and clinical translation.", visualTone: "rose" },
  { slug: "public-health", name: "Public Health", kicker: "Institutions, policy & populations", description: "Research and commentary connecting science, health systems, and public decision-making.", visualTone: "clay" },
  { slug: "mathematical-biology", name: "Mathematical Biology", kicker: "Models of living organization", description: "Mathematical and computational approaches to biological structure and change.", visualTone: "violet" },
];

export const people: Person[] = [
  { id: "P-RG", name: "Richard Gordon", role: "Archive subject", note: "The archive will distinguish verified authorship from files merely collected or received by Gordon.", confidence: "VERIFIED" },
  { id: "P-A", name: "Collaborator A", role: "Placeholder collaborator", note: "Demonstration entity only; no real collaborator identity is asserted.", confidence: "UNVERIFIED" },
  { id: "P-B", name: "Contributor B", role: "Placeholder contributor", note: "Demonstration entity used to test uncertain co-creation metadata.", confidence: "UNVERIFIED" },
  { id: "P-C", name: "Researcher C", role: "Placeholder researcher", note: "Demonstration entity representing a person connected to collected material.", confidence: "UNVERIFIED" },
];

export const collections: Collection[] = [
  { id: "C-WORKING", slug: "working-research", name: "Working Research", description: "Drafts, notebooks, calculations, diagrams, and intermediate research objects.", scopeNote: "Prototype collection; final membership will be assigned only after archival review." },
  { id: "C-PUBLICATION", slug: "publication-pathways", name: "Publication Pathways", description: "Materials that may document movement from notes and drafts toward publication.", scopeNote: "Versions remain separate archival objects even when they represent the same intellectual work." },
  { id: "C-COLLECTED", slug: "collected-literature", name: "Collected Literature", description: "Reference literature and received material that should not be mistaken for Gordon-authored work.", scopeNote: "Authorship and ownership are intentionally distinct in this collection." },
  { id: "C-COMPUTATION", slug: "computational-materials", name: "Computational Materials", description: "Notebooks, code, models, and computational traces preserved as research process.", scopeNote: "Executable material will never be run automatically during archival ingestion." },
];

export const sources: SourceLocation[] = [
  { id: "S-MOCK", label: "Prototype source", sourceType: "MOCK", originalPath: "SAMPLE / NOT LINKED TO AN ARCHIVE", preservationNote: "No source file has been inspected. This is interface-only metadata." },
  { id: "S-LOCAL", label: "External drive source", sourceType: "LOCAL_EXTERNAL_DRIVE", originalPath: "/Volumes/External/…", preservationNote: "Future source location. Originals are to be treated as read-only." },
  { id: "S-GDRIVE", label: "Google Drive source", sourceType: "GOOGLE_DRIVE", originalPath: "DickGordonPapers/Laptop/…", sourceUrl: "https://drive.google.com/drive/folders/1qcth4x663nz1W4Asy1dRHjuuzbIgTsxj", preservationNote: "Future source location. Public links must be exposed only after item-level access review." },
];

export const works: Work[] = [
  { id: "W-0001", title: "Working Notes on Mechanical Constraints in Early Development", creators: ["Richard Gordon (placeholder attribution)"], date: "c. 1998", type: "Research notebook", status: "Working material", topics: ["Embryogenesis", "Morphogenesis", "Cell mechanics"], abstract: "Demonstration record representing working notes on physical models of early development.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0002", title: "Draft Diagram Series: Cell State Transitions", creators: ["Creator unverified"], date: "Undated", type: "Illustration set", status: "Draft", topics: ["Embryogenesis", "Developmental biology"], abstract: "A fictional demonstration record used to test uncertain dates and creator attribution.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0003", title: "Seminar Outline: From Cell Sheet to Body Plan", creators: ["Richard Gordon (placeholder attribution)", "Contributor B (placeholder)"], date: "c. 2004", type: "Presentation", status: "Unpublished", topics: ["Embryogenesis", "Morphogenesis"], abstract: "Sample presentation metadata illustrating a possible co-created teaching or seminar object.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0004", title: "Questions Toward a Model of First Organization", creators: ["Richard Gordon (placeholder attribution)"], date: "c. 2011", type: "Manuscript", status: "Working draft", topics: ["Origin of Life", "Self-organization"], abstract: "Demonstration manuscript record for testing draft status and thematic relationships.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0005", title: "Collected Reference Notes: Prebiotic Boundaries", creators: ["Compiler unverified"], date: "2012–2014", type: "Reference notes", status: "Collected material", topics: ["Origin of Life", "Reference literature"], abstract: "Sample record deliberately framed as collected reference material rather than authored work.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0006", title: "Diatom Form: Comparative Plate Study", creators: ["Creator unverified"], date: "c. 2008", type: "Image collection", status: "Research material", topics: ["Diatoms", "Morphology"], abstract: "Fictional visual-study record for evaluating image-collection metadata.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0007", title: "Chapter Draft: Reading Diatom Architecture", creators: ["Richard Gordon (placeholder attribution)", "Coauthor D (placeholder)"], date: "c. 2016", type: "Book chapter", status: "Draft", topics: ["Diatoms", "Taxonomy"], abstract: "Sample coauthored chapter record; factual publication status has not been asserted.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0008", title: "Reconstruction Geometry Experiment Log", creators: ["Richard Gordon (placeholder attribution)"], date: "c. 1987", type: "Experiment log", status: "Working material", topics: ["Computed Tomography & Imaging", "Reconstruction"], abstract: "Demonstration record representing iterative notes from an imaging experiment.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0009", title: "Notebook: Sparse-View Reconstruction Tests", creators: ["Creator unverified"], date: "c. 1991", type: "Computational notebook", status: "Working material", topics: ["Computed Tomography & Imaging", "Mathematical Biology"], abstract: "Sample computational-artifact record. No code has been executed and no notebook content has been inspected.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0010", title: "Concept Memo: Imaging Pathways for Earlier Detection", creators: ["Richard Gordon (placeholder attribution)", "Clinical collaborator (placeholder)"], date: "c. 2019", type: "Concept memo", status: "Unpublished", topics: ["Breast Cancer", "Computed Tomography & Imaging"], abstract: "Fictional memo record demonstrating how translational research might be contextualized without overstating authorship.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0011", title: "Public Health Systems — Annotated Talk Outline", creators: ["Richard Gordon (placeholder attribution)"], date: "c. 2015", type: "Lecture notes", status: "Unpublished", topics: ["Public Health", "Science policy"], abstract: "Demonstration lecture record for testing public-health materials in the archive taxonomy.", attributionConfidence: "UNVERIFIED" },
  { id: "W-0012", title: "Model Sketches for Coupled Biological Fields", creators: ["Creator unverified"], date: "Undated", type: "Mathematica notebook", status: "Working material", topics: ["Mathematical Biology", "Morphogenesis"], abstract: "Sample notebook record anticipating equations, code cells, and graphics without claiming that any such source has been located.", attributionConfidence: "UNVERIFIED" },
];

const archivalItems: ArchivalItem[] = works.map((work, index) => ({
  id: `RG-P${String(index + 1).padStart(4, "0")}`,
  workId: work.id,
  sourceId: "S-MOCK",
  collectionIds: work.status === "Collected material" ? ["C-COLLECTED"] : work.type.includes("notebook") || work.type === "Experiment log" ? ["C-WORKING", "C-COMPUTATION"] : work.status === "Draft" || work.status === "Working draft" ? ["C-WORKING", "C-PUBLICATION"] : ["C-WORKING"],
  objectLabel: `${work.type} demonstration object`,
  evidenceNote: "No archival evidence has been examined for this placeholder record.",
  interpretationNote: "The title, date, relationship, and thematic placement are fictional and exist only to exercise the interface.",
  relatedPeople: work.creators.map(name => name.replace(" (placeholder attribution)", "")),
  relatedWorks: index === 0 ? ["RG-P0002", "RG-P0003"] : index === 7 ? ["RG-P0009", "RG-P0010"] : index > 0 ? [`RG-P${String(Math.max(1, index)).padStart(4, "0")}`] : [],
  access: index === 5 || index === 9 ? "RESTRICTED" : index === 2 || index === 7 || index === 10 ? "PUBLIC" : "REVIEW REQUIRED",
}));

export const records: ArchiveRecord[] = archivalItems.map(item => {
  const work = works.find(candidate => candidate.id === item.workId)!;
  const source = sources.find(candidate => candidate.id === item.sourceId)!;
  return {
    id: item.id,
    workId: item.workId,
    title: work.title,
    creators: work.creators,
    date: work.date,
    type: work.type,
    status: work.status,
    topics: work.topics,
    description: work.abstract,
    evidenceNote: item.evidenceNote,
    interpretationNote: item.interpretationNote,
    provenance: source.preservationNote,
    originalSource: source.originalPath,
    sourceType: source.sourceType,
    relatedPeople: item.relatedPeople,
    relatedWorks: item.relatedWorks,
    collectionIds: item.collectionIds,
    access: item.access,
    attributionConfidence: work.attributionConfidence,
  };
});

export const timeline = [
  { year: "1960s–70s", title: "Foundational questions", text: "Placeholder period for early intellectual formation and work in biological organization." },
  { year: "1980s", title: "Imaging and reconstruction", text: "Sample grouping for computed-tomography experiments, methods, and collaborations." },
  { year: "1990s", title: "Mechanics of development", text: "Sample grouping for embryogenesis, cell behavior, and morphogenesis materials." },
  { year: "2000s", title: "Diatoms and living form", text: "Sample period connecting morphology, taxonomy, and comparative studies." },
  { year: "2010s", title: "Origins, systems, and translation", text: "Prototype grouping for origin-of-life, public-health, and imaging-related work." },
  { year: "2020s", title: "Late collaborations and unfinished work", text: "Reserved for carefully reviewed late-career projects, manuscripts, and collaborations." },
];

export function getCollectionNames(ids: string[]) {
  return ids.map(id => collections.find(collection => collection.id === id)?.name).filter(Boolean) as string[];
}
