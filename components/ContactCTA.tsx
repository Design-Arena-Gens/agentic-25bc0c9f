import Link from "next/link";

export function ContactCTA() {
  return (
    <section id="contact" className="mx-auto mt-24 max-w-4xl px-6 pb-32">
      <div className="card overflow-hidden rounded-3xl p-10">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/10 via-transparent to-lavender/10" />
        <h2 className="section-title">Let’s collaborate</h2>
        <p className="mt-4 text-slate-300">
          I’m currently partnering with teams shipping data-rich experiences, product platforms, and creative tools. Have a challenge in
          mind?
        </p>
        <Link
          href="mailto:hello@avamorgan.design"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-midnight transition hover:-translate-y-[1px] hover:shadow-glow"
        >
          hello@avamorgan.design
        </Link>
      </div>
    </section>
  );
}
