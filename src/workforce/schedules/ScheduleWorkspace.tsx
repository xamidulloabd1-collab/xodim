'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/persistence/database/db';
import { useWorkspaceStore } from '@/workspace/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Calendar, Clock, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { format, startOfWeek, addDays } from 'date-fns';

const WEEKDAYS = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];

export function ScheduleWorkspace() {
  const [isOpen, setIsOpen] = useState(false);
  const [newShift, setNewShift] = useState({
    name: '',
    startTime: '09:00',
    endTime: '18:00',
    breakMinutes: 60,
    color: '#E76F51',
    weekdays: [1, 2, 3, 4, 5] as number[],
  });
  const activeOrgId = useWorkspaceStore((s) => s.activeOrganizationId);
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));

  const shifts = useLiveQuery(
    () => db.table('shiftTemplates').toArray().catch(() => []),
    []
  ) as any[] | undefined;

  const handleSave = async () => {
    if (!newShift.name) {
      toast.error('Smena nomini kiriting');
      return;
    }
    try {
      await db.table('shiftTemplates').add({
        id: crypto.randomUUID(),
        organizationId: activeOrgId || 'default',
        ...newShift,
        createdAt: new Date(),
      });
      toast.success('Smena qo\'shildi');
      setIsOpen(false);
      setNewShift({ name: '', startTime: '09:00', endTime: '18:00', breakMinutes: 60, color: '#E76F51', weekdays: [1,2,3,4,5] });
    } catch (e) {
      toast.error('Xatolik yuz berdi');
    }
  };

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Ish Jadvali</h1>
          <p className="text-muted-foreground mt-1">Smenalar va haftalik jadval</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger>
            <Button>
              <Plus className="h-4 w-4 mr-2" /> Smena qo&apos;shish
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yangi smena</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label>Smena nomi</Label>
                <Input value={newShift.name} onChange={e => setNewShift({...newShift, name: e.target.value})} placeholder="Kunduzgi smena" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Boshlanish</Label>
                  <Input type="time" value={newShift.startTime} onChange={e => setNewShift({...newShift, startTime: e.target.value})} />
                </div>
                <div>
                  <Label>Tugash</Label>
                  <Input type="time" value={newShift.endTime} onChange={e => setNewShift({...newShift, endTime: e.target.value})} />
                </div>
              </div>
              <div>
                <Label>Tanaffus (daqiqa)</Label>
                <Input type="number" value={newShift.breakMinutes} onChange={e => setNewShift({...newShift, breakMinutes: Number(e.target.value)})} />
              </div>
              <div>
                <Label>Hafta kunlari</Label>
                <div className="flex gap-1 mt-2">
                  {WEEKDAYS.map((d, i) => {
                    const day = i + 1;
                    const active = newShift.weekdays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setNewShift({
                          ...newShift,
                          weekdays: active ? newShift.weekdays.filter(x => x !== day) : [...newShift.weekdays, day],
                        })}
                        className={`w-9 h-9 rounded-full text-xs font-medium transition-all ${active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>
              <Button className="w-full" onClick={handleSave}>Saqlash</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {shifts?.map((shift: any, i: number) => (
          <motion.div key={shift.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: shift.color }} />
                    <span className="font-semibold">{shift.name}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={async () => {
                    await db.table('shiftTemplates').delete(shift.id);
                    toast.success('Smena o\'chirildi');
                  }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {shift.startTime} — {shift.endTime}
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Tanaffus: {shift.breakMinutes} daqiqa
                </div>
                <div className="flex gap-1 mt-3">
                  {WEEKDAYS.map((d, idx) => (
                    <span key={d} className={`text-[10px] w-6 h-6 rounded-full flex items-center justify-center ${shift.weekdays?.includes(idx+1) ? 'bg-primary/10 text-primary font-semibold' : 'bg-muted text-muted-foreground'}`}>
                      {d}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {!shifts?.length && (
          <Card className="col-span-full p-12 text-center">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground">Hali smena yaratilmagan</p>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Haftalik jadval</CardTitle>
          <span className="text-sm text-muted-foreground">
            {format(weekStart, 'd MMM')} — {format(addDays(weekStart, 6), 'd MMM yyyy')}
          </span>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, i) => (
              <div key={i} className="text-center p-3 rounded-lg bg-muted/50">
                <div className="text-xs font-medium text-muted-foreground">{WEEKDAYS[i]}</div>
                <div className="text-lg font-semibold tabular-nums mt-1">{format(day, 'd')}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
