import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiteLayout, Eyebrow, QuoteBar } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";
import { blogs } from "@/lib/clinic";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "The Mind Story Journal — MindStory Clinic" },
      { name: "description", content: "Approachable reads on emotional well-being, relationships and everyday mental health by Dr. Rupali Shinde." },
      { property: "og:title", content: "The Mind Story Journal" },
      { property: "og:description", content: "Small insights. More understanding." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});

const filters = ["All Articles", "Anxiety", "Self-Care", "Resilience", "Relationships"];

function Blog() {
  const [f, setF] = useState("All Articles");
  const list = f === "All Articles" ? blogs : blogs.filter((b) => b.cat === f);
  return (
    <SiteLayout mobileCta="Book a Consultation">
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
          <Eyebrow>The Mind Story Journal</Eyebrow>
          <h1 className="mt-3 text-4xl md:text-5xl">Small insights. More understanding.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Approachable reads on emotional well-being, relationships, and everyday mental health authored by Dr. Rupali Shinde.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map((x) => (
              <button key={x} onClick={() => setF(x)} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${f === x ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-secondary"}`}>
                {x === "Resilience" ? "Emotional Resilience" : x}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {list.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">New articles in this topic are coming soon.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {list.map((b) => (
              <article key={b.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <Img label={b.title} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-semibold text-primary/80">{b.cat} • {b.date} • {b.mins} min read</p>
                  <h2 className="mt-2 text-2xl font-semibold leading-snug">{b.title}</h2>
                  <p className="mt-2 flex-1 text-muted-foreground">{b.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">Read Article <ArrowRight className="h-4 w-4" /></span>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="mt-6 space-y-3">
          <QuoteBar quote="Knowledge can help make a difficult first conversation feel a little easier." />
          <p className="text-sm font-semibold text-muted-foreground">Note: Educational articles support informed conversations and are not a substitute for personalized clinical care.</p>
        </div>
      </section>
    </SiteLayout>
  );
}
