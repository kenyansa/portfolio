import { Link, type MetaFunction } from "react-router";
import { ExperienceList } from "../components/experience-list";
import { pageMeta } from "../components/page-meta";
import { TechnologyList } from "../components/technology-list";
import { uplifta } from "../content/work/uplifta";
import { profile } from "../data/profile";
import { repositories } from "../data/technologies";
import { DemoSection } from "../features/demo/demo-section";

export const meta: MetaFunction = () =>
  pageMeta(
    "Justine Kenyansa, full-stack engineer in Nairobi",
    "Full-stack engineer in Nairobi working in TypeScript, React, Node.js and PostgreSQL. Open to on-site and remote roles.",
  );

const principles = [
  {
    title: "Treat “no answer” as a question",
    text: "A timeout says nothing about what happened. Uplifta asks the provider before it pays again.",
    source: "Unknown outcomes",
    href: `${repositories.uplifta}/blob/main/docs/adr/0005-unknown-outcome-rule.md`,
  },
  {
    title: "Split only where it pays",
    text: "Each Uplifta service exists to protect data or contain a failure. Everything else stays together.",
    source: "Service boundaries",
    href: `${repositories.uplifta}/blob/main/docs/adr/0001-service-boundaries.md`,
  },
  {
    title: "Say what does not work",
    text: "Every case study ends with its limits, including the targets I have not met.",
    source: "Uplifta’s known limits",
    href: `${repositories.uplifta}#status`,
  },
];

export default function Home() {
  return (
    <div className="page">
      <section className="pt-10 sm:pt-20">
        <h1 className="title-1 max-w-[17em]">
          I build products that stay correct when the network doesn’t, from the phone to the ledger.
        </h1>
        <p className="measure mt-6">
          I’m {profile.name}, a senior full-stack engineer in {profile.location} working in TypeScript, React,
          Node.js and PostgreSQL. {profile.availability}.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {profile.email && (
            <a className="button" href={`mailto:${profile.email}`}>
              Email me
            </a>
          )}
          <Link className={profile.email ? "button-quiet" : "button"} to="/cv" prefetch="intent" viewTransition>
            View CV
          </Link>
          <Link className="button-quiet" to="/work/uplifta" prefetch="intent" viewTransition>
            See the main project
          </Link>
        </div>
      </section>

      <section className="mt-20 sm:mt-28">
        <h2 className="title-2">Uplifta: recorded once, paid once</h2>
        <p className="measure mt-4">{uplifta.summary} It is a demonstration, so no real money moves.</p>
        <p className="measure mt-4">
          Two moments make it hard: a sync that is cut halfway, and a payment whose reply never comes. Cause
          each one below.
        </p>
        <DemoSection />
        <Link
          className="link mt-3 inline-flex min-h-11 items-center"
          to="/work/uplifta"
          prefetch="intent"
          viewTransition
        >
          Read the Uplifta case study
        </Link>
      </section>

      <section className="mt-20 sm:mt-28">
        <h2 className="title-2">Other work</h2>
        <div className="measure mt-6">
          <h3 className="text-xl">PayDesk</h3>
          <p className="mt-2">
            Businesses sign up, pass document checks and collect M-Pesa payments. A React portal and a React
            Native payer app share their types, validation and translations, over a Laravel API.
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-6">
            <li>
              <a className="link inline-flex min-h-11 items-center" href="https://paydesk-xum2.onrender.com">
                PayDesk live demo
              </a>
            </li>
            <li>
              <a className="link inline-flex min-h-11 items-center" href={repositories.paydesk}>
                PayDesk code
              </a>
            </li>
          </ul>
          <p className="text-base text-muted">The demo sleeps when idle and can take a minute to wake.</p>
        </div>
      </section>

      <section className="mt-20 sm:mt-28">
        <h2 className="title-2">How I work</h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.title}>
              <h3 className="text-xl">{principle.title}</h3>
              <p className="mt-2">{principle.text}</p>
              <a className="link inline-flex min-h-11 items-center" href={principle.href}>
                {principle.source}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 sm:mt-28">
        <h2 className="title-2">Technologies</h2>
        <TechnologyList />
      </section>

      {profile.experience.length > 0 && (
        <section className="mt-20 sm:mt-28">
          <h2 className="title-2">Experience</h2>
          <ExperienceList jobs={profile.experience} brief />
        </section>
      )}
    </div>
  );
}
