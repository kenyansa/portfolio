import type { Job } from "../data/profile";

export function ExperienceList({ jobs, brief = false }: { jobs: Job[]; brief?: boolean }) {
  return (
    <ol className="mt-8 space-y-10 print:mt-3 print:space-y-4">
      {jobs.map((job) => (
        <li key={`${job.employer} ${job.dates}`} className="grid gap-x-8 md:grid-cols-[17rem_1fr] print:grid-cols-[11rem_1fr]">
          <p className="text-muted md:pt-1">{job.dates}</p>
          <div className="measure print:max-w-none">
            <h3 className="text-xl leading-snug sm:text-2xl sm:leading-snug">
              {job.title}, <span className="text-accent print:text-ink">{job.employer}</span>
            </h3>
            {brief ? (
              <p className="mt-1">{job.highlights[0]}</p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
