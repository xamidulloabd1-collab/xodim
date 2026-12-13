import { describe, it, expect } from 'vitest';
import { calculateAttendance } from '@/workforce/attendance/engine';

describe('Attendance Engine', () => {
  it('09:00 to 18:00 with 60-minute break equals 480 worked minutes', () => {
    const result = calculateAttendance([
      {
        checkIn: new Date('2024-01-01T09:00:00'),
        checkOut: new Date('2024-01-01T18:00:00'),
        breakMinutes: 60,
      },
    ]);
    expect(result.workedMinutes).toBe(480);
  });

  it('22:00 to 06:00 next day with 30-minute break equals 450 worked minutes', () => {
    const result = calculateAttendance([
      {
        checkIn: new Date('2024-01-01T22:00:00'),
        checkOut: new Date('2024-01-02T06:00:00'),
        breakMinutes: 30,
      },
    ]);
    expect(result.workedMinutes).toBe(450);
  });

  it('Missing check-out produces incomplete record', () => {
    const result = calculateAttendance([
      {
        checkIn: new Date('2024-01-01T09:00:00'),
        checkOut: undefined as unknown as Date,
        breakMinutes: 0,
      },
    ]);
    expect(result.isIncomplete).toBe(true);
  });
});
