export interface Job {
  title: string;
  employer: string;
  dates: string;
  summary: string;
}

interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string;
  github: string;
  /** Null until a public address is chosen. Nothing is shown in its place. */
  email: string | null;
  linkedin: string | null;
  /** Newest first. The section is hidden while this is empty. */
  experience: Job[];
}

export const profile: Profile = {
  name: "Justine Kenyansa",
  title: "Full-stack engineer",
  location: "Nairobi",
  availability: "Open to on-site and remote roles",
  github: "https://github.com/kenyansa",
  email: null,
  linkedin: null,
  experience: [],
};
