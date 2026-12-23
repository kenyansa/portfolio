import { technologies } from "../data/technologies";

export function TechnologyList() {
  return (
    <dl className="mt-6 border-t border-line">
      {technologies.map(({ use, names, evidence }) => (
        <div key={use} className="grid gap-x-8 gap-y-1 border-b border-line py-4 md:grid-cols-[14rem_1fr]">
          <dt className="font-medium">{use}</dt>
          <dd>
            {names}
            <span className="no-print flex flex-wrap gap-x-5 text-base text-muted">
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
