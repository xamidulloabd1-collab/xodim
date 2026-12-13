'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/persistence/database/db';
import { useWorkspaceStore } from '@/workspace/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Clock, MapPin, Camera, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function AttendancePage() {
  const [employeeId, setEmployeeId] = useState('');
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const activeOrgId = useWorkspaceStore((s) => s.activeOrganizationId);

  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const todayRecords = useLiveQuery(
    () => db.attendanceRecords.where('date').equals(new Date().toDateString()).toArray(),
    []
  );

  const handleCheckIn = async () => {
    if (!employeeId) {
      toast.error('Xodimni tanlang');
      return;
    }
    const employee = employees?.find(e => e.id === employeeId);
    if (!employee) return;

    try {
      await db.attendanceRecords.add({
        id: crypto.randomUUID(),
        organizationId: activeOrgId || 'default',
        employeeId,
        date: new Date(),
        checkIn: new Date(),
        breakMinutes: 0,
        status: 'present',
        corrected: false,
      });
      toast.success(`${employee.firstName} ishga keldi!`);
      setIsCheckedIn(true);
      setEmployeeId('');
    } catch (error) {
      toast.error('Xatolik yuz berdi');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Davomat</h1>
          <p className="text-muted-foreground mt-1">Bugungi check-in lar</p>
        </div>
        <Badge className="bg-emerald-500 text-white">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse mr-2" />
          Jonli
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Check-in Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Check-in</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Xodim</label>
              <select
                className="w-full border rounded-md p-2 bg-background"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
              >
                <option value="">Xodimni tanlang</option>
                {employees?.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Joylashuv: Yunusobod
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Camera className="h-4 w-4" />
              Selfie tasdiqlash
            </div>
            <Button className="w-full" onClick={handleCheckIn}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Check-in qilish
            </Button>
          </CardContent>
        </Card>

        {/* Today's Records */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Bugungi yozuvlar</CardTitle>
          </CardHeader>
          <CardContent>
            {todayRecords?.length ? (
              <div className="space-y-3">
                {todayRecords.map((rec, i) => {
                  const emp = employees?.find(e => e.id === rec.employeeId);
                  return (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {emp?.firstName?.[0]}{emp?.lastName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">
                            {emp?.firstName} {emp?.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {rec.checkIn ? new Date(rec.checkIn).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }) : '—'}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Keldi
                      </Badge>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Bugun hali check-in yo&apos;q</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
