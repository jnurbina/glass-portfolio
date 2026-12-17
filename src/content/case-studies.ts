export interface CaseStudy {
  id: string;
  title: string;
  context: string; // company / timeframe
  problem: string;
  role: string;
  stack: string[];
  outcome: string; // lead with the metric
  link?: { label: string; href: string };
  image?: string;
  /** If set, the 3D Experiments pane can launch an in-browser demo. */
  actionId?: string;
}

// Filled in by the case-studies PR.
export const caseStudies: CaseStudy[] = [];
