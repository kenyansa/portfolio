import type { MetaFunction } from "react-router";
import { ExperienceList } from "../components/experience-list";
import { pageMeta } from "../components/page-meta";
import { TechnologyList } from "../components/technology-list";
import { uplifta } from "../content/work/uplifta";
import { profile } from "../data/profile";
import { repositories } from "../data/technologies";

export const meta: MetaFunction = () =>
  pageMeta(
    "CV | Justine Kenyansa, full-stack engineer",
    "CV of Justine Kenyansa, a full-stack engineer in Nairobi, open to on-site and remote roles.",
  );

const contacts = [
  profile.email && { label: profile.email, href: `mailto:${profile.email}` },
  profile.linkedin && { label: profile.linkedin.replace("https://www.", ""), href: profile.linkedin },
  { label: profile.github.replace("https://", ""), href: profile.github },
].filter((contact) => contact !== null && contact !== "");

export default function Cv() {
  return (
    <article>
      <header className="band">
        <div className="page pt-10 pb-14 sm:pt-16 sm:pb-20 print:p-0">
      <h1 className="title-1">{profile.name}</h1>
      <p className="mt-3 text-xl">{profile.title}</p>
      <p className="mt-1">
        {profile.location}. {profile.availability}.
      </p>
      <ul className="mt-1 flex flex-wrap gap-x-6">
        {contacts.map((contact) => (
          <li key={contact.href}>
            <a className="link-band inline-flex min-h-11 items-center print:min-h-0" href={contact.href}>
              {contact.label}
            </a>
          </li>
        ))}
      </ul>

      <button type="button" className="button-band no-print mt-5 cursor-pointer" onClick={() => window.print()}>
        Print or save as PDF
      </button>
        </div>
      </header>

      <div className="page">

      <section className="measure mt-10 print:mt-6">
        <h2 className="title-2">Summary</h2>
        <p className="mt-3">
          I build web and mobile products from the interface to the database, and care most about what they
          do when a network, a provider or a service fails. I have more than five years of experience running
          them in production, and I work with AI coding agents every day, guided by written specs and tests.
        </p>
      </section>

      {profile.experience.length > 0 && (
        <section className="mt-12 print:mt-6">
          <h2 className="title-2">Experience</h2>
          <ExperienceList jobs={profile.experience} />
        </section>
      )}

      <section className="measure mt-12 print:mt-6">
        <h2 className="title-2">Projects</h2>
        <h3 className="mt-5 text-xl">
          <a className="link" href={repositories.uplifta}>
            Uplifta
          </a>
        </h3>
        <p className="text-base text-muted">{uplifta.dates}. A demonstration on payment sandboxes.</p>
        <p className="mt-2">{uplifta.summary}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Three React apps, including one for field officers that works offline.</li>
          <li>Thirteen TypeScript services around a double-entry ledger.</li>
          <li>No double payments in tests that kill services in the middle of a batch.</li>
        </ul>
        <h3 className="mt-6 text-xl">
          <a className="link" href={repositories.paydesk}>
            PayDesk
          </a>
        </h3>
        <p className="mt-2">
          M-Pesa collection for businesses: a React portal, a React Native payer app and a Laravel API.
        </p>
      </section>

      <section className="mt-12 print:mt-6">
        <h2 className="title-2">Technologies</h2>
        <TechnologyList />
      </section>

      {profile.education.length > 0 && (
        <section className="mt-12 print:mt-6">
          <h2 className="title-2">Education and certifications</h2>
          <dl className="mt-6 grid gap-x-12 gap-y-4 print:mt-2 print:gap-y-2 sm:grid-cols-2 print:grid-cols-2">
            {profile.education.map(({ name, detail }) => (
              <div key={name} className="break-inside-avoid">
                <dt className="font-medium">{name}</dt>
                <dd className="text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      </div>
    </article>
  );
}
