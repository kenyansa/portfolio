/** What every case study must state. A missing field fails the type check. */
export interface CaseStudy {
  name: string;
  summary: string;
  role: string;
  dates: string;
  stack: string;
  notice: string | null;
  links: [{ label: string; href: string }, ...{ label: string; href: string }[]];
  numbers: { value: string; claim: string; context: string }[];
  limits: [string, ...string[]];
}
