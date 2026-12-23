import type { MetaFunction } from "react-router";
import { pageMeta } from "../components/page-meta";
import { Journey } from "../content/work/journey";
import { uplifta as study } from "../content/work/uplifta";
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
    <article className="page pt-10 sm:pt-16">
      <header>
        <h1 className="title-1">{study.name}</h1>
        <p className="measure mt-5 text-xl leading-normal">{study.summary}</p>
        {study.notice && (
          <p className="measure mt-6 rounded-md border border-line bg-surface p-4 text-base">{study.notice}</p>
        )}
        <dl className="mt-8 grid gap-5 border-y border-line py-5 text-base md:grid-cols-3 md:gap-8">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="text-sm text-muted">{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-3 flex flex-wrap gap-x-6">
          {study.links.map((link) => (
            <li key={link.href}>
              <a className="link inline-flex min-h-11 items-center" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <div className="prose">
        <Story components={{ Journey, DemoSection }} />
      </div>

      <section className="mt-16">
        <h2 className="title-2">Proof</h2>
        <dl className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {study.numbers.map((number) => (
            <div key={number.claim} className="border-t border-ink pt-3">
              <dt>
                <span className="block font-mono text-3xl">{number.value}</span>
                <span className="mt-1 block font-medium">{number.claim}</span>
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
    </article>
  );
}
