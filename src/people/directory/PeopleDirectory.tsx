'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Employee } from '@/persistence/database/db';
import { useWorkspaceStore } from '@/workspace/store';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Search, LayoutGrid, List, Plus, UserPlus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase();
}

function EmployeeCard({ employee }: { employee: Employee }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="hover:shadow-lg transition-all cursor-pointer group">
        <CardContent className="p-4 flex items-center gap-4">
          <Avatar className="h-12 w-12 group-hover:scale-105 transition-transform">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {getInitials(employee.firstName, employee.lastName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold truncate">
              {employee.firstName} {employee.lastName}
            </p>
            <p className="text-sm text-muted-foreground truncate">
              {employee.positionId || 'Lavozim belgilanmagan'}
            </p>
            <Badge variant="outline" className="mt-1 text-xs">
              {employee.status}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function PeopleDirectory() {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ firstName: '', lastName: '', positionId: '', departmentId: '' });
  const view = useWorkspaceStore((s) => s.directoryView);
  const setView = useWorkspaceStore((s) => s.setDirectoryView);
  const activeOrgId = useWorkspaceStore((s) => s.activeOrganizationId);

  const employees = useLiveQuery(
    () =>
      db.employees
        .filter((e) =>
          search
            ? e.firstName.toLowerCase().includes(search.toLowerCase()) ||
              e.lastName.toLowerCase().includes(search.toLowerCase())
            : true
        )
        .toArray(),
    [search]
  );

  const handleAddEmployee = async () => {
    if (!newEmployee.firstName || !newEmployee.lastName) {
      toast.error('Ism va familiya kiritilishi shart');
      return;
    }
    try {
      await db.employees.add({
        id: crypto.randomUUID(),
        organizationId: activeOrgId || 'default',
        employeeId: `EMP-${Date.now()}`,
        firstName: newEmployee.firstName,
        lastName: newEmployee.lastName,
        positionId: newEmployee.positionId,
        departmentId: newEmployee.departmentId,
        employmentType: 'fullTime',
        hireDate: new Date(),
        status: 'active',
      });
      toast.success('Xodim muvaffaqiyatli qo\'shildi');
      setIsOpen(false);
      setNewEmployee({ firstName: '', lastName: '', positionId: '', departmentId: '' });
    } catch (error) {
      toast.error('Xatolik yuz berdi');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Xodimlar</h1>
          <p className="text-muted-foreground mt-1">
            {employees?.length ?? 0} ta xodim
          </p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Xodim qo&apos;shish
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yangi xodim qo&apos;shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="firstName">Ism</Label>
                <Input
                  id="firstName"
                  value={newEmployee.firstName}
                  onChange={(e) => setNewEmployee({ ...newEmployee, firstName: e.target.value })}
                  placeholder="Aziz"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Familiya</Label>
                <Input
                  id="lastName"
                  value={newEmployee.lastName}
                  onChange={(e) => setNewEmployee({ ...newEmployee, lastName: e.target.value })}
                  placeholder="Karimov"
                />
              </div>
              <div>
                <Label htmlFor="position">Lavozim</Label>
                <Input
                  id="position"
                  value={newEmployee.positionId}
                  onChange={(e) => setNewEmployee({ ...newEmployee, positionId: e.target.value })}
                  placeholder="Menejer"
                />
              </div>
              <div>
                <Label htmlFor="department">Bo&apos;lim</Label>
                <Input
                  id="department"
                  value={newEmployee.departmentId}
                  onChange={(e) => setNewEmployee({ ...newEmployee, departmentId: e.target.value })}
                  placeholder="Sotuv"
                />
              </div>
              <Button className="w-full" onClick={handleAddEmployee}>
                Saqlash
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Xodim qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center border rounded-md">
          <Button
            variant={view === 'grid' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setView('grid')}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === 'list' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setView('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'grid' && (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {employees?.map((emp) => (
              <EmployeeCard key={emp.id} employee={emp} />
            ))}
          </motion.div>
        )}

        {view === 'list' && (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            {employees?.map((emp) => (
              <EmployeeCard key={emp.id} employee={emp} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!employees?.length && (
        <Card className="p-12 text-center">
          <UserPlus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">Xodimlar topilmadi</p>
          <Button onClick={() => setIsOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Birinchi xodimni qo&apos;shing
          </Button>
        </Card>
      )}
    </div>
  );
}
