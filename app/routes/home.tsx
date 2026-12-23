import { Link, type MetaFunction } from "react-router";
import { ExperienceList } from "../components/experience-list";
import { pageMeta } from "../components/page-meta";
import { Screen } from "../components/screen";
import { Signal } from "../components/signal";
import { TechnologyList } from "../components/technology-list";
import { paydeskHome } from "../content/work/screens";
import { UpliftaScreens } from "../content/work/uplifta-screens";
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
    tone: "band",
    text: "A timeout says nothing about what happened. Uplifta asks the provider before it pays again.",
    source: "Unknown outcomes",
    href: `${repositories.uplifta}/blob/main/docs/adr/0005-unknown-outcome-rule.md`,
  },
  {
    title: "Split only where it pays",
    tone: "bg-highlight text-on-highlight",
    text: "Each Uplifta service exists to protect data or contain a failure. Everything else stays together.",
    source: "Service boundaries",
    href: `${repositories.uplifta}/blob/main/docs/adr/0001-service-boundaries.md`,
  },
  {
    title: "Say what does not work",
    tone: "bg-ink text-paper",
    text: "Every case study ends with its limits, including the targets I have not met.",
    source: "Uplifta’s known limits",
    href: `${repositories.uplifta}#status`,
  },
];

export default function Home() {
  return (
    <>
      <section className="band">
        <div className="page pt-10 sm:pt-16">
          <h1 className="title-0 max-w-[12.5em]">
            I build products that stay correct when the network doesn’t.
          </h1>
          <div className="mt-10 sm:mt-14">
            <Signal />
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-12 sm:mt-14 lg:grid-cols-[5fr_7fr]">
            <div className="lg:pb-20">
              <p className="text-xl leading-normal">
                I’m {profile.name}, a senior full-stack engineer in {profile.location}. I work in TypeScript,
                React, Node.js and PostgreSQL, from the phone to the ledger.
              </p>
              <p className="mt-3 text-on-band-soft">{profile.availability}.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {profile.email && (
                  <a className="button-band" href={`mailto:${profile.email}`}>
                    Email me
                  </a>
                )}
                <Link className="button-band-quiet" to="/cv" prefetch="intent" viewTransition>
                  View CV
                </Link>
              </div>
            </div>
            <UpliftaScreens />
          </div>
        </div>
      </section>

      <div className="page pt-24 sm:pt-32">
      <section>
        <h2 className="title-1">Recorded once, paid once</h2>
        <div className="mt-6 grid gap-x-12 gap-y-4 lg:grid-cols-2">
          <p className="measure">
            <strong>Uplifta.</strong> {uplifta.summary} It is a demonstration, so no real money moves.
          </p>
          <p className="measure">
            Two moments make it hard: a sync that is cut halfway, and a payment whose reply never comes. Cause
            each one below.
          </p>
        </div>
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

      <section className="mt-24 sm:mt-36">
        <div className="grid items-end gap-x-12 gap-y-8 overflow-hidden rounded-2xl bg-paydesk pt-8 pl-6 sm:pt-12 sm:pl-12 lg:grid-cols-[2fr_3fr]">
          <div className="pr-6 lg:self-start lg:pr-0 lg:pb-12">
            <h2 className="title-1">PayDesk</h2>
            <p className="mt-6">
              Businesses sign up, pass document checks and collect M-Pesa payments. A React portal and a React
              Native payer app share their types, validation and translations, over a Laravel API.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6">
              <li>
                <a
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2"
                  href="https://paydesk-xum2.onrender.com"
                >
                  PayDesk live demo
                </a>
              </li>
              <li>
                <a
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2"
                  href={repositories.paydesk}
                >
                  PayDesk code
                </a>
              </li>
            </ul>
            <p className="text-base">The demo sleeps when idle and can take a minute to wake.</p>
          </div>
          <Screen image={paydeskHome} className="rounded-r-none rounded-b-none border-r-0 border-b-0" />
        </div>
      </section>

      <section className="mt-24 sm:mt-36">
        <h2 className="title-1">How I work</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.title} className={`flex flex-col rounded-2xl p-6 sm:p-8 ${principle.tone}`}>
              <h3 className="text-3xl leading-tight">{principle.title}</h3>
              <p className="mt-4 mb-6">{principle.text}</p>
              <a
                className="mt-auto inline-flex min-h-11 items-center font-medium underline underline-offset-4 hover:decoration-2"
                href={principle.href}
              >
                {principle.source}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 sm:mt-36">
        <h2 className="title-1">Technologies</h2>
        <TechnologyList />
      </section>

      {profile.experience.length > 0 && (
        <section className="mt-24 sm:mt-36">
          <h2 className="title-1">Experience</h2>
          <ExperienceList jobs={profile.experience} brief />
        </section>
      )}
      </div>
    </>
  );
}
