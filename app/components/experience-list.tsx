import type { Job } from "../data/profile";

export function ExperienceList({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="mt-6 space-y-8">
      {jobs.map((job) => (
        <li key={`${job.employer} ${job.dates}`} className="grid gap-x-8 md:grid-cols-[14rem_1fr]">
          <p className="text-muted">{job.dates}</p>
          <div className="measure">
            <h3>
              {job.title}, {job.employer}
            </h3>
            <p className="mt-1">{job.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
