import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { useAdmin, type Mode } from "@/components/admin/store";
import { PageHead, card, btn, btnGhost, input, Field, Badge } from "@/components/admin/ui";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatIST, parseISTLocal } from "@/lib/admin-rules";

export const Route = createFileRoute("/admin/appointments")({ component: Appointments });

function Appointments() {
  const s = useAdmin();
  const [open, setOpen] = useState(false);
  const [resched, setResched] = useState<string | null>(null);
  const [tab, setTab] = useState<"upcoming" | "past" | "cancelled">("upcoming");
  const now = new Date();
  const list = s.appointments
    .filter((a) => (tab === "cancelled" ? a.cancelledAt : !a.cancelledAt && (tab === "upcoming" ? a.appointmentDate >= now : a.appointmentDate < now)))
    .sort((a, b) => (tab === "upcoming" ? +a.appointmentDate - +b.appointmentDate : +b.appointmentDate - +a.appointmentDate));

  function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const service = s.services.find((x) => x.id === d.get("serviceId"));
    const when = String(d.get("when") ?? "");
    if (!service || !when) return;
    s.addAppointment({
      patientId: String(d.get("patientId")),
      serviceId: service.id,
      appointmentDate: parseISTLocal(when),
      duration: service.duration,
      consultationMode: d.get("mode") as Mode,
      whatsappConsent: d.get("consent") === "on",
      ...(d.get("notes") ? { notes: String(d.get("notes")) } : {}),
    });
    setOpen(false);
  }

  return (
    <>
      <PageHead title="Appointments" sub="Confirm slots discussed on WhatsApp. Reminders are generated automatically." action={<button className={btn} onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> New appointment</button>} />
      <div className="mb-4 flex gap-2">
        {(["upcoming", "past", "cancelled"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${tab === t ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}>{t}</button>
        ))}
      </div>
      <div className={`${card} divide-y divide-border`}>
        {list.length === 0 && <p className="p-6 text-muted-foreground">No {tab} appointments.</p>}
        {list.map((a) => {
          const p = s.patients.find((x) => x.id === a.patientId);
          const svc = s.services.find((x) => x.id === a.serviceId);
          const rem = s.reminders.filter((r) => r.appointmentId === a.id && r.status === "pending").length;
          return (
            <div key={a.id} className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <p className="font-semibold">{p?.patientName} <span className="font-normal text-muted-foreground">• {p?.phone}</span></p>
                <p className="text-sm text-muted-foreground">{formatIST(a.appointmentDate)} • {svc?.name} • {a.duration} min</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Badge>{a.consultationMode === "online" ? "Online" : "In-person"}</Badge>
                  {a.cancelledAt ? <Badge tone="danger">Cancelled</Badge> : a.whatsappConsent ? <Badge tone="muted">{rem} reminder{rem === 1 ? "" : "s"} queued</Badge> : <Badge tone="muted">No WhatsApp consent</Badge>}
                </div>
                {a.notes && <p className="mt-1 text-sm">{a.notes}</p>}
              </div>
              {!a.cancelledAt && a.appointmentDate >= now && (
                <div className="flex gap-2">
                  <button className={btnGhost} onClick={() => setResched(a.id)}>Reschedule</button>
                  <button className={`${btnGhost} text-destructive`} onClick={() => confirm("Cancel this appointment?") && s.cancelAppointment(a.id)}>Cancel</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>New appointment</DialogTitle></DialogHeader>
          <form onSubmit={create} className="space-y-3">
            <Field label="Patient"><select name="patientId" className={input} required>{s.patients.map((p) => <option key={p.id} value={p.id}>{p.patientName}</option>)}</select></Field>
            <Field label="Service"><select name="serviceId" className={input} required>{s.services.filter((x) => x.isActive).map((x) => <option key={x.id} value={x.id}>{x.name} ({x.duration} min)</option>)}</select></Field>
            <Field label="Date & time (IST)"><input name="when" type="datetime-local" className={input} required /></Field>
            <Field label="Mode"><select name="mode" className={input}><option value="in_person">In-person</option><option value="online">Online</option></select></Field>
            <Field label="Notes"><textarea name="notes" className={input} rows={2} /></Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="consent" defaultChecked className="accent-primary" /> Patient agreed to WhatsApp reminders</label>
            <button className={btn}>Save appointment</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={resched !== null} onOpenChange={(o) => !o && setResched(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Reschedule</DialogTitle></DialogHeader>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const v = String(new FormData(e.currentTarget).get("when") ?? "");
              if (resched && v) s.rescheduleAppointment(resched, parseISTLocal(v));
              setResched(null);
            }}
          >
            <Field label="New date & time (IST)"><input name="when" type="datetime-local" className={input} required /></Field>
            <button className={btn}>Update</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
