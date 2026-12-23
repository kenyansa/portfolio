import type { Job } from "../data/profile";

export function ExperienceList({ jobs, brief = false }: { jobs: Job[]; brief?: boolean }) {
  return (
    <ol className="mt-6 space-y-8 print:mt-3 print:space-y-4">
      {jobs.map((job) => (
        <li key={`${job.employer} ${job.dates}`} className="grid gap-x-8 md:grid-cols-[14rem_1fr]">
          <p className="text-base text-muted">{job.dates}</p>
          <div className="measure print:max-w-none">
            <h3>
              {job.title}, {job.employer}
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
