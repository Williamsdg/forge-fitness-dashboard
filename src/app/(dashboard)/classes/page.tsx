"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { gymClasses } from "@/lib/data";
import { Plus, Users, Clock, MapPin } from "lucide-react";

const typeColors: Record<string, string> = { HIIT: "bg-orange-50 text-orange-700", Yoga: "bg-violet-50 text-violet-700", Spin: "bg-blue-50 text-blue-700", Boxing: "bg-amber-50 text-amber-700", CrossFit: "bg-red-50 text-red-700", Pilates: "bg-pink-50 text-pink-700", Zumba: "bg-emerald-50 text-emerald-700", Strength: "bg-gray-100 text-gray-700" };

export default function ClassesPage() {
  return (
    <>
      <TopBar title="Classes" subtitle="Manage group fitness classes, schedules, and enrollment." />
      <div className="space-y-6 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {["All", "HIIT", "Yoga", "CrossFit", "Boxing", "Spin", "Pilates"].map(f => (
              <button key={f} className={`rounded-xl px-4 py-2 text-sm font-medium transition ${f === "All" ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground hover:bg-accent"}`}>{f}</button>
            ))}
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" />Add Class</Button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {gymClasses.map(c => {
            const fillPct = (c.enrolled / c.capacity) * 100;
            const isFull = fillPct >= 95;
            const isHot = fillPct >= 80;
            return (
              <Card key={c.id} className="hover:shadow-md transition-all hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${typeColors[c.type]}`}>{c.type}</span>
                    {isFull && <Badge variant="destructive" className="text-[10px]">FULL</Badge>}
                    {!isFull && isHot && <Badge className="bg-orange-50 text-orange-700 hover:bg-orange-50 text-[10px]">Almost Full</Badge>}
                  </div>
                  <h3 className="text-lg font-bold">{c.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.instructor}</p>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground"><Clock className="h-3.5 w-3.5" />{c.day} · {c.time} · {c.duration}</div>
                    <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{c.room}</div>
                    <div className="flex items-center gap-2 text-muted-foreground"><Users className="h-3.5 w-3.5" />{c.enrolled}/{c.capacity} enrolled</div>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-muted">
                    <div className={`h-2 rounded-full transition-all ${isFull ? "bg-red-500" : isHot ? "bg-orange-500" : "bg-emerald-500"}`} style={{ width: `${fillPct}%` }} />
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                    <Button size="sm" className="flex-1 bg-orange-500 hover:bg-orange-600">{isFull ? "Waitlist" : "Enroll"}</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
