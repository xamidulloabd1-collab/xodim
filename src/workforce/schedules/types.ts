export interface Shift {
  id: string;
  organizationId: string;
  name: string;
  startTime: string; // "09:00"
  endTime: string;   // "18:00"
  breakMinutes: number;
  color: string;
  weekdays: number[]; // 1=Dushanba ... 7=Yakshanba
}

export interface ShiftAssignment {
  id: string;
  organizationId: string;
  employeeId: string;
  shiftId: string;
  date: string; // "2024-06-26"
}
