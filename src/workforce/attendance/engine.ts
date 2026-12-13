export interface AttendanceInterval {
  checkIn: Date;
  checkOut: Date;
  breakMinutes: number;
}

export interface AttendanceResult {
  workedMinutes: number;
  lateMinutes: number;
  earlyDepartureMinutes: number;
  isIncomplete: boolean;
}

export function calculateAttendance(
  intervals: AttendanceInterval[],
  scheduledStart?: Date,
  scheduledEnd?: Date
): AttendanceResult {
  if (intervals.length === 0) {
    return { workedMinutes: 0, lateMinutes: 0, earlyDepartureMinutes: 0, isIncomplete: true };
  }

  let totalMinutes = 0;
  let isIncomplete = false;

  for (const interval of intervals) {
    if (!interval.checkOut) {
      isIncomplete = true;
      continue;
    }
    const diffMs = interval.checkOut.getTime() - interval.checkIn.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    totalMinutes += diffMinutes - (interval.breakMinutes || 0);
  }

  let lateMinutes = 0;
  let earlyDepartureMinutes = 0;

  if (scheduledStart && intervals[0]?.checkIn) {
    const lateMs = intervals[0].checkIn.getTime() - scheduledStart.getTime();
    if (lateMs > 0) lateMinutes = Math.floor(lateMs / 60000);
  }

  if (scheduledEnd && intervals[intervals.length - 1]?.checkOut) {
    const earlyMs = scheduledEnd.getTime() - intervals[intervals.length - 1].checkOut!.getTime();
    if (earlyMs > 0) earlyDepartureMinutes = Math.floor(earlyMs / 60000);
  }

  return { workedMinutes: Math.max(0, totalMinutes), lateMinutes, earlyDepartureMinutes, isIncomplete };
}
