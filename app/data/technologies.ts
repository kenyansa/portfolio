export interface Technology {
  use: string;
  names: string;
  evidence: { label: string; href: string }[];
}

export const repositories = {
  uplifta: "https://github.com/kenyansa/uplifta",
  paydesk: "https://github.com/kenyansa/paydesk-far-sight",
  leaveTracker: "https://github.com/kenyansa/leave-tracker",
};

const uplifta = { label: "Uplifta", href: repositories.uplifta };
const paydesk = { label: "PayDesk", href: repositories.paydesk };
const leaveTracker = { label: "Leave Tracker", href: repositories.leaveTracker };

/** Only what the linked repositories show in use. */
export const technologies: Technology[] = [
  {
    use: "Interfaces",
    names: "TypeScript, React, React Native (Expo), Angular, Tailwind CSS, TanStack Query",
    evidence: [uplifta, paydesk, leaveTracker],
  },
  {
    use: "Offline",
    names: "Progressive web apps, service workers, IndexedDB, Web Crypto",
    evidence: [uplifta],
  },
  {
    use: "Services",
    names: "Node.js, Fastify, NestJS, Laravel",
    evidence: [uplifta, leaveTracker, paydesk],
  },
  {
    use: "Data and messaging",
    names: "PostgreSQL, Redis, Kafka, RabbitMQ",
    evidence: [uplifta],
  },
  {
    use: "Payments, in sandboxes",
    names: "M-Pesa Daraja, MTN MoMo, PayPal",
    evidence: [uplifta, paydesk],
  },
  {
    use: "Testing and operations",
    names: "Vitest, Playwright, Testcontainers, Docker, GitHub Actions, OpenTelemetry, Prometheus, Grafana",
    evidence: [uplifta],
  },
];
