import Dexie, { type Table } from 'dexie';

export interface Organization {
  id: string;
  name: string;
  category: string;
  currency: string;
  timezone: string;
  workweek: number[];
  defaultWorkingHours: number;
  payrollFrequency: string;
  createdAt: Date;
}

export interface Employee {
  id: string;
  organizationId: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  positionId: string;
  departmentId: string;
  managerId?: string;
  employmentType: string;
  hireDate: Date;
  contractEndDate?: Date;
  workLocation?: string;
  phone?: string;
  email?: string;
  status: string;
  notes?: string;
  avatar?: string;
}

export interface Department {
  id: string;
  organizationId: string;
  name: string;
  description?: string;
  code?: string;
  managerId?: string;
  parentId?: string;
  color: string;
  status: string;
}

export interface Position {
  id: string;
  organizationId: string;
  title: string;
  departmentId?: string;
  description?: string;
  employmentType?: string;
  salaryRangeMin?: number;
  salaryRangeMax?: number;
  status: string;
}

export interface AttendanceRecord {
  id: string;
  organizationId: string;
  employeeId: string;
  date: Date;
  checkIn?: Date;
  checkOut?: Date;
  breakMinutes: number;
  status: string;
  notes?: string;
  corrected: boolean;
}

export interface LeaveRequest {
  id: string;
  organizationId: string;
  employeeId: string;
  leaveTypeId: string;
  startDate: Date;
  endDate: Date;
  isPartialDay: boolean;
  partialHours?: number;
  notes?: string;
  status: string;
  createdAt: Date;
}

export interface PayrollPeriod {
  id: string;
  organizationId: string;
  startDate: Date;
  endDate: Date;
  status: string;
  createdAt: Date;
}

export interface Compensation {
  id: string;
  organizationId: string;
  employeeId: string;
  salaryType: string;
  baseAmount: number;
  currency: string;
  effectiveDate: Date;
  standardHours: number;
}

export interface ShiftTemplate {
  id: string;
  organizationId: string;
  name: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  color: string;
  weekdays: number[];
  createdAt: Date;
}

class XodimProDatabase extends Dexie {
  organizations!: Table<Organization>;
  employees!: Table<Employee>;
  departments!: Table<Department>;
  positions!: Table<Position>;
  attendanceRecords!: Table<AttendanceRecord>;
  leaveRequests!: Table<LeaveRequest>;
  payrollPeriods!: Table<PayrollPeriod>;
  compensations!: Table<Compensation>;
  shiftTemplates!: Table<ShiftTemplate>;

  constructor() {
    super('XodimProDB');
    this.version(2).stores({
      organizations: 'id, name, createdAt',
      employees: 'id, organizationId, employeeId, departmentId, positionId, status, hireDate',
      departments: 'id, organizationId, parentId, status',
      positions: 'id, organizationId, departmentId, status',
      attendanceRecords: 'id, organizationId, employeeId, date, status',
      leaveRequests: 'id, organizationId, employeeId, startDate, status',
      payrollPeriods: 'id, organizationId, startDate, endDate, status',
      compensations: 'id, organizationId, employeeId, effectiveDate',
      shiftTemplates: 'id, organizationId, name',
    });
  }
}

export const db = new XodimProDatabase();
