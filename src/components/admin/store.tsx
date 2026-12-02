import { createContext, useContext, useState, type ReactNode } from "react";
import { reminderSchedule, type ReminderType } from "@/lib/admin-rules";

export type Mode = "in_person" | "online";
export type Patient = { id: string; patientName: string; phone: string; emergencyContactName?: string; emergencyContactNumber?: string; allergies: string[]; createdAt: Date };
export type Service = { id: string; name: string; slug: string; shortDescription?: string; duration: number; price: number; currency: string; consultationMode: Mode | "both"; isActive: boolean; displayOrder: number };
export type Appointment = { id: string; patientId: string; serviceId: string; appointmentDate: Date; duration: number; consultationMode: Mode; whatsappConsent: boolean; notes?: string; cancelledAt?: Date };
export type Medicine = { name: string; dosage: string; frequency: string; duration: string; instructions?: string; route?: string };
export type Prescription = { id: string; appointmentId: string; diagnosis: string; symptoms: string; clinicalNotes: string; medicines: Medicine[]; advice: string; followUpDate?: Date; prescriptionDate: Date; updatedAt: Date };
export type ReminderJob = { id: string; appointmentId: string; patientId: string; reminderType: ReminderType; scheduledAt: Date; status: "pending" | "processing" | "sent" | "failed" };

const uid = () => Math.random().toString(36).slice(2, 10);
const at = (days: number, h: number, m = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(h, m, 0, 0);
  return d;
};

function seed() {
  const services: Service[] = [
    { id: "s1", name: "Psychiatric Evaluations & Diagnosis", slug: "psychiatric-evaluation", duration: 60, price: 1800, currency: "INR", consultationMode: "both", isActive: true, displayOrder: 1 },
    { id: "s2", name: "Therapy & Individual Counseling", slug: "therapy-counseling", duration: 50, price: 1500, currency: "INR", consultationMode: "both", isActive: true, displayOrder: 2 },
    { id: "s3", name: "Medication Management & Follow-Ups", slug: "medication-follow-up", duration: 30, price: 1200, currency: "INR", consultationMode: "both", isActive: true, displayOrder: 3 },
    { id: "s4", name: "Holistic Health & Telepsychiatry", slug: "telepsychiatry", duration: 50, price: 1500, currency: "INR", consultationMode: "online", isActive: true, displayOrder: 4 },
  ];
  const patients: Patient[] = [
    { id: "p1", patientName: "Priya Sharma", phone: "+91 98201 44210", allergies: [], createdAt: at(-30, 10) },
    { id: "p2", patientName: "Ananya Kulkarni", phone: "+91 99230 18842", emergencyContactName: "Vikram Kulkarni", emergencyContactNumber: "+91 99230 18000", allergies: ["Penicillin"], createdAt: at(-60, 11) },
    { id: "p3", patientName: "Rohan Mehta", phone: "+91 98670 55123", allergies: [], createdAt: at(-14, 16) },
  ];
  const appointments: Appointment[] = [
    { id: "a1", patientId: "p2", serviceId: "s2", appointmentDate: at(-2, 11), duration: 50, consultationMode: "in_person", whatsappConsent: true },
    { id: "a2", patientId: "p1", serviceId: "s2", appointmentDate: at(0, 16, 30), duration: 50, consultationMode: "in_person", whatsappConsent: true, notes: "First visit" },
    { id: "a3", patientId: "p3", serviceId: "s4", appointmentDate: at(1, 12), duration: 50, consultationMode: "online", whatsappConsent: false },
    { id: "a4", patientId: "p2", serviceId: "s3", appointmentDate: at(3, 17), duration: 30, consultationMode: "in_person", whatsappConsent: true },
  ];
  const now = new Date();
  const reminders: ReminderJob[] = appointments.flatMap((a) =>
    reminderSchedule(a.appointmentDate, a.whatsappConsent, now).map((r) => ({ id: uid(), appointmentId: a.id, patientId: a.patientId, ...r, status: "pending" as const })),
  );
  const prescriptions: Prescription[] = [
    { id: "rx1", appointmentId: "a1", diagnosis: "Generalised anxiety", symptoms: "Restlessness, poor sleep", clinicalNotes: "Responding well to CBT homework.", medicines: [], advice: "Daily 10-minute breathing practice; sleep routine.", followUpDate: at(3, 17), prescriptionDate: at(-2, 12), updatedAt: at(-2, 12) },
  ];
  return { services, patients, appointments, reminders, prescriptions };
}

type Store = ReturnType<typeof seed> & {
  addPatient: (p: Omit<Patient, "id" | "createdAt">) => void;
  updatePatient: (id: string, p: Omit<Patient, "id" | "createdAt">) => void;
  addAppointment: (a: Omit<Appointment, "id">) => void;
  rescheduleAppointment: (id: string, date: Date) => void;
  cancelAppointment: (id: string) => void;
  savePrescription: (p: Omit<Prescription, "id" | "updatedAt" | "prescriptionDate"> & { id?: string }) => void;
  saveService: (s: Omit<Service, "id"> & { id?: string }) => void;
};

const Ctx = createContext<Store | null>(null);

export function AdminStoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(seed);
  const schedule = (a: Appointment): ReminderJob[] =>
    reminderSchedule(a.appointmentDate, a.whatsappConsent, new Date()).map((r) => ({ id: uid(), appointmentId: a.id, patientId: a.patientId, ...r, status: "pending" }));

  const store: Store = {
    ...data,
    addPatient: (p) => setData((d) => ({ ...d, patients: [{ ...p, id: uid(), createdAt: new Date() }, ...d.patients] })),
    updatePatient: (id, p) => setData((d) => ({ ...d, patients: d.patients.map((x) => (x.id === id ? { ...x, ...p } : x)) })),
    addAppointment: (a) =>
      setData((d) => {
        const appt = { ...a, id: uid() };
        return { ...d, appointments: [...d.appointments, appt], reminders: [...d.reminders, ...schedule(appt)] };
      }),
    rescheduleAppointment: (id, date) =>
      setData((d) => {
        const appt = d.appointments.find((a) => a.id === id);
        if (!appt) return d;
        const next = { ...appt, appointmentDate: date };
        return {
          ...d,
          appointments: d.appointments.map((a) => (a.id === id ? next : a)),
          reminders: [...d.reminders.filter((r) => !(r.appointmentId === id && r.status === "pending")), ...schedule(next)],
        };
      }),
    cancelAppointment: (id) =>
      setData((d) => ({
        ...d,
        appointments: d.appointments.map((a) => (a.id === id ? { ...a, cancelledAt: new Date() } : a)),
        reminders: d.reminders.filter((r) => !(r.appointmentId === id && r.status === "pending")),
      })),
    savePrescription: (p) =>
      setData((d) => {
        const now = new Date();
        if (p.id) return { ...d, prescriptions: d.prescriptions.map((x) => (x.id === p.id ? { ...x, ...p, id: x.id, updatedAt: now } : x)) };
        return { ...d, prescriptions: [{ ...p, id: uid(), prescriptionDate: now, updatedAt: now }, ...d.prescriptions] };
      }),
    saveService: (s) =>
      setData((d) =>
        s.id ? { ...d, services: d.services.map((x) => (x.id === s.id ? { ...x, ...s, id: x.id } : x)) } : { ...d, services: [...d.services, { ...s, id: uid() }] },
      ),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useAdmin must be used inside AdminStoreProvider");
  return s;
}
