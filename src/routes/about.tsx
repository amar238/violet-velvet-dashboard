import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout, Eyebrow } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";
import { whatsappLink } from "@/lib/clinic";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr. Rupali Shinde — MindStory Clinic" },
      { name: "description", content: "Meet Dr. Rupali Shinde, RCI-registered Senior Clinical Psychologist in Koregaon Park, Pune." },
      { property: "og:title", content: "About Dr. Rupali Shinde — MindStory Clinic" },
      { property: "og:description", content: "A space where you can feel heard. Clinical values, training and therapeutic philosophy." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  ["01. Empathy Without Hurry", "Sessions allow space to pause, reflect, and speak at your own comfort level."],
  ["02. Evidence-Led Methods", "Rooted in validated psychometric tools, CBT, ACT, and holistic care frameworks."],
  ["03. Warm Clinic Setting", "A sunlit, private, calming environment designed to ease first-visit nervousness."],
];

function About() {
  return (
    <SiteLayout mobileCta="Schedule First Consult" footer={["MindStory Clinic • Koregaon Park, Pune", "Compassionate Care • Evidence-Led Support"]}>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
          <Eyebrow>The Person Behind The Care</Eyebrow>
          <h1 className="mt-3 text-4xl md:text-5xl">A space where you can feel heard.</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Thoughtful care begins with listening. Get to know the clinical values, RCI-certified training, and calm therapeutic philosophy behind Mind Story Clinic.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">Know Your Doctor</span>
          <h2 className="mt-4 text-2xl font-semibold md:text-3xl">Care that is personal, thoughtful, and grounded in science.</h2>
          <p className="mt-3 text-muted-foreground">Dr. Rupali Shinde believes every individual deserves to be met with empathy, respect, and a collaborative plan shaped around their lived story. Her practice bridges cognitive-behavioral therapy (CBT), mindfulness-based stress reduction, and compassionate clinical assessment.</p>
          <ul className="mt-5 space-y-2">
            {["A warm, confidential, non-judgemental conversation", "Evidence-informed psychological assessment & CBT", "A collaborative care plan shaped around your pace", "Dedicated 50-minute unhurried in-person or video sessions"].map((x) => <li key={x}>✓ {x}</li>)}
          </ul>
          <p className="mt-5 rounded-xl bg-muted p-4 text-sm"><strong>Credentials:</strong> M.Phil in Clinical Psychology • RCI Registered Practitioner • 6+ Years Experience • Fluent in English, Hindi & Marathi</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
          <Img label="Dr. Rupali Shinde smiling at her desk" className="aspect-[4/3]" />
          <div className="p-6">
            <p className="text-sm font-semibold text-primary/80">Founder & Senior Clinical Psychologist</p>
            <h3 className="mt-1 text-2xl font-semibold">Dr. Rupali Shinde</h3>
            <p className="mt-2 text-muted-foreground">Specializing in anxiety disorders, mood balance, workplace burnout, and emotional resilience in Koregaon Park, Pune & online across India.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-8">
        {values.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-xl font-semibold">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <div className="rounded-2xl bg-secondary p-8 text-center">
          <p className="font-serif text-2xl italic">“You do not have to have all the words. We can begin wherever you are.”</p>
          <p className="mt-3 font-semibold text-primary/80">— Dr. Rupali Shinde • Mind Story Clinic, Pune</p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-5 hidden items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground md:inline-flex">Schedule First Consult <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </SiteLayout>
  );
}
