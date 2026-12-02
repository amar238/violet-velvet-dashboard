import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { SiteLayout, Eyebrow, Chip } from "@/components/site/SiteLayout";
import { Img } from "@/components/site/Img";
import { clinic, services, whatsappLink } from "@/lib/clinic";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Appointments — MindStory Clinic" },
      { name: "description", content: "Book or enquire on WhatsApp, or request a callback from Mind Story Clinic, Koregaon Park, Pune." },
      { property: "og:title", content: "Contact & Appointments — MindStory Clinic" },
      { property: "og:description", content: "Your first step can be simple." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "rounded-xl border border-border bg-background px-4 py-2.5";
const label = "block text-xs font-semibold uppercase tracking-widest text-muted-foreground";

function Contact() {
  const [mode, setMode] = useState("In-Person (Pune Clinic)");
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const phone = String(d.get("phone") ?? "").trim();
    if (!name || !phone) return setError("Please add your name and phone number.");
    setError("");
    const msg = `Hello, I'd like to request an appointment.\nName: ${name}\nPhone: ${phone}\nMode: ${mode}\nService: ${d.get("service")}\nPreferred slot: ${d.get("slot") || "Flexible"}`;
    window.open(whatsappLink(msg), "_blank");
  }

  return (
    <SiteLayout mobileCta="Message on WhatsApp">
      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
          <Eyebrow>Let’s Begin With A Conversation</Eyebrow>
          <h1 className="mt-3 text-4xl md:text-5xl">Your first step can be simple.</h1>
          <p className="mt-4 max-w-4xl text-lg text-muted-foreground">Have a question or want to enquire about an appointment? Reach out directly on WhatsApp or request a calm callback from our clinic desk.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-8 md:grid-cols-2 md:px-8">
        <div className="rounded-2xl border border-border bg-secondary p-5">
          <Img label="Clinic consultation room" className="hidden aspect-[16/9] rounded-xl md:block" />
          <Chip className="mt-5 bg-card">Clinic Location & Hours</Chip>
          <h2 className="mt-3 text-2xl font-semibold">Mind Story Clinic — Pune</h2>
          <ul className="mt-3 space-y-1.5">
            <li>✓ {clinic.address}</li>
            <li>✓ Phone / WhatsApp: <strong>{clinic.phoneDisplay}</strong></li>
            <li>✓ Email: <a className="underline-offset-2 hover:underline" href={`mailto:${clinic.email}`}>{clinic.email}</a></li>
            <li>✓ {clinic.hours}</li>
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Message Directly on WhatsApp <ArrowRight className="h-4 w-4" /></a>
        </div>
        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <Chip>Appointment & Callback Request</Chip>
          <h2 className="text-2xl font-semibold">Tell us how we can support you.</h2>
          <label className={`${field} block`}><span className={label}>Full Name</span><input name="name" placeholder="Priya Sharma" className="mt-1 w-full bg-transparent outline-hidden" /></label>
          <label className={`${field} block`}><span className={label}>Phone / WhatsApp Number</span><input name="phone" type="tel" placeholder="+91 98201 44210" className="mt-1 w-full bg-transparent outline-hidden" /></label>
          <fieldset className={field}>
            <legend className="sr-only">Preferred consultation mode</legend>
            <span className={label}>Preferred Consultation Mode</span>
            <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
              {["In-Person (Pune Clinic)", "Online Video (Telepsychiatry)"].map((m) => (
                <label key={m} className={`flex items-center gap-2 ${mode === m ? "font-semibold" : ""}`}>
                  <input type="radio" name="mode" checked={mode === m} onChange={() => setMode(m)} className="accent-primary" /> {m}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={field}>
            <span className={label}>Service & Preferred Slot</span>
            <div className="mt-1 grid gap-2 sm:grid-cols-2">
              <select name="service" aria-label="Service" className="bg-transparent outline-hidden">
                {services.map((s) => <option key={s.n}>{s.title} ({s.mins} Mins)</option>)}
              </select>
              <input name="slot" aria-label="Preferred slot" placeholder="Thursday, 4:30 PM" className="bg-transparent outline-hidden" />
            </div>
          </div>
          {error && <p className="text-sm font-medium text-destructive">{error}</p>}
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Confirm Appointment Request <ArrowRight className="h-4 w-4" /></button>
        </form>
        <p className="rounded-r-xl border-l-4 border-primary bg-muted px-6 py-4 text-sm font-semibold text-primary/80 md:col-span-2">Urgent Support Notice: If you are in immediate danger or experiencing a crisis, please contact local emergency services or call Tele-MANAS (24×7 India Helpline) at 14416.</p>
      </section>
    </SiteLayout>
  );
}
