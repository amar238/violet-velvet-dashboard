import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, Eyebrow, Chip, QuoteBar } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";
import { services, inr } from "@/lib/clinic";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Fees — MindStory Clinic" },
      { name: "description", content: "Psychiatric evaluation, therapy, medication follow-ups and telepsychiatry with transparent fees." },
      { property: "og:title", content: "Services & Fees — MindStory Clinic" },
      { property: "og:description", content: "Support shaped around your needs, with clear session durations and consultation fees." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout mobileCta="Explore Appointment Slots" footer={["In-Person (Koregaon Park, Pune) & Online Telepsychiatry", "Strict Patient Confidentiality Guaranteed"]}>
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl md:grid-cols-[1.4fr_1fr]">
          <div className="px-5 py-8 md:px-8 md:py-14">
            <Eyebrow>How We Can Help</Eyebrow>
            <h1 className="mt-3 text-4xl md:text-5xl">Support shaped around your needs.</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Explore a thoughtful range of evidence-based mental-health services with clear session durations, transparent consultation fees, and gentle guidance at every step.</p>
          </div>
          <Img label="Stacked stones with eucalyptus branch" className="order-first m-5 mb-0 aspect-[16/9] rounded-2xl md:order-last md:m-0 md:aspect-auto md:rounded-none" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.n} className={`rounded-2xl border border-border p-5 md:p-6 ${i === 3 ? "bg-secondary" : "bg-card"}`}>
              <Chip className={i === 3 ? "bg-card" : ""}>{s.n} • {s.tag} • {s.mins} Mins • {inr(s.price)}</Chip>
              <h2 className="mt-3 text-2xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <QuoteBar quote="A plan should feel collaborative, clear, and right for the person receiving care." sub="How to Begin: 1. Message on WhatsApp → 2. Choose In-Person or Online Slot → 3. Begin Your First Session" />
        </div>
      </section>
    </SiteLayout>
  );
}
