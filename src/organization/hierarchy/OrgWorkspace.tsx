'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/persistence/database/db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Building2, Users, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function OrgWorkspace() {
  const departments = useLiveQuery(() => db.departments.toArray(), []);
  const employees = useLiveQuery(() => db.employees.toArray(), []);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-semibold tracking-tight">Tashkilot</h1>
        <p className="text-muted-foreground mt-1">Bo&apos;limlar va tashkiliy tuzilma</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments?.map((dept, i) => {
          const deptEmployees = employees?.filter(e => e.departmentId === dept.id) ?? [];
          const isExpanded = expanded === dept.id;
          return (
            <motion.div key={dept.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setExpanded(isExpanded ? null : dept.id)}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: dept.color + '20' }}>
                        <Building2 className="h-5 w-5" style={{ color: dept.color }} />
                      </div>
                      <div>
                        <p className="font-semibold">{dept.name}</p>
                        <p className="text-xs text-muted-foreground">{deptEmployees.length} ta xodim</p>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </div>
                  {isExpanded && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 pt-3 border-t space-y-2">
                      {deptEmployees.slice(0, 5).map(emp => (
                        <div key={emp.id} className="flex items-center gap-2">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="text-[10px] bg-muted">{emp.firstName[0]}{emp.lastName[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{emp.firstName} {emp.lastName}</span>
                        </div>
                      ))}
                      {deptEmployees.length > 5 && (
                        <p className="text-xs text-muted-foreground">+{deptEmployees.length - 5} yana</p>
                      )}
                      {deptEmployees.length === 0 && (
                        <p className="text-xs text-muted-foreground">Xodimlar yo&apos;q</p>
                      )}
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
        {!departments?.length && (
          <Card className="col-span-full p-12 text-center">
            <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground">Bo&apos;limlar topilmadi. Sozlamalardan demo ma&apos;lumotlarni yuklang.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
