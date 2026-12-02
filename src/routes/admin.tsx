import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, CalendarDays, Users, FileText, Stethoscope, ExternalLink } from "lucide-react";
import { AdminStoreProvider } from "@/components/admin/store";
import { LeafMark } from "@/components/site/Logo";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Doctor Dashboard — MindStory Clinic" },
      { name: "description", content: "Private dashboard for managing patients, appointments and prescriptions." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLayout,
});

const links = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/admin/patients", label: "Patients", icon: Users },
  { to: "/admin/prescriptions", label: "Prescriptions", icon: FileText },
  { to: "/admin/services", label: "Services", icon: Stethoscope },
] as const;

function AdminLayout() {
  return (
    <AdminStoreProvider>
      <div className="min-h-screen bg-background md:grid md:grid-cols-[240px_1fr]">
        <aside className="bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:h-screen">
          <div className="flex items-center gap-2 px-5 py-5">
            <LeafMark className="h-6 w-6" />
            <span className="font-serif text-2xl font-semibold">MindStory</span>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: true }}
                className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium opacity-80 hover:bg-sidebar-accent hover:opacity-100"
                activeProps={{ className: "!bg-sidebar-primary !text-sidebar-primary-foreground !opacity-100" }}
              >
                <l.icon className="h-4 w-4" /> {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden px-5 pt-8 text-sm md:block">
            <div className="rounded-xl bg-sidebar-accent p-3">
              <p className="font-semibold">Dr. Rupali Shinde</p>
              <p className="text-xs opacity-75">Admin</p>
            </div>
            <Link to="/" className="mt-4 flex items-center gap-2 opacity-75 hover:opacity-100"><ExternalLink className="h-4 w-4" /> View website</Link>
          </div>
        </aside>
        <div className="min-w-0">
          <div className="border-b border-border bg-accent px-6 py-2 text-sm text-accent-foreground">Preview mode: sample data, changes are not saved yet.</div>
          <div className="mx-auto max-w-6xl p-5 md:p-8"><Outlet /></div>
        </div>
      </div>
    </AdminStoreProvider>
  );
}
