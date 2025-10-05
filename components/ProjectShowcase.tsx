import Link from "next/link";
import { projects } from "@/content/data/site";

export function ProjectShowcase() {
  return (
    <section id="projects" className="mx-auto mt-24 max-w-5xl px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Selected Work</h2>
          <p className="mt-3 max-w-xl text-slate-300">
            A mix of product, brand, and systems design engagements where I led strategy, design, and front-end implementation.
          </p>
        </div>
        <Link href="#contact" className="text-sm font-semibold text-accent transition hover:text-lavender">
          Work together →
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="card flex h-full flex-col rounded-3xl p-6">
            <div className="mb-6 h-40 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-midnight shadow-inner" />
            <h3 className="font-display text-2xl text-white">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-slate-500">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-slate-700 px-3 py-1">
                  {tech}
                </span>
              ))}
            </div>
            <Link href={project.link} className="mt-6 text-sm font-semibold text-accent transition hover:text-lavender">
              View project
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
