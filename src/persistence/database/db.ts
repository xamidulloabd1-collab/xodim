import Dexie, { type Table } from 'dexie';

export interface Organization {
  id?: string;
  name: string;
  category: string;
  currency: string;
  timezone: string;
  workweek: number[];
  defaultHours: number;
  payrollFrequency: 'monthly' | 'biweekly' | 'weekly';
  createdAt: Date;
}

export interface Employee {
  id?: string;
  organizationId: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  positionId?: string;
  departmentId?: string;
  managerId?: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'temporary' | 'internship';
  hireDate: Date;
  contractEndDate?: Date;
  workLocation?: string;
  phone?: string;
  email?: string;
  status: 'active' | 'onboarding' | 'on-leave' | 'inactive' | 'ended';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Department {
  id?: string;
  organizationId: string;
  name: string;
  code?: string;
  description?: string;
  managerId?: string;
  parentId?: string;
  color?: string;
  status: 'active' | 'inactive';
}

export interface Position {
  id?: string;
  organizationId: string;
  title: string;
  departmentId?: string;
  description?: string;
  employmentType?: string;
  salaryRangeMin?: string;
  salaryRangeMax?: string;
  status: 'active' | 'inactive';
}

export interface AttendanceRecord {
  id?: string;
  organizationId: string;
  employeeId: string;
  date: Date;
  checkIn?: Date;
  checkOut?: Date;
  breakMinutes: number;
  status: 'present' | 'late' | 'absent' | 'leave' | 'sick' | 'holiday' | 'dayoff' | 'remote' | 'incomplete';
  notes?: string;
  correctionHistory?: string;
  createdAt: Date;
}

export interface LeaveRequest {
  id?: string;
  organizationId: string;
  employeeId: string;
  leaveTypeId: string;
  startDate: Date;
  endDate: Date;
  isPartialDay: boolean;
  partialHours?: number;
  notes?: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'cancelled';
  createdAt: Date;
  reviewedAt?: Date;
}

export interface PayrollPeriod {
  id?: string;
  organizationId: string;
  name: string;
  startDate: Date;
  endDate: Date;
  status: 'draft' | 'calculated' | 'under-review' | 'finalized' | 'paid' | 'reversed';
  createdAt: Date;
  finalizedAt?: Date;
}

export interface CompensationHistory {
  id?: string;
  employeeId: string;
  salaryType: 'monthly' | 'hourly' | 'daily' | 'fixed-contract';
  baseAmount: string;
  currency: string;
  effectiveDate: Date;
  standardHours?: number;
  overtimeMultiplier?: string;
  allowances?: string;
}

class XodimProDB extends Dexie {
  organizations!: Table<Organization>;
  employees!: Table<Employee>;
  departments!: Table<Department>;
  positions!: Table<Position>;
  attendanceRecords!: Table<AttendanceRecord>;
  leaveRequests!: Table<LeaveRequest>;
  payrollPeriods!: Table<PayrollPeriod>;
  compensationHistory!: Table<CompensationHistory>;
  compensations!: Table<CompensationHistory>;

  constructor() {
    super('XodimProDB');
    this.version(1).stores({
      organizations: 'id, name',
      employees: 'id, organizationId, employeeId, departmentId, managerId, status',
      departments: 'id, organizationId, parentId, status',
      positions: 'id, organizationId, departmentId, status',
      attendanceRecords: 'id, organizationId, employeeId, date, status',
      leaveRequests: 'id, organizationId, employeeId, status, startDate',
      payrollPeriods: 'id, organizationId, status, startDate',
      compensationHistory: 'id, employeeId, effectiveDate',
    });
    this.version(2).stores({
      compensations: 'id, employeeId, effectiveDate',
    });
  }
}

export const db = new XodimProDB();
