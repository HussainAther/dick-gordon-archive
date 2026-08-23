# Richard Gordon Digital Archive — Curatorial V5

This build replaces the earlier fictional demonstration catalog with a notes-grounded curatorial evidence layer derived from dated Ather–Gordon meeting notes and correspondence context (2024–2026).

## Added in V5

- Books With Wings / Education & Outreach
- CT, ART & MART as a long intellectual-history pathway
- Breast Imaging & RBYRCT late-career project dossier
- Differentiation Waves & Hierarchical Genome
- Origin of Life & Homochirality
- Diatoms as a richer research program
- Charles Breder & Schooling Fish target collection
- Patterns, Swarming & Biological Form, including “Unrolling the Snail”
- The Question Cabinet / Unfinished Questions
- How Dick Worked / Scientific Method & Working Practice
- Dick in His Own Words / oral-history pathway
- Books & Intellectual Autobiography
- Computed Tomography Instead of Calculus? educational idea
- Real collaborator network entries supported by the supplied notes
- Updated Research, Collections, People, Timeline, Publications, Explore, work-detail pages, and Gordon Map

## Evidence rule

The current catalog records are **curatorial evidence records**, not item-level descriptions of Gordon’s original files. Meeting notes can establish that a conversation, recollection, project, or proposed question was documented, but they do not replace original correspondence, manuscripts, code, photographs, notebooks, or publication records.

Every record therefore distinguishes:

1. what the supplied notes establish;
2. what remains interpretation or requires primary-source verification;
3. access/review status.

## Validation

`tsc --noEmit` passes with no TypeScript errors.

A full `next build` could not be completed in the offline packaging environment because Next.js attempted to download its platform SWC binary from npm. The failure was network-related, not a TypeScript compilation error.
