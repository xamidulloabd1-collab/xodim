import { db } from '@/persistence/database/db';

export async function seedDemoData() {
  const orgId = 'demo-org-001';

  // 1. Tashkilot
  await db.organizations.put({
    id: orgId,
    name: 'XodimPro Demo Company',
    category: 'Texnologiya',
    currency: 'UZS',
    timezone: 'Asia/Tashkent',
    workweek: [1, 2, 3, 4, 5],
    defaultWorkingHours: 8,
    payrollFrequency: 'monthly',
    createdAt: new Date(),
  });

  // 2. Bo'limlar
  const departments = [
    { id: 'dept-1', name: 'Sotuv', color: '#E76F51' },
    { id: 'dept-2', name: 'Marketing', color: '#E9C46A' },
    { id: 'dept-3', name: 'Buxgalteriya', color: '#264653' },
    { id: 'dept-4', name: 'Ombor', color: '#A8BFA3' },
    { id: 'dept-5', name: 'IT', color: '#6D597A' },
    { id: 'dept-6', name: 'HR', color: '#B56576' },
  ];

  for (const dept of departments) {
    await db.departments.put({
      id: dept.id,
      organizationId: orgId,
      name: dept.name,
      color: dept.color,
      status: 'active',
    });
  }

  // 3. Lavozimlar
  const positions = [
    { id: 'pos-1', title: 'Sotuv menejeri', dept: 'dept-1' },
    { id: 'pos-2', title: 'Marketolog', dept: 'dept-2' },
    { id: 'pos-3', title: 'Buxgalter', dept: 'dept-3' },
    { id: 'pos-4', title: 'Omborchi', dept: 'dept-4' },
    { id: 'pos-5', title: 'Dasturchi', dept: 'dept-5' },
    { id: 'pos-6', title: 'HR menejer', dept: 'dept-6' },
  ];

  for (const pos of positions) {
    await db.positions.put({
      id: pos.id,
      organizationId: orgId,
      title: pos.title,
      departmentId: pos.dept,
      status: 'active',
    });
  }

  // 4. Xodimlar
  const firstNames = ['Aziz', 'Dilnoza', 'Sardor', 'Madina', 'Jasur', 'Nilufar', 'Bobur', 'Zilola', 'Otabek', 'Kamola'];
  const lastNames = ['Karimov', 'Yusupova', 'Aliyev', 'Rahimova', 'Toshmatov', 'Saidova', 'Nazarov', 'Ergasheva', 'Xolmatov', 'Abdullayeva'];

  const employees = [];
  for (let i = 0; i < 48; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
    const dept = departments[i % departments.length];
    const pos = positions[i % positions.length];

    employees.push({
      id: `emp-${i + 1}`,
      organizationId: orgId,
      employeeId: `EMP-${String(i + 1).padStart(3, '0')}`,
      firstName,
      lastName,
      positionId: pos.id,
      departmentId: dept.id,
      employmentType: 'fullTime',
      hireDate: new Date(2023, i % 12, (i % 28) + 1),
      status: i % 10 === 0 ? 'onLeave' : 'active',
    });
  }

  await db.employees.bulkPut(employees);

  return {
    organizations: 1,
    departments: departments.length,
    positions: positions.length,
    employees: employees.length,
  };
}

export async function clearDemoData() {
  await db.employees.clear();
  await db.departments.clear();
  await db.positions.clear();
  await db.attendanceRecords.clear();
  await db.leaveRequests.clear();
  await db.payrollPeriods.clear();
  await db.compensations.clear();
  await db.organizations.clear();
}
