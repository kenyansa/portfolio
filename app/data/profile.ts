export interface Job {
  title: string;
  employer: string;
  dates: string;
  /** The first is also shown on the home page. */
  highlights: [string, ...string[]];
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
  education: { name: string; detail: string }[];
}

export const profile: Profile = {
  name: "Justine Kenyansa",
  title: "Senior full-stack engineer",
  location: "Nairobi",
  availability: "Open to on-site and remote roles",
  github: "https://github.com/kenyansa",
  email: "kenyansajustine@gmail.com",
  linkedin: "https://www.linkedin.com/in/kenyansa",
  experience: [
    {
      title: "Senior Full-Stack Developer",
      employer: "RiverCross Tracking",
      dates: "July 2024 to present",
      highlights: [
        "Design and build the real-time React dashboards that customers use to monitor more than 50,000 tracked assets.",
        "Integrate REST and GraphQL APIs for analytics, with custom dashboards and automated reports.",
        "Automated releases to staging and production with GitHub Actions, cutting release cycle time by 40%.",
        "Redesigned state management in high-traffic applications to remove unnecessary API calls.",
        "Guide architecture and integration design, lead sprint planning and code reviews, and mentor developers.",
        "Audit and fix applications against WCAG 2.1 AA, and resolve escalated production incidents.",
      ],
    },
    {
      title: "Mid-Level Full-Stack Developer",
      employer: "RiverCross Tracking",
      dates: "July 2023 to June 2024",
      highlights: [
        "Built a reusable, accessible component system in React and TypeScript.",
        "Worked with back-end engineers on API integration, and improved load times with lazy loading and code splitting.",
      ],
    },
    {
      title: "E-Commerce Developer",
      employer: "Optica",
      dates: "June 2021 to July 2023",
      highlights: [
        "Owned the e-commerce sites for Kenya, Rwanda and Uganda, improving Core Web Vitals and search ranking.",
        "Integrated payment gateways, inventory systems and analytics.",
        "Designed and built landing pages that lifted conversion rates by 15%.",
      ],
    },
    {
      title: "E-Commerce Systems Consultant, part-time",
      employer: "Bowip Agencies",
      dates: "January 2023 to July 2023",
      highlights: [
        "Connected SAP ERP modules to custom front ends, and built sales and inventory dashboards that replaced manual reporting.",
      ],
    },
    {
      title: "Telecommunications Engineer",
      employer: "Alternative Communications",
      dates: "September 2019 to June 2021",
      highlights: [
        "Improved fibre network uptime by 30% across eight counties, and trained more than 26 engineers.",
      ],
    },
  ],
  education: [
    { name: "BEng, Electrical and Electronics Engineering", detail: "Moi University, 2018" },
    { name: "Full-Stack Web Development and UI/UX", detail: "Moringa School, 2022" },
    { name: "AWS Certified Cloud Practitioner", detail: "Certification" },
    { name: "Azure DevOps Solutions", detail: "Microsoft certification" },
    { name: "Graduate Engineer", detail: "Engineering Board of Kenya" },
    { name: "Languages", detail: "English and Kiswahili, both fluent" },
  ],
};
