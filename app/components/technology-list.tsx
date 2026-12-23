import { technologies } from "../data/technologies";

export function TechnologyList() {
  return (
    <dl className="mt-8 border-t border-ink print:mt-2">
      {technologies.map(({ use, names, evidence }) => (
        <div key={use} className="grid gap-x-8 gap-y-2 border-b border-line py-5 md:grid-cols-[14rem_1fr] print:grid-cols-[11rem_1fr] print:py-1.5">
          <dt className="text-muted md:pt-1">{use}</dt>
          <dd className="grid gap-x-8 lg:grid-cols-[1fr_17rem] lg:items-baseline">
            <span className="text-xl leading-snug font-medium tracking-tight sm:text-2xl sm:leading-snug print:text-base print:font-normal print:tracking-normal">{names}</span>
            <span className="no-print flex flex-wrap gap-x-5 lg:justify-end text-base text-muted">
              {evidence.map(({ label, href }) => (
                <a key={label} className="link inline-flex min-h-11 items-center" href={href}>
                  {label}
                  <span className="sr-only"> code</span>
                </a>
              ))}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
