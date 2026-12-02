import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { useAdmin, type Service } from "@/components/admin/store";
import { PageHead, card, btn, btnGhost, input, Field, Badge } from "@/components/admin/ui";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { inr } from "@/lib/clinic";

export const Route = createFileRoute("/admin/services")({ component: Services });

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Services() {
  const s = useAdmin();
  const [editing, setEditing] = useState<Service | "new" | null>(null);
  const cur = editing && editing !== "new" ? editing : null;

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    s.saveService({
      ...(cur ? { id: cur.id } : {}),
      name,
      slug: String(d.get("slug") || slugify(name)),
      duration: Number(d.get("duration")),
      price: Number(d.get("price")),
      currency: "INR",
      consultationMode: d.get("mode") as Service["consultationMode"],
      isActive: d.get("active") === "on",
      displayOrder: Number(d.get("order") || 0),
    });
    setEditing(null);
  }

  return (
    <>
      <PageHead title="Services" sub="Durations and fees shown to patients." action={<button className={btn} onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Add service</button>} />
      <div className="grid gap-4 md:grid-cols-2">
        {[...s.services].sort((a, b) => a.displayOrder - b.displayOrder).map((x) => (
          <div key={x.id} className={`${card} p-5`}>
            <div className="flex flex-wrap gap-1.5">
              <Badge>{x.duration} min • {inr(x.price)}</Badge>
              <Badge tone="muted">{x.consultationMode === "both" ? "In-person & online" : x.consultationMode === "online" ? "Online" : "In-person"}</Badge>
              {!x.isActive && <Badge tone="danger">Hidden</Badge>}
            </div>
            <h2 className="mt-3 text-xl font-semibold">{x.name}</h2>
            <p className="text-sm text-muted-foreground">/services/{x.slug}</p>
            <button className={`${btnGhost} mt-3`} onClick={() => setEditing(x)}>Edit</button>
          </div>
        ))}
      </div>
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{cur ? "Edit service" : "Add service"}</DialogTitle></DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <Field label="Name"><input name="name" defaultValue={cur?.name} className={input} required /></Field>
            <Field label="Web address (slug)"><input name="slug" defaultValue={cur?.slug} className={input} placeholder="auto from name" /></Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Minutes"><input name="duration" type="number" min={10} defaultValue={cur?.duration ?? 50} className={input} required /></Field>
              <Field label="Fee (₹)"><input name="price" type="number" min={0} defaultValue={cur?.price ?? 1500} className={input} required /></Field>
              <Field label="Order"><input name="order" type="number" defaultValue={cur?.displayOrder ?? s.services.length + 1} className={input} /></Field>
            </div>
            <Field label="Mode"><select name="mode" defaultValue={cur?.consultationMode ?? "both"} className={input}><option value="both">In-person & online</option><option value="in_person">In-person</option><option value="online">Online</option></select></Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={cur?.isActive ?? true} className="accent-primary" /> Show on website</label>
            <button className={btn}>Save</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
