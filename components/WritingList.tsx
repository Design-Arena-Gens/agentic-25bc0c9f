import Link from "next/link";
import { articles } from "@/content/data/site";

export function WritingList() {
  return (
    <section id="writing" className="mx-auto mt-24 max-w-4xl px-6">
      <h2 className="section-title">Writing</h2>
      <p className="mt-4 text-slate-300">
        Essays on design systems, research, and building trustworthy, inclusive products.
      </p>
      <div className="mt-8 space-y-4">
        {articles.map((article) => (
          <Link key={article.title} href={article.href} className="block rounded-3xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-accent/70 hover:text-white">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
              <span>{article.date}</span>
              <span>Read →</span>
            </div>
            <h3 className="mt-3 font-display text-2xl text-white">{article.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
