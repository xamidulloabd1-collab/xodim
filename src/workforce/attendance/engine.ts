export interface TimeInterval {
  checkIn: string;
  checkOut: string;
  breakMinutes: number;
}

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function minutesBetween(checkIn: string, checkOut: string): number {
  let total = toMinutes(checkOut) - toMinutes(checkIn);
  if (total < 0) total += 24 * 60;
  return total;
}

export function calculateWorkedMinutes(interval: TimeInterval): number {
  const scheduled = minutesBetween(interval.checkIn, interval.checkOut);
  return Math.max(0, scheduled - interval.breakMinutes);
}

export function calculateLateMinutes(scheduledStart: string, actualArrival: string): number {
  return Math.max(0, toMinutes(actualArrival) - toMinutes(scheduledStart));
}

export function isOverlapping(a: TimeInterval, b: TimeInterval): boolean {
  const aStart = toMinutes(a.checkIn);
  const aEnd = aStart + minutesBetween(a.checkIn, a.checkOut);
  const bStart = toMinutes(b.checkIn);
  const bEnd = bStart + minutesBetween(b.checkIn, b.checkOut);
  return aStart < bEnd && bStart < aEnd;
}

export function isIncomplete(interval: Partial<TimeInterval>): boolean {
  return !interval.checkIn || !interval.checkOut;
}
