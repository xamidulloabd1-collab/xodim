'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/persistence/database/db';
import { Card } from '@/shared/ui/Card';

export function OrgWorkspace() {
  const departments = useLiveQuery(() => db.departments.toArray(), []);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Tashkiliy tuzilma</h1>
      <div className="space-y-2">
        {departments?.map((dept) => {
          const isExpanded = expanded === dept.id;
          return (
            <Card key={dept.id} className="p-4 cursor-pointer"
              onClick={() => setExpanded(isExpanded ? null : (dept.id ?? null))}>
              <div className="font-medium">{dept.name}</div>
              {isExpanded && <div className="text-sm text-gray-500 mt-2">Kod: {dept.code}</div>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
