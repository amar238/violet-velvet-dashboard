import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Users, Bell, FileText } from "lucide-react";
import { useAdmin } from "@/components/admin/store";
import { PageHead, card, Badge } from "@/components/admin/ui";
import { formatIST } from "@/lib/admin-rules";

export const Route = createFileRoute("/admin/")({ component: Overview });

const labels = { "1_day_before": "Day before, 8 PM", appointment_morning: "Morning, 8 AM", "30_minutes_before": "30 min before" } as const;

function Overview() {
  const { appointments, patients, reminders, prescriptions, services } = useAdmin();
  const now = new Date();
  const todayKey = formatIST(now, { dateStyle: "short" });
  const active = appointments.filter((a) => !a.cancelledAt);
  const today = active.filter((a) => formatIST(a.appointmentDate, { dateStyle: "short" }) === todayKey).sort((a, b) => +a.appointmentDate - +b.appointmentDate);
  const upcoming = active.filter((a) => a.appointmentDate > now);
  const pending = reminders.filter((r) => r.status === "pending").sort((a, b) => +a.scheduledAt - +b.scheduledAt);
  const pName = (id: string) => patients.find((p) => p.id === id)?.patientName ?? "Unknown";
  const sName = (id: string) => services.find((s) => s.id === id)?.name ?? "";

  const stats = [
    { label: "Today’s appointments", value: today.length, icon: CalendarDays },
    { label: "Upcoming", value: upcoming.length, icon: CalendarDays },
    { label: "Patients", value: patients.length, icon: Users },
    { label: "Pending reminders", value: pending.length, icon: Bell },
  ];

  return (
    <>
      <PageHead title="Good day, Dr. Rupali" sub={formatIST(now, { dateStyle: "full" })} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`${card} p-5`}>
            <s.icon className="h-5 w-5 text-primary" />
            <p className="mt-3 text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className={`${card} p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Today’s schedule</h2>
            <Link to="/admin/appointments" className="text-sm font-semibold text-primary">All appointments →</Link>
          </div>
          {today.length === 0 ? <p className="mt-4 text-muted-foreground">No appointments today.</p> : (
            <ul className="mt-4 divide-y divide-border">
              {today.map((a) => (
                <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-3">
                  <span className="font-semibold">{formatIST(a.appointmentDate, { timeStyle: "short" })}</span>
                  <div className="min-w-0"><p className="truncate font-medium">{pName(a.patientId)}</p><p className="truncate text-sm text-muted-foreground">{sName(a.serviceId)}</p></div>
                  <Badge>{a.consultationMode === "online" ? "Online" : "In-person"}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className={`${card} p-5`}>
          <h2 className="text-xl font-semibold">WhatsApp reminders queue</h2>
          {pending.length === 0 ? <p className="mt-4 text-muted-foreground">Nothing scheduled.</p> : (
            <ul className="mt-4 space-y-3">
              {pending.slice(0, 6).map((r) => (
                <li key={r.id} className="text-sm">
                  <p className="font-medium">{pName(r.patientId)} <span className="text-muted-foreground">• {labels[r.reminderType]}</span></p>
                  <p className="text-muted-foreground">{formatIST(r.scheduledAt)}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4" /> {prescriptions.length} prescriptions on file</p>
        </section>
      </div>
    </>
  );
}
