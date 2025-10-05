import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { WritingList } from "@/components/WritingList";
import { ContactCTA } from "@/components/ContactCTA";

export default function HomePage() {
  return (
    <main className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10 blur-3xl">
        <div className="absolute left-1/3 top-[-8rem] h-72 w-72 rounded-full bg-accent/30 mix-blend-screen" />
        <div className="absolute right-1/4 top-0 h-60 w-60 rounded-full bg-lavender/20 mix-blend-screen" />
        <div className="absolute inset-x-0 bottom-[-10rem] mx-auto h-96 w-[36rem] rounded-full bg-accent/10 mix-blend-screen" />
      </div>
      <Header />
      <Hero />
      <About />
      <ExperienceTimeline />
      <ProjectShowcase />
      <WritingList />
      <ContactCTA />
      <footer className="mx-auto mt-16 flex max-w-4xl justify-between px-6 pb-24 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} Ava Morgan. Crafted in Seattle.</span>
        <span>Built with Next.js & Tailwind CSS</span>
      </footer>
    </main>
  );
}
