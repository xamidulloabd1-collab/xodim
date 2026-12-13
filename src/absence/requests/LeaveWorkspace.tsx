'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type LeaveRequest } from '@/persistence/database/db';
import { useWorkspaceStore } from '@/workspace/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Palmtree, Plus, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { format } from 'date-fns';

const LEAVE_TYPES = [
  { id: 'annual', label: 'Yillik ta\'til', color: 'bg-blue-100 text-blue-700' },
  { id: 'sick', label: 'Kasallik', color: 'bg-red-100 text-red-700' },
  { id: 'unpaid', label: 'To\'lovsiz', color: 'bg-gray-100 text-gray-700' },
  { id: 'personal', label: 'Shaxsiy', color: 'bg-amber-100 text-amber-700' },
  { id: 'study', label: 'O\'qish', color: 'bg-purple-100 text-purple-700' },
];

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: 'Qoralama', color: 'bg-gray-100 text-gray-700' },
  pending: { label: 'Kutilmoqda', color: 'bg-amber-100 text-amber-700' },
  approved: { label: 'Tasdiqlangan', color: 'bg-emerald-100 text-emerald-700' },
  rejected: { label: 'Rad etilgan', color: 'bg-red-100 text-red-700' },
  cancelled: { label: 'Bekor qilingan', color: 'bg-gray-100 text-gray-700' },
};

export function LeaveWorkspace() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    employeeId: '',
    leaveTypeId: 'annual',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd'),
    notes: '',
  });
  const activeOrgId = useWorkspaceStore((s) => s.activeOrganizationId);

  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const leaves = useLiveQuery(() => db.leaveRequests.toArray(), []);

  const handleSave = async () => {
    if (!form.employeeId) {
      toast.error('Xodimni tanlang');
      return;
    }
    try {
      await db.leaveRequests.add({
        id: crypto.randomUUID(),
        organizationId: activeOrgId || 'default',
        employeeId: form.employeeId,
        leaveTypeId: form.leaveTypeId,
        startDate: new Date(form.startDate),
        endDate: new Date(form.endDate),
        isPartialDay: false,
        notes: form.notes,
        status: 'pending',
        createdAt: new Date(),
      });
      toast.success('Ta\'til so\'rovi yaratildi');
      setIsOpen(false);
      setForm({ employeeId: '', leaveTypeId: 'annual', startDate: format(new Date(), 'yyyy-MM-dd'), endDate: format(new Date(), 'yyyy-MM-dd'), notes: '' });
    } catch (e) {
      toast.error('Xatolik yuz berdi');
    }
  };

  const updateStatus = async (id: string, status: string) => {
    await db.leaveRequests.update(id, { status });
    toast.success(`Holat: ${STATUS_MAP[status].label}`);
  };

  const approved = leaves?.filter(l => l.status === 'approved').length ?? 0;
  const pending = leaves?.filter(l => l.status === 'pending').length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Ta&apos;tillar</h1>
          <p className="text-muted-foreground mt-1">Ta&apos;til so&apos;rovlari va balanslar</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger>
            <Button><Plus className="h-4 w-4 mr-2" /> So&apos;rov yaratish</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yangi ta&apos;til so&apos;rovi</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label>Xodim</Label>
                <select className="w-full border rounded-md p-2 bg-background" value={form.employeeId} onChange={e => setForm({...form, employeeId: e.target.value})}>
                  <option value="">Tanlang</option>
                  {employees?.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Ta&apos;til turi</Label>
                <select className="w-full border rounded-md p-2 bg-background" value={form.leaveTypeId} onChange={e => setForm({...form, leaveTypeId: e.target.value})}>
                  {LEAVE_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Boshlanish</Label>
                  <Input type="date" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} />
                </div>
                <div>
                  <Label>Tugash</Label>
                  <Input type="date" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} />
                </div>
              </div>
              <div>
                <Label>Izoh</Label>
                <Input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Sabab..." />
              </div>
              <Button className="w-full" onClick={handleSave}>Yuborish</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span className="text-xs text-muted-foreground">Tasdiqlangan</span>
            </div>
            <p className="text-3xl font-bold tabular-nums">{approved}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-muted-foreground">Kutilmoqda</span>
            </div>
            <p className="text-3xl font-bold tabular-nums">{pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-1">
              <Palmtree className="h-4 w-4 text-blue-500" />
              <span className="text-xs text-muted-foreground">Jami so&apos;rovlar</span>
            </div>
            <p className="text-3xl font-bold tabular-nums">{leaves?.length ?? 0}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>So&apos;rovlar</CardTitle>
        </CardHeader>
        <CardContent>
          {leaves?.length ? (
            <div className="space-y-2">
              {leaves.map((req, i) => {
                const emp = employees?.find(e => e.id === req.employeeId);
                const type = LEAVE_TYPES.find(t => t.id === req.leaveTypeId);
                const st = STATUS_MAP[req.status] || STATUS_MAP.pending;
                return (
                  <motion.div key={req.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div>
                      <div className="font-medium text-sm">{emp?.firstName} {emp?.lastName}</div>
                      <div className="text-xs text-muted-foreground">
                        {type?.label} · {format(new Date(req.startDate), 'd MMM')} — {format(new Date(req.endDate), 'd MMM yyyy')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={st.color}>{st.label}</Badge>
                      {req.status === 'pending' && (
                        <>
                          <Button size="icon" variant="ghost" className="text-emerald-600" onClick={() => updateStatus(req.id, 'approved')}>
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-red-600" onClick={() => updateStatus(req.id, 'rejected')}>
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Palmtree className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Hali so&apos;rovlar yo&apos;q</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
