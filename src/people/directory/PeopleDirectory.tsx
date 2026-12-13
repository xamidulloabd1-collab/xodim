'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Employee } from '@/persistence/database/db';
import { Card } from '@/shared/ui/Card';
import { Button } from '@/shared/ui/Button';

export function PeopleDirectory({ activeOrgId }: { activeOrgId: string | null }) {
  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const departments = useLiveQuery(() => db.departments.toArray(), []);
  const positions = useLiveQuery(() => db.positions.toArray(), []);
  const [newEmployee, setNewEmployee] = useState({
    firstName: '', lastName: '', employeeId: '', positionId: '', departmentId: '',
  });

  const addEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmployee.firstName || !newEmployee.lastName) return;
    const emp: Employee = {
      id: crypto.randomUUID(),
      organizationId: activeOrgId || 'default',
      employeeId: newEmployee.employeeId || `EMP-${Date.now()}`,
      firstName: newEmployee.firstName,
      lastName: newEmployee.lastName,
      positionId: newEmployee.positionId || undefined,
      departmentId: newEmployee.departmentId || undefined,
      employmentType: 'full-time',
      hireDate: new Date(),
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await db.employees.add(emp);
    setNewEmployee({ firstName: '', lastName: '', employeeId: '', positionId: '', departmentId: '' });
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Xodimlar</h1>
      <Card className="p-4">
        <form onSubmit={addEmployee} className="grid gap-2 md:grid-cols-3">
          <input className="border p-2 rounded" placeholder="Ism"
            value={newEmployee.firstName} onChange={(e) => setNewEmployee({ ...newEmployee, firstName: e.target.value })} required />
          <input className="border p-2 rounded" placeholder="Familiya"
            value={newEmployee.lastName} onChange={(e) => setNewEmployee({ ...newEmployee, lastName: e.target.value })} required />
          <input className="border p-2 rounded" placeholder="ID (ixtiyoriy)"
            value={newEmployee.employeeId} onChange={(e) => setNewEmployee({ ...newEmployee, employeeId: e.target.value })} />
          <select className="border p-2 rounded" value={newEmployee.departmentId}
            onChange={(e) => setNewEmployee({ ...newEmployee, departmentId: e.target.value })}>
            <option value="">Bo'lim</option>
            {departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <select className="border p-2 rounded" value={newEmployee.positionId}
            onChange={(e) => setNewEmployee({ ...newEmployee, positionId: e.target.value })}>
            <option value="">Lavozim</option>
            {positions?.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
          <Button type="submit">Qo'shish</Button>
        </form>
      </Card>
      <div className="grid gap-3 md:grid-cols-3">
        {employees?.map((emp) => (
          <Card key={emp.id} className="p-4">
            <div className="font-medium">{emp.firstName} {emp.lastName}</div>
            <div className="text-sm text-gray-500">{emp.status}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
