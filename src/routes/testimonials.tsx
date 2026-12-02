import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { SiteLayout, Eyebrow, Chip } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Patient Testimonials — MindStory Clinic" },
      { name: "description", content: "Reflections from clients who found clarity and steady support at Mind Story Clinic, Pune." },
      { property: "og:title", content: "Patient Testimonials — MindStory Clinic" },
      { property: "og:description", content: "Feeling understood can matter. 4.9 / 5 patient satisfaction." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Testimonials,
});

const reviews = [
  { tag: "Individual Therapy • 4 Months", title: "I felt listened to without judgement.", body: "From our very first conversation, nothing felt rushed or clinical. I was met with genuine warmth and patience while I found my footing.", who: "Ananya K., Pune" },
  { tag: "Anxiety Care • Telepsychiatry", title: "Everything was explained clearly.", body: "My questions about coping routines and therapy milestones were answered clearly so I always felt like an active partner in my progress.", who: "Rohan M., Mumbai" },
];

function Testimonials() {
  return (
    <SiteLayout mobileCta="Take Your First Step" footer={["MindStory Clinic • Ethical & Confidential Care", "Take the First Step at Your Own Pace"]}>
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
          <Eyebrow>Patient Experiences</Eyebrow>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <h1 className="text-4xl md:text-5xl">Feeling understood can matter.</h1>
            <Chip><Star className="mr-1 inline h-4 w-4 fill-current" />4.9 / 5 Patient Satisfaction</Chip>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Gentle reflections from clients who sought clarity, steadiness, and supportive clinical care at Mind Story Clinic.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-secondary md:grid-cols-[1fr_1.3fr]">
          <Img label="Calm therapy room with armchairs and plants" className="aspect-[16/10] md:aspect-auto md:min-h-80" />
          <div className="p-6 md:p-8">
            <p className="text-sm font-semibold text-primary/80">Featured Client Reflection • In-Person Care</p>
            <p className="mt-3 font-serif text-2xl italic">“The space felt warm, calm, and welcoming from the moment I walked in. Dr. Rupali’s guidance has truly helped me find balance in life.”</p>
            <p className="mt-4 text-muted-foreground">“I used to feel overwhelmed by daily anxiety, but the gentle structure of our sessions gave me practical tools I could rely on every week.”</p>
            <p className="mt-4 font-semibold">— Sneha D., Koregaon Park, Pune (6 Months of Therapy)</p>
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {reviews.map((r) => (
            <article key={r.who} className="rounded-2xl border border-border bg-card p-6">
              <Chip>{r.tag}</Chip>
              <h2 className="mt-3 text-2xl font-semibold">“{r.title}”</h2>
              <p className="mt-2 text-muted-foreground">“{r.body}”</p>
              <p className="mt-3 font-semibold">— {r.who}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-r-xl border-l-4 border-primary bg-muted px-6 py-4 text-sm font-semibold text-primary/80">Ethical Standard: Individual experiences vary. Sample testimonials are illustrative and published only with informed written patient permission.</p>
      </section>
    </SiteLayout>
  );
}
