// Business rules from the MindStory handoff (Section 06). All clinic times are Asia/Kolkata (UTC+5:30, no DST).
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;

export type ReminderType = "1_day_before" | "appointment_morning" | "30_minutes_before";

/** Instant for a wall-clock time in IST on the IST calendar date of `ref`, shifted by `dayShift` days. */
function istWallClock(ref: Date, dayShift: number, hour: number, minute = 0): Date {
  const ist = new Date(ref.getTime() + IST_OFFSET_MS);
  const utcMidnight = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + dayShift, hour, minute);
  return new Date(utcMidnight - IST_OFFSET_MS);
}

export function reminderSchedule(
  appointmentDate: Date,
  whatsappConsent: boolean,
  now: Date,
): { reminderType: ReminderType; scheduledAt: Date }[] {
  if (!whatsappConsent) return [];
  const candidates: { reminderType: ReminderType; scheduledAt: Date }[] = [
    { reminderType: "1_day_before", scheduledAt: istWallClock(appointmentDate, -1, 20) },
    { reminderType: "appointment_morning", scheduledAt: istWallClock(appointmentDate, 0, 8) },
    { reminderType: "30_minutes_before", scheduledAt: new Date(appointmentDate.getTime() - 30 * 60 * 1000) },
  ];
  return candidates.filter((c) => c.scheduledAt > now && c.scheduledAt < appointmentDate);
}

/** Prescriptions may be written once the appointment start time has been reached. */
export function canCreatePrescription(appointmentDate: Date, now: Date): boolean {
  return now.getTime() >= appointmentDate.getTime();
}

export function formatIST(d: Date, opts: Intl.DateTimeFormatOptions = { dateStyle: "medium", timeStyle: "short" }) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...opts }).format(d);
}

/** Parse a datetime-local value as IST wall-clock time. */
export function parseISTLocal(value: string): Date {
  return new Date(`${value}:00+05:30`);
}
