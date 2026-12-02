import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAdmin, type Prescription, type Medicine } from "@/components/admin/store";
import { PageHead, card, btn, btnGhost, input, Field, Badge } from "@/components/admin/ui";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { canCreatePrescription, formatIST } from "@/lib/admin-rules";

export const Route = createFileRoute("/admin/prescriptions")({ component: Prescriptions });

const emptyMed: Medicine = { name: "", dosage: "", frequency: "", duration: "" };

function Prescriptions() {
  const s = useAdmin();
  const now = new Date();
  const [editing, setEditing] = useState<{ appointmentId: string; rx?: Prescription } | null>(null);
  const [meds, setMeds] = useState<Medicine[]>([]);
  const eligible = s.appointments.filter((a) => !a.cancelledAt && canCreatePrescription(a.appointmentDate, now) && !s.prescriptions.some((p) => p.appointmentId === a.id));
  const pName = (apptId: string) => {
    const a = s.appointments.find((x) => x.id === apptId);
    return s.patients.find((p) => p.id === a?.patientId)?.patientName ?? "Unknown";
  };

  function openEditor(appointmentId: string, rx?: Prescription) {
    setMeds(rx?.medicines.length ? rx.medicines : []);
    setEditing(rx ? { appointmentId, rx } : { appointmentId });
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const appt = s.appointments.find((a) => a.id === editing.appointmentId);
    if (!appt || !canCreatePrescription(appt.appointmentDate, new Date())) return;
    const d = new FormData(e.currentTarget);
    const str = (k: string) => String(d.get(k) ?? "").trim();
    const fu = str("followUpDate");
    s.savePrescription({
      ...(editing.rx ? { id: editing.rx.id } : {}),
      appointmentId: editing.appointmentId,
      diagnosis: str("diagnosis"),
      symptoms: str("symptoms"),
      clinicalNotes: str("clinicalNotes"),
      advice: str("advice"),
      medicines: meds.filter((m) => m.name.trim()),
      ...(fu ? { followUpDate: new Date(`${fu}T00:00:00+05:30`) } : {}),
    });
    setEditing(null);
  }

  const rx = editing?.rx;
  return (
    <>
      <PageHead title="Prescriptions" sub="Can be written once an appointment has started. Older records stay editable." />
      {eligible.length > 0 && (
        <section className={`${card} mb-6 p-5`}>
          <h2 className="text-lg font-semibold">Ready for a prescription</h2>
          <ul className="mt-3 divide-y divide-border">
            {eligible.map((a) => (
              <li key={a.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5">
                <span className="min-w-0 truncate">{pName(a.id)} <span className="text-muted-foreground">• {formatIST(a.appointmentDate)}</span></span>
                <button className={btn} onClick={() => openEditor(a.id)}><Plus className="h-4 w-4" /> Write</button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className={`${card} divide-y divide-border`}>
        {s.prescriptions.length === 0 && <p className="p-6 text-muted-foreground">No prescriptions yet.</p>}
        {s.prescriptions.map((p) => (
          <div key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-4">
            <div className="min-w-0">
              <p className="font-semibold">{pName(p.appointmentId)} <span className="font-normal text-muted-foreground">• {formatIST(p.prescriptionDate, { dateStyle: "medium" })}</span></p>
              <p className="text-sm">{p.diagnosis}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <Badge tone="muted">{p.medicines.length} medicine{p.medicines.length === 1 ? "" : "s"}</Badge>
                {p.followUpDate && <Badge>Follow-up {formatIST(p.followUpDate, { dateStyle: "medium" })}</Badge>}
                {+p.updatedAt !== +p.prescriptionDate && <Badge tone="muted">Edited {formatIST(p.updatedAt)}</Badge>}
              </div>
            </div>
            <button className={btnGhost} onClick={() => openEditor(p.appointmentId, p)}>Edit</button>
          </div>
        ))}
      </div>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader><DialogTitle>{rx ? "Edit prescription" : "New prescription"} — {editing ? pName(editing.appointmentId) : ""}</DialogTitle></DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Diagnosis"><input name="diagnosis" defaultValue={rx?.diagnosis} className={input} required /></Field>
              <Field label="Symptoms"><input name="symptoms" defaultValue={rx?.symptoms} className={input} /></Field>
            </div>
            <Field label="Clinical notes"><textarea name="clinicalNotes" defaultValue={rx?.clinicalNotes} rows={3} className={input} /></Field>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Medicines</span>
                <button type="button" className={btnGhost} onClick={() => setMeds((m) => [...m, { ...emptyMed }])}><Plus className="h-3.5 w-3.5" /> Add</button>
              </div>
              {meds.map((m, i) => (
                <div key={i} className="mb-2 grid grid-cols-2 gap-2 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                  {(["name", "dosage", "frequency", "duration"] as const).map((k) => (
                    <input key={k} aria-label={k} placeholder={k[0]!.toUpperCase() + k.slice(1)} value={m[k]} onChange={(e) => setMeds((all) => all.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} className={input} />
                  ))}
                  <button type="button" aria-label="Remove medicine" className={btnGhost} onClick={() => setMeds((all) => all.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
            <Field label="Advice"><textarea name="advice" defaultValue={rx?.advice} rows={2} className={input} /></Field>
            <Field label="Follow-up date"><input name="followUpDate" type="date" defaultValue={rx?.followUpDate ? formatIST(rx.followUpDate, { year: "numeric", month: "2-digit", day: "2-digit" }).split("/").reverse().join("-") : ""} className={input} /></Field>
            <button className={btn}>Save prescription</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
