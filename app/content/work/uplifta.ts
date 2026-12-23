import { repositories } from "../../data/technologies";
import type { CaseStudy } from "./case-study";

export const uplifta: CaseStudy = {
  name: "Uplifta",
  summary:
    "A platform that takes donations and pays them directly to verified families in five African countries, by mobile money or bank.",
  role: "Personal project: design, front end and back end",
  dates: "December 2026, ongoing",
  stack: "TypeScript, React, Fastify, PostgreSQL, Kafka, RabbitMQ",
  notice:
    "Uplifta is a demonstration. It runs only on payment sandboxes and a simulator, never moves real money, and every person in it is made up.",
  links: [
    { label: "Code on GitHub", href: repositories.uplifta },
    { label: "Architecture decisions", href: `${repositories.uplifta}/tree/main/docs/adr` },
  ],
  numbers: [
    {
      value: "200",
      claim: "households recorded offline, then synced with none lost or duplicated",
      context:
        "The field app’s own sync code, run from Node against the real services, with the network cut partway.",
    },
    {
      value: "0",
      claim: "double payments in the chaos suite",
      context: "Six batches of 200, with services and brokers killed or frozen in the middle.",
    },
    {
      value: "3,000",
      claim: "payments made and booked once each, in 4.6 minutes",
      context: "Against the simulator, on a four-core development machine.",
    },
    {
      value: "2,100",
      claim: "automated tests, approximately",
      context: "Unit, property-based, integration, contract and browser tests.",
    },
  ],
  limits: [
    "The field app has not been tested on a real low-end phone, only on Chrome’s imitation of one.",
    "The Swahili still needs a native speaker’s review, above all the consent statement.",
    "A six-digit PIN does not stop someone who copies the phone’s storage and tries every PIN elsewhere. The phone’s own lock has to.",
    "Sending reaches about 11 payments a second over three rails, against a target of 50 for each rail.",
    "A batch of 100,000 has not been shown to complete. The next step is to run it on a larger machine.",
    "There is no hosted demo yet.",
  ],
};
