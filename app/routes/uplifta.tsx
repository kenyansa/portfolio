import type { MetaFunction } from "react-router";
import { pageMeta } from "../components/page-meta";
import { Journey } from "../content/work/journey";
import { uplifta as study } from "../content/work/uplifta";
import { Decision, Decisions } from "../content/work/decisions";
import { UpliftaScreens } from "../content/work/uplifta-screens";
import Story from "../content/work/uplifta.mdx";
import { DemoSection } from "../features/demo/demo-section";

export const meta: MetaFunction = () =>
  pageMeta("Uplifta: paying a family exactly once | Justine Kenyansa", study.summary);

const facts = [
  ["Role", study.role],
  ["Dates", study.dates],
  ["Built with", study.stack],
];

export default function Uplifta() {
  return (
    <article data-brand="uplifta">
      <header className="band">
        <div className="page pt-10 sm:pt-16">
          <h1 className="title-0">{study.name}</h1>
          <p className="mt-6 max-w-[42rem] text-xl leading-normal sm:text-2xl sm:leading-normal">{study.summary}</p>
          {study.notice && <p className="measure mt-5 text-on-band-soft">{study.notice}</p>}
          <ul className="mt-7 flex flex-wrap gap-3">
            {study.links.map((link, index) => (
              <li key={link.href}>
                <a className={index === 0 ? "button-band" : "button-band-quiet"} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid gap-5 border-t border-on-band/30 py-5 text-base md:grid-cols-3 md:gap-8">
            {facts.map(([term, detail]) => (
              <div key={term}>
                <dt className="text-sm text-on-band-soft">{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <UpliftaScreens />
          </div>
        </div>
      </header>

      <div className="page pt-16 sm:pt-24">
      <div className="prose">
        <Story components={{ Journey, DemoSection, Decisions, Decision }} />
      </div>

      <section className="mt-16">
        <h2 className="title-2">Proof</h2>
        <dl className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {study.numbers.map((number) => (
            <div key={number.claim} className="border-t border-ink pt-3">
              <dt>
                <span className="block text-6xl font-semibold tracking-tighter text-accent sm:text-7xl">{number.value}</span>
                <span className="mt-3 block text-xl leading-snug font-medium">{number.claim}</span>
              </dt>
              <dd className="mt-1 text-base text-muted">{number.context}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="measure mt-16">
        <h2 className="title-2">Limits</h2>
        <p className="mt-4">What does not work yet, or has not been shown to.</p>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          {study.limits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </section>
      </div>
    </article>
  );
}
