'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wallet, Download, Calculator, TrendingUp } from 'lucide-react';

export default function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Ish Haqi</h1>
          <p className="text-muted-foreground mt-1">Oylik hisob-kitoblar</p>
        </div>
        <Button>
          <Calculator className="h-4 w-4 mr-2" />
          Hisoblash
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Joriy oy jami</p>
            <p className="text-3xl font-bold tabular-nums mt-2">12 400 000</p>
            <p className="text-xs text-muted-foreground mt-1">UZS</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Xodimlar soni</p>
            <p className="text-3xl font-bold tabular-nums mt-2">48</p>
            <p className="text-xs text-muted-foreground mt-1">ta xodim</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">O'rtacha maosh</p>
            <p className="text-3xl font-bold tabular-nums mt-2">258 000</p>
            <p className="text-xs text-muted-foreground mt-1">UZS</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Ish haqi davrlari</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Excel eksport
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <Wallet className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Hali ish haqi davri yaratilmagan</p>
            <Button className="mt-4" variant="outline">
              Yangi davr yaratish
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
