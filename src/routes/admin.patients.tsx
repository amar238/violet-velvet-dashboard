import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { useAdmin, type Patient } from "@/components/admin/store";
import { PageHead, card, btn, btnGhost, input, Field, Badge } from "@/components/admin/ui";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/patients")({ component: Patients });

function Patients() {
  const s = useAdmin();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Patient | "new" | null>(null);
  const list = s.patients.filter((p) => `${p.patientName} ${p.phone}`.toLowerCase().includes(q.toLowerCase()));

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const str = (k: string) => String(d.get(k) ?? "").trim();
    const data = {
      patientName: str("patientName"),
      phone: str("phone"),
      allergies: str("allergies").split(",").map((x) => x.trim()).filter(Boolean),
      ...(str("ecName") ? { emergencyContactName: str("ecName") } : {}),
      ...(str("ecNumber") ? { emergencyContactNumber: str("ecNumber") } : {}),
    };
    if (editing && editing !== "new") s.updatePatient(editing.id, data);
    else s.addPatient(data);
    setEditing(null);
  }
  const cur = editing && editing !== "new" ? editing : null;

  return (
    <>
      <PageHead title="Patients" sub={`${s.patients.length} records`} action={<button className={btn} onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Add patient</button>} />
      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or phone" className={`${input} pl-9`} />
      </div>
      <div className={`${card} divide-y divide-border`}>
        {list.length === 0 && <p className="p-6 text-muted-foreground">No patients match.</p>}
        {list.map((p) => {
          const visits = s.appointments.filter((a) => a.patientId === p.id && !a.cancelledAt).length;
          return (
            <div key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold">{p.patientName}</p>
                <p className="text-sm text-muted-foreground">{p.phone}{p.emergencyContactName ? ` • Emergency: ${p.emergencyContactName} ${p.emergencyContactNumber ?? ""}` : ""}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge tone="muted">{visits} appointment{visits === 1 ? "" : "s"}</Badge>
                  {p.allergies.map((a) => <Badge key={a} tone="danger">Allergy: {a}</Badge>)}
                </div>
              </div>
              <button className={btnGhost} onClick={() => setEditing(p)}>Edit</button>
            </div>
          );
        })}
      </div>
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{cur ? "Edit patient" : "Add patient"}</DialogTitle></DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <Field label="Full name"><input name="patientName" defaultValue={cur?.patientName} className={input} required /></Field>
            <Field label="Phone / WhatsApp"><input name="phone" type="tel" defaultValue={cur?.phone} className={input} required pattern="^\+?[0-9 ]{8,16}$" title="Digits with optional + and spaces" /></Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Emergency contact"><input name="ecName" defaultValue={cur?.emergencyContactName} className={input} /></Field>
              <Field label="Emergency number"><input name="ecNumber" defaultValue={cur?.emergencyContactNumber} className={input} /></Field>
            </div>
            <Field label="Allergies (comma separated)"><input name="allergies" defaultValue={cur?.allergies.join(", ")} className={input} /></Field>
            <button className={btn}>Save</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
