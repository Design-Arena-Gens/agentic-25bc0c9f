import { experiences } from "@/content/data/site";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="mx-auto mt-24 max-w-4xl px-6">
      <h2 className="section-title">Experience</h2>
      <p className="mt-4 text-slate-300">
        Over nearly a decade of designing and building digital products, I’ve partnered with startups and global teams to craft intuitive
        tooling, resilient design systems, and customer-obsessed experiences.
      </p>
      <div className="mt-10 space-y-6">
        {experiences.map((job) => (
          <article key={job.company} className="card relative overflow-hidden rounded-3xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl text-white">{job.company}</h3>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{job.role}</p>
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">{job.period}</span>
            </div>
            <p className="mt-4 text-sm text-slate-300">{job.description}</p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-400 md:grid-cols-2">
              {job.achievements.map((achievement) => (
                <li key={achievement} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
