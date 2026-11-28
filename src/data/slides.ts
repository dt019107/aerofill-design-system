export const FIGMA_DECK_URL =
  'https://www.figma.com/deck/OUwk5euRoudGWR8ymE1XEd/Untitled?node-id=1-42&t=2qnVF1jCez05TD9R-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1';

export const FIGMA_EMBED_URL = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(
  FIGMA_DECK_URL
)}`;

export interface SlideMeta {
  id: string;
  number: number;
  title: string;
  sectionGroup: 'Intro' | 'Context' | 'Market' | 'Product';
}

export const SLIDES_META: SlideMeta[] = [
  { id: 'slide-1', number: 1, title: 'Hero — Deepak Tiwari', sectionGroup: 'Intro' },
  { id: 'slide-2', number: 2, title: 'About Me', sectionGroup: 'Intro' },
  { id: 'slide-3', number: 3, title: 'AeroFill Case Study Cover', sectionGroup: 'Context' },
  { id: 'slide-4', number: 4, title: 'Project Overview', sectionGroup: 'Context' },
  { id: 'slide-5', number: 5, title: 'The Flight Plan', sectionGroup: 'Context' },
  { id: 'slide-6', number: 6, title: "Problem — Ananya's Story", sectionGroup: 'Context' },
  { id: 'slide-7', number: 7, title: 'The Ghost Fleet', sectionGroup: 'Market' },
  { id: 'slide-8', number: 8, title: 'Two Problems. One Departure.', sectionGroup: 'Market' },
  { id: 'slide-9', number: 9, title: 'What AeroFill Is & Is Not', sectionGroup: 'Product' },
  { id: 'slide-10', number: 10, title: "India's Aviation Market Scale", sectionGroup: 'Market' },
  { id: 'slide-11', number: 11, title: 'Airline Load Factors Sept 2026', sectionGroup: 'Market' },
  { id: 'slide-12', number: 12, title: 'From Empty Capacity to Addressable Demand', sectionGroup: 'Product' },
];
