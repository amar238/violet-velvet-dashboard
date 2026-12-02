import { describe, expect, it } from "vitest";
import { canCreatePrescription, reminderSchedule } from "@/lib/admin-rules";

const ist = (s: string) => new Date(`${s}+05:30`);

describe("reminderSchedule", () => {
  it("creates no reminders without WhatsApp consent", () => {
    expect(reminderSchedule(ist("2026-12-10T16:30:00"), false, ist("2026-12-01T10:00:00"))).toEqual([]);
  });

  it("schedules 8 PM the day before, 8 AM same day and 30 minutes before", () => {
    const r = reminderSchedule(ist("2026-12-10T16:30:00"), true, ist("2026-12-01T10:00:00"));
    expect(r.map((x) => [x.reminderType, x.scheduledAt.toISOString()])).toEqual([
      ["1_day_before", ist("2026-12-09T20:00:00").toISOString()],
      ["appointment_morning", ist("2026-12-10T08:00:00").toISOString()],
      ["30_minutes_before", ist("2026-12-10T16:00:00").toISOString()],
    ]);
  });

  it("skips reminders already in the past", () => {
    const r = reminderSchedule(ist("2026-12-10T16:30:00"), true, ist("2026-12-10T09:00:00"));
    expect(r.map((x) => x.reminderType)).toEqual(["30_minutes_before"]);
  });

  it("skips the morning reminder for an appointment earlier than 8 AM", () => {
    const r = reminderSchedule(ist("2026-12-10T07:30:00"), true, ist("2026-12-01T10:00:00"));
    expect(r.map((x) => x.reminderType)).toEqual(["1_day_before", "30_minutes_before"]);
  });
});

describe("canCreatePrescription", () => {
  it("rejects before the appointment start and allows at or after it", () => {
    const start = ist("2026-12-10T16:30:00");
    expect(canCreatePrescription(start, ist("2026-12-10T16:29:00"))).toBe(false);
    expect(canCreatePrescription(start, start)).toBe(true);
  });
});
