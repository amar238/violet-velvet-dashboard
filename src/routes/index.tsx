import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, Clock, Heart, Leaf, Monitor, UserRound } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";
import { blogs, pillars, whatsappLink } from "@/lib/clinic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MindStory Clinic — A Healthier Mind Begins With Understanding" },
      { name: "description", content: "Compassionate, evidence-based mental healthcare with Dr. Rupali Shinde in Koregaon Park, Pune and online." },
      { property: "og:title", content: "MindStory Clinic — Mental Wellness & Clinical Psychology" },
      { property: "og:description", content: "Compassionate, evidence-based mental healthcare for a more balanced and fulfilling life." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const icons = [Lightbulb, Clock, Heart, Leaf, Monitor, UserRound];

function Home() {
  return (
    <SiteLayout mobileCta="Book an Appointment">
      <section className="relative overflow-hidden bg-card">
        <div className="mx-auto grid max-w-7xl md:grid-cols-[1.1fr_1fr]">
          <Img label="Dr. Rupali Shinde at her desk" className="order-first m-5 mb-0 aspect-[16/9] rounded-2xl md:order-last md:m-0 md:aspect-auto md:min-h-[440px] md:rounded-none" />
          <div className="px-5 py-8 md:px-8 md:py-16">
            <p className="text-sm font-semibold tracking-wide text-primary/80">— Mental Wellness & Clinical Psychology —</p>
            <h1 className="mt-4 text-4xl leading-tight md:text-6xl">A Healthier Mind Begins With Understanding.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">Compassionate, evidence-based mental healthcare for a more balanced and fulfilling life.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
                Book an Appointment <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/services" className="rounded-full border-2 border-primary px-6 py-2.5 font-semibold text-primary hover:bg-secondary">Explore Our Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto hidden max-w-7xl grid-cols-6 divide-x divide-border md:grid">
          {pillars.map((p, i) => {
            const Icon = icons[i] ?? Leaf;
            return (
              <div key={p} className="flex flex-col items-center gap-2 px-3 py-5 text-center">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-[15px] font-semibold leading-snug">{p}</span>
              </div>
            );
          })}
        </div>
        <div className="mx-5 my-5 rounded-xl border border-border bg-accent p-4 md:hidden">
          <h3 className="font-sans font-semibold">6 Clinical Care Pillars</h3>
          <p className="mt-1 text-sm text-muted-foreground">Psychiatric Evaluations • Medication • Therapy & Counseling • Holistic Health • Telepsychiatry • Crisis Care</p>
        </div>
      </section>

      <section className="bg-accent/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-2 md:px-8">
          <div className="flex gap-6 rounded-2xl bg-card p-5 md:bg-transparent md:p-0">
            <Img label="Portrait of Dr. Rupali Shinde" className="hidden h-40 w-40 shrink-0 rounded-2xl md:block" />
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">About Dr. Rupali Shinde</h2>
              <p className="mt-2 text-muted-foreground">With 6 years of experience in clinical psychology, Dr. Rupali Shinde offers compassionate and evidence-based care.</p>
              <Link to="/about" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Know More About Dr. Rupali <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] overflow-hidden rounded-2xl border border-border bg-secondary">
            <div className="p-5">
              <h2 className="text-2xl font-semibold md:text-3xl">Our Services</h2>
              <ul className="mt-2 space-y-1">
                {["Psychiatric Evaluations & Diagnosis", "Therapy & Counseling", "Medication Management"].map((s) => (
                  <li key={s}>✓ {s}</li>
                ))}
              </ul>
              <Link to="/services" className="mt-3 inline-flex items-center gap-1 font-semibold text-primary">View All Services <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <Img label="Stacked stones with eucalyptus" className="w-32 sm:w-56" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <h2 className="text-3xl font-semibold">Latest Blogs</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {blogs.map((b) => (
            <Link to="/blog" key={b.title} className="rounded-2xl border border-border bg-card p-3 transition-shadow hover:shadow-md">
              <Img label={b.homeTitle} className="aspect-[16/7] rounded-lg" />
              <h3 className="mt-3 font-sans text-lg font-semibold leading-snug">{b.homeTitle}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.date}, {b.year} • {b.mins} min read</p>
            </Link>
          ))}
          <div className="flex flex-col rounded-2xl border border-border bg-secondary p-5">
            <span className="font-serif text-3xl leading-none text-primary">“</span>
            <p className="mt-2 text-lg">Dr. Rupali’s guidance has truly helped me find balance in life.</p>
            <p className="mt-3 font-semibold">— Happy Patient</p>
            <div className="mt-auto flex justify-center gap-2 pt-4">
              <span className="h-2 w-2 rounded-full bg-primary" /><span className="h-2 w-2 rounded-full bg-primary/40" /><span className="h-2 w-2 rounded-full bg-primary/20" />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
