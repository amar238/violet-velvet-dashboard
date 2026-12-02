import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { LeafMark } from "./Logo";
import { clinic, whatsappLink } from "@/lib/clinic";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({
  children,
  footer,
  mobileCta,
  mobileCtaHref,
}: {
  children: ReactNode;
  footer?: [string, string];
  mobileCta: string;
  mobileCtaHref?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-2.5 text-primary">
            <LeafMark className="hidden h-7 w-7 md:block" />
            <span className="font-serif text-2xl font-semibold md:text-3xl">MindStory</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                className="border-b-2 border-transparent py-1 text-[17px] text-foreground/80 transition-colors hover:text-primary"
                activeProps={{ className: "!border-primary font-semibold !text-primary" }}
              >
                {n.label}
              </Link>
            ))}
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:bg-primary/90">
              Book on WhatsApp
            </a>
          </nav>
          <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-semibold text-secondary-foreground lg:hidden" aria-expanded={open}>
            Menu {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-border bg-card px-5 py-3 lg:hidden">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className="block py-2.5 text-foreground/80" activeProps={{ className: "font-semibold !text-primary" }}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="mt-12 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm md:flex-row md:justify-between md:px-8">
          <span>{footer?.[0] ?? "Mind Story Clinic • Koregaon Park, Pune, Maharashtra"}</span>
          <span>{footer?.[1] ?? `Direct WhatsApp: ${clinic.phoneDisplay}`}</span>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-5 text-xs opacity-60 md:px-8">
          <Link to="/admin" className="hover:underline">Doctor dashboard</Link>
        </div>
      </footer>
      <a
        href={mobileCtaHref ?? whatsappLink()}
        target="_blank"
        rel="noreferrer"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 bg-primary py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground md:hidden"
      >
        {mobileCta} <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold tracking-wide text-primary/80">— {children} —</p>;
}

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-block rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground ${className}`}>{children}</span>;
}

export function QuoteBar({ quote, sub }: { quote: string; sub?: ReactNode }) {
  return (
    <div className="rounded-r-xl border-l-4 border-primary bg-muted px-6 py-4">
      <p className="font-serif text-lg italic md:text-xl">“{quote}”</p>
      {sub && <p className="mt-1.5 text-sm font-semibold text-primary/80">{sub}</p>}
    </div>
  );
}
