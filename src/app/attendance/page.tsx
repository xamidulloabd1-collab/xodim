'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type AttendanceRecord } from '@/persistence/database/db';
import { Card } from '@/shared/ui/Card';
import { Button } from '@/shared/ui/Button';

export default function AttendancePage() {
  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const records = useLiveQuery(() => db.attendanceRecords.toArray(), []);
  const [employeeId, setEmployeeId] = useState('');
  const activeOrgId = 'default';

  const checkIn = async () => {
    if (!employeeId) return;
    const employee = employees?.find((e) => e.id === employeeId);
    if (!employee) return;
    const rec: AttendanceRecord = {
      id: crypto.randomUUID(),
      organizationId: activeOrgId,
      employeeId,
      date: new Date(),
      checkIn: new Date(),
      breakMinutes: 0,
      status: 'present',
      createdAt: new Date(),
    };
    await db.attendanceRecords.add(rec);
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Davomat</h1>
      <Card className="p-4">
        <select className="border p-2 rounded mr-2" value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}>
          <option value="">Xodim tanlang</option>
          {employees?.map((e) => <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>)}
        </select>
        <Button onClick={checkIn}>Check-in</Button>
      </Card>
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Yozuvlar</h2>
        <ul className="space-y-1">
          {records?.map((r) => {
            const emp = employees?.find((e) => e.id === r.employeeId);
            return (
              <li key={r.id} className="text-sm border-b pb-1">
                {emp?.firstName} {emp?.lastName} — {r.date.toLocaleDateString()} — {r.status}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
