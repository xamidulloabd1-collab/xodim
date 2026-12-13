import { describe, it, expect } from 'vitest';
import { calculateWorkedMinutes, calculateLateMinutes, isOverlapping, isIncomplete } from '@/workforce/attendance/engine';

describe('Attendance', () => {
  it('09:00-18:00 with 60 min break = 480', () => {
    expect(calculateWorkedMinutes({ checkIn: '09:00', checkOut: '18:00', breakMinutes: 60 })).toBe(480);
  });
  it('Overnight 22:00-06:00 with 30 min break = 450', () => {
    expect(calculateWorkedMinutes({ checkIn: '22:00', checkOut: '06:00', breakMinutes: 30 })).toBe(450);
  });
  it('Late 15 minutes', () => {
    expect(calculateLateMinutes('09:00', '09:15')).toBe(15);
  });
  it('Overlapping intervals detected', () => {
    expect(isOverlapping(
      { checkIn: '09:00', checkOut: '13:00', breakMinutes: 0 },
      { checkIn: '12:00', checkOut: '17:00', breakMinutes: 0 }
    )).toBe(true);
  });
  it('Missing check-out is incomplete', () => {
    expect(isIncomplete({ checkIn: '09:00' })).toBe(true);
  });
});
