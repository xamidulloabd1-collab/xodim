'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type LeaveRequest } from '@/persistence/database/db';
import { Card } from '@/shared/ui/Card';
import { Button } from '@/shared/ui/Button';

const LEAVE_TYPES = [
  { id: 'lt-1', name: 'Yillik ta\'til' },
  { id: 'lt-2', name: 'Kasallik' },
  { id: 'lt-3', name: 'Haq to\'lanmaydigan' },
  { id: 'lt-4', name: 'Shaxsiy' },
];

export function LeaveWorkspace({ activeOrgId }: { activeOrgId: string | null }) {
  const requests = useLiveQuery(() => db.leaveRequests.toArray(), []);
  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const [form, setForm] = useState({
    employeeId: '', leaveTypeId: '', startDate: '', endDate: '', notes: '',
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.employeeId || !form.startDate || !form.endDate) return;
    const req: LeaveRequest = {
      id: crypto.randomUUID(),
      organizationId: activeOrgId || 'default',
      employeeId: form.employeeId,
      leaveTypeId: form.leaveTypeId || 'lt-1',
      startDate: new Date(form.startDate),
      endDate: new Date(form.endDate),
      isPartialDay: false,
      notes: form.notes,
      status: 'pending',
      createdAt: new Date(),
    };
    await db.leaveRequests.add(req);
    setForm({ employeeId: '', leaveTypeId: '', startDate: '', endDate: '', notes: '' });
  };

  const updateStatus = async (id: string, status: LeaveRequest['status']) => {
    await db.leaveRequests.update(id, { status, reviewedAt: new Date() });
  };

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold">Ta'til so'rovlari</h1>
      <Card className="p-4">
        <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
          <select className="border p-2 rounded" value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required>
            <option value="">Xodim tanlang</option>
            {employees?.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName}</option>
            ))}
          </select>
          <select className="border p-2 rounded" value={form.leaveTypeId}
            onChange={(e) => setForm({ ...form, leaveTypeId: e.target.value })}>
            <option value="">Ta'til turi</option>
            {LEAVE_TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          <input type="date" className="border p-2 rounded" value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
          <input type="date" className="border p-2 rounded" value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
          <input className="border p-2 rounded md:col-span-2" placeholder="Izoh"
            value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button type="submit" className="md:col-span-2">So'rov yuborish</Button>
        </form>
      </Card>
      <Card className="p-4">
        <h2 className="font-semibold mb-2">So'rovlar</h2>
        <ul className="space-y-2">
          {requests?.map((req) => {
            const emp = employees?.find((e) => e.id === req.employeeId);
            const type = LEAVE_TYPES.find((t) => t.id === req.leaveTypeId);
            return (
              <li key={req.id} className="flex items-center justify-between border-b pb-2">
                <div>
                  <div className="font-medium">{emp?.firstName} {emp?.lastName}</div>
                  <div className="text-sm text-gray-500">
                    {type?.name} · {req.startDate.toLocaleDateString()} — {req.endDate.toLocaleDateString()} · {req.status}
                  </div>
                </div>
                {req.status === 'pending' && req.id && (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => updateStatus(req.id!, 'approved')}>Tasdiq</Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(req.id!, 'rejected')}>Rad</Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
