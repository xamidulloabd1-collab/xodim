import { db } from '@/persistence/database/db';

const DEPARTMENTS = [
  { id: 'dept-1', name: 'Boshqaruv', code: 'MGMT', color: '#264653' },
  { id: 'dept-2', name: 'Savdo', code: 'SALES', color: '#E76F51' },
  { id: 'dept-3', name: 'Marketing', code: 'MKT', color: '#E9C46A' },
  { id: 'dept-4', name: 'Moliya', code: 'FIN', color: '#A8BFA3' },
  { id: 'dept-5', name: 'IT', code: 'IT', color: '#264653' },
  { id: 'dept-6', name: 'HR', code: 'HR', color: '#E76F51' },
];

const POSITIONS = [
  { id: 'pos-1', title: 'Direktor', dept: 'dept-1' },
  { id: 'pos-2', title: 'Savdo menejeri', dept: 'dept-2' },
  { id: 'pos-3', title: 'Marketing mutaxassisi', dept: 'dept-3' },
  { id: 'pos-4', title: 'Buxgalter', dept: 'dept-4' },
  { id: 'pos-5', title: 'Dasturchi', dept: 'dept-5' },
  { id: 'pos-6', title: 'HR menejeri', dept: 'dept-6' },
];

export interface SeedResult {
  organizationId: string;
  employees: number;
  departments: number;
  positions: number;
}

export async function seedDemoData(orgId?: string): Promise<SeedResult> {
  const organizationId = orgId || 'demo-org';

  await db.organizations.put({
    id: organizationId,
    name: 'XodimPro Demo Company',
    category: 'IT',
    currency: 'UZS',
    timezone: 'Asia/Tashkent',
    workweek: [1, 2, 3, 4, 5],
    defaultHours: 8,
    payrollFrequency: 'monthly',
    createdAt: new Date(),
  });

  const departments = DEPARTMENTS.map((d) => ({
    id: d.id,
    organizationId,
    name: d.name,
    code: d.code,
    color: d.color,
    status: 'active' as const,
  }));
  await db.departments.bulkPut(departments);

  const positions = POSITIONS.map((p) => ({
    id: p.id,
    organizationId,
    title: p.title,
    departmentId: p.dept,
    status: 'active' as const,
  }));
  await db.positions.bulkPut(positions);

  const employees = [
    { id: 'emp-1', firstName: 'Aziz', lastName: 'Karimov', positionId: 'pos-1', departmentId: 'dept-1' },
    { id: 'emp-2', firstName: 'Dilnoza', lastName: 'Rahimova', positionId: 'pos-2', departmentId: 'dept-2' },
    { id: 'emp-3', firstName: 'Jasur', lastName: 'Toshmatov', positionId: 'pos-3', departmentId: 'dept-3' },
    { id: 'emp-4', firstName: 'Malika', lastName: 'Yusupova', positionId: 'pos-4', departmentId: 'dept-4' },
    { id: 'emp-5', firstName: 'Bobur', lastName: 'Alimov', positionId: 'pos-5', departmentId: 'dept-5' },
  ].map((e) => ({
    ...e,
    organizationId,
    employeeId: e.id.toUpperCase(),
    employmentType: 'full-time' as const,
    hireDate: new Date('2025-01-15'),
    status: 'active' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
  await db.employees.bulkPut(employees);

  const compensations = employees.map((e, i) => ({
    id: `comp-${i + 1}`,
    employeeId: e.id,
    salaryType: 'monthly' as const,
    baseAmount: (3000000 + i * 500000).toString(),
    currency: 'UZS',
    effectiveDate: new Date('2025-01-15'),
    standardHours: 160,
  }));
  await db.compensations.clear();
  await db.compensations.bulkPut(compensations);

  return {
    organizationId,
    employees: employees.length,
    departments: departments.length,
    positions: positions.length,
  };
}

export async function clearDemoData(): Promise<void> {
  await db.attendanceRecords.clear();
  await db.leaveRequests.clear();
  await db.compensations.clear();
  await db.compensationHistory.clear();
  await db.employees.clear();
  await db.positions.clear();
  await db.departments.clear();
  await db.organizations.clear();
}
