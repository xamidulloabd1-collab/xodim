'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Clock, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, MapPin, Camera, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Bugun ishda', value: '42/48', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50', trend: '+5%' },
  { label: 'Kechikkan', value: '3', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50', trend: '-2' },
  { label: "O'rtacha soat", value: '8.2s', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50', trend: '+0.4' },
  { label: 'Bu oy maosh', value: '12.4M', icon: Wallet, color: 'text-purple-500', bg: 'bg-purple-50', trend: '+12%' },
];

const checkins = [
  { name: 'Aziz Karimov', dept: 'Sotuv', time: '08:57', status: 'Keldi', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Dilnoza Yusupova', dept: 'Buxgalteriya', time: '09:02', status: 'Keldi', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Sardor Aliyev', dept: 'Ombor', time: '09:18', status: 'Kechikdi', color: 'bg-red-100 text-red-700' },
  { name: 'Madina Rahimova', dept: 'Marketing', time: '08:49', status: 'Keldi', color: 'bg-emerald-100 text-emerald-700' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Boshqaruv paneli</h1>
          <p className="text-muted-foreground mt-1">Real vaqt · 26 iyun, 09:24</p>
        </div>
        <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse mr-2" />
          Jonli
        </Badge>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg ${stat.bg}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3" /> {stat.trend}
                    </span>
                  </div>
                  <p className="text-3xl font-bold tabular-nums">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Check-in List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>So&apos;nggi check-in</CardTitle>
              <Badge variant="outline" className="text-emerald-600 border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
                Jonli
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {checkins.map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.dept}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm tabular-nums text-muted-foreground">{c.time}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${c.color}`}>
                        {c.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tezkor amallar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/people">
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><Users className="h-4 w-4" /></div>
                  <div>
                    <p className="font-medium text-sm">Xodim qo&apos;shish</p>
                    <p className="text-xs text-muted-foreground">Yangi xodim yaratish</p>
                  </div>
                </button>
              </Link>
              <Link href="/attendance">
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600"><MapPin className="h-4 w-4" /></div>
                  <div>
                    <p className="font-medium text-sm">Check-in</p>
                    <p className="text-xs text-muted-foreground">Davomat belgilash</p>
                  </div>
                </button>
              </Link>
              <Link href="/payroll">
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <div className="p-2 rounded-lg bg-purple-50 text-purple-600"><Wallet className="h-4 w-4" /></div>
                  <div>
                    <p className="font-medium text-sm">Ish haqi hisoblash</p>
                    <p className="text-xs text-muted-foreground">Maosh hisob-kitobi</p>
                  </div>
                </button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <Camera className="h-10 w-10 mx-auto text-primary mb-3" />
              <h3 className="font-semibold">Telegram Mini App</h3>
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Xodimlar GPS va selfie bilan check-in qiladi
              </p>
              <button className="w-full bg-primary text-primary-foreground rounded-lg py-2 text-sm font-medium hover:bg-primary/90 transition-colors">
                Ulanish
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
