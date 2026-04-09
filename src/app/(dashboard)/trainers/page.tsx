"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trainers } from "@/lib/data";
import { Plus, Star, Users, DollarSign, Clock } from "lucide-react";

const statusColors: Record<string, string> = { Available: "bg-emerald-50 text-emerald-700", "In Session": "bg-blue-50 text-blue-700", "Off Today": "bg-gray-100 text-gray-500" };
const specColors: Record<string, string> = { Strength: "bg-red-50 text-red-700", HIIT: "bg-orange-50 text-orange-700", Yoga: "bg-violet-50 text-violet-700", CrossFit: "bg-blue-50 text-blue-700", Boxing: "bg-amber-50 text-amber-700", Nutrition: "bg-emerald-50 text-emerald-700", Rehab: "bg-cyan-50 text-cyan-700", Pilates: "bg-pink-50 text-pink-700" };
const avatarBgs = ["bg-orange-100 text-orange-600", "bg-blue-100 text-blue-600", "bg-emerald-100 text-emerald-600", "bg-violet-100 text-violet-600", "bg-rose-100 text-rose-600"];

export default function TrainersPage() {
  const totalClients = trainers.reduce((a, t) => a + t.clients, 0);
  const totalEarnings = trainers.reduce((a, t) => a + t.monthlyEarnings, 0);
  const avgRating = (trainers.reduce((a, t) => a + t.rating, 0) / trainers.length).toFixed(1);

  return (
    <>
      <TopBar title="Trainers" subtitle="Manage trainer profiles, availability, and earnings." />
      <div className="space-y-6 p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50"><Users className="h-5 w-5 text-orange-600" /></div><div><p className="text-2xl font-bold">{trainers.length}</p><p className="text-xs text-muted-foreground">Trainers</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50"><Users className="h-5 w-5 text-blue-600" /></div><div><p className="text-2xl font-bold">{totalClients}</p><p className="text-xs text-muted-foreground">Total Clients</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50"><DollarSign className="h-5 w-5 text-emerald-600" /></div><div><p className="text-2xl font-bold">${(totalEarnings / 1000).toFixed(1)}K</p><p className="text-xs text-muted-foreground">Monthly Earnings</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50"><Star className="h-5 w-5 text-amber-600" /></div><div><p className="text-2xl font-bold">{avgRating}</p><p className="text-xs text-muted-foreground">Avg. Rating</p></div></CardContent></Card>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Trainer Profiles</h3>
          <Button className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" />Add Trainer</Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trainers.map((t, i) => (
            <Card key={t.id} className="hover:shadow-md transition-all hover:-translate-y-0.5">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ${avatarBgs[i % avatarBgs.length]}`}>{t.avatar}</div>
                    <div>
                      <p className="text-lg font-bold">{t.name}</p>
                      <div className="flex items-center gap-1 mt-0.5"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /><span className="text-sm font-semibold">{t.rating}</span></div>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${statusColors[t.status]}`}>{t.status}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{t.bio}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t.specialties.map(s => (
                    <span key={s} className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${specColors[s]}`}>{s}</span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 border-t pt-4">
                  <div className="text-center"><p className="text-lg font-bold">{t.clients}</p><p className="text-[10px] text-muted-foreground">Clients</p></div>
                  <div className="text-center"><p className="text-lg font-bold">${t.hourlyRate}</p><p className="text-[10px] text-muted-foreground">Per Hour</p></div>
                  <div className="text-center"><p className="text-lg font-bold">${(t.monthlyEarnings / 1000).toFixed(1)}K</p><p className="text-[10px] text-muted-foreground">This Month</p></div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />{t.availability}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" className="flex-1 bg-orange-500 hover:bg-orange-600">Pay Trainer</Button>
                  <Button size="sm" variant="outline" className="flex-1">View Schedule</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
