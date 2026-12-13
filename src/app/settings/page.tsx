'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { seedDemoData, clearDemoData } from '@/workspace/seed';
import { toast } from 'sonner';
import { Database, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    try {
      const result = await seedDemoData();
      toast.success(`Demo ma'lumotlar yuklandi: ${result.employees} xodim, ${result.departments} bo'lim`);
    } catch (error) {
      toast.error('Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    if (!confirm("Barcha ma'lumotlarni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi!")) return;
    setLoading(true);
    try {
      await clearDemoData();
      toast.success("Barcha ma'lumotlar o'chirildi");
    } catch (error) {
      toast.error('Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-serif font-semibold tracking-tight">Sozlamalar</h1>

      <Card>
        <CardHeader>
          <CardTitle>Demo ma&apos;lumotlar</CardTitle>
          <CardDescription>
            Platformani sinab ko&apos;rish uchun namuna ma&apos;lumotlarni yuklang
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={handleSeed} disabled={loading}>
            <Database className="h-4 w-4 mr-2" />
            Demo ma&apos;lumotlarni yuklash (48 xodim)
          </Button>
          <Button onClick={handleClear} variant="destructive" disabled={loading}>
            <Trash2 className="h-4 w-4 mr-2" />
            Barcha ma&apos;lumotlarni o&apos;chirish
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
