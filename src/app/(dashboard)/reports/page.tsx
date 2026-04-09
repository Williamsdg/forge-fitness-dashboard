"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RevenueChart, CheckInChart, MembershipPieChart, RetentionChart } from "@/components/dashboard/charts";
import { trainers } from "@/lib/data";
import { Download, ArrowUpRight, Star } from "lucide-react";

export default function ReportsPage() {
  return (
    <>
      <TopBar title="Reports & Analytics" subtitle="Revenue, attendance, retention, and trainer performance." />
      <div className="space-y-6 p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {[
            { title: "Monthly Revenue", value: "$42.8K", change: "+14%", sub: "vs March" },
            { title: "Active Members", value: "12", change: "+4 new", sub: "this month" },
            { title: "Avg. Check-ins/Day", value: "62", change: "+8%", sub: "vs March" },
            { title: "Retention Rate", value: "97%", change: "+1%", sub: "vs March" },
          ].map(kpi => (
            <Card key={kpi.title}>
              <CardContent className="p-5">
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <p className="mt-1 text-3xl font-bold">{kpi.value}</p>
                <p className="mt-1 text-xs font-semibold text-emerald-600"><ArrowUpRight className="mr-1 inline h-3 w-3" />{kpi.change} {kpi.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between"><CardTitle>Revenue Trend</CardTitle><Button variant="outline" size="sm"><Download className="mr-2 h-3 w-3" />Export</Button></CardHeader>
            <CardContent><RevenueChart /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Weekly Attendance</CardTitle></CardHeader>
            <CardContent><CheckInChart /></CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <Card>
            <CardHeader><CardTitle>Membership Mix</CardTitle></CardHeader>
            <CardContent><MembershipPieChart /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Member Retention</CardTitle></CardHeader>
            <CardContent><RetentionChart /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Trainer Performance</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {trainers.sort((a, b) => b.rating - a.rating).map((t, i) => (
                <div key={t.id} className="flex items-center gap-3">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-gray-200 text-gray-600" : "bg-orange-100 text-orange-600"}`}>{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{t.name}</span>
                      <div className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /><span className="text-sm font-bold">{t.rating}</span></div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{t.clients} clients</span>
                      <span>${(t.monthlyEarnings / 1000).toFixed(1)}K/mo</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours */}
        <Card>
          <CardHeader><CardTitle>Peak Hours Heatmap</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-8 gap-2">
              <div></div>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <div key={d} className="text-center text-xs font-semibold text-muted-foreground">{d}</div>)}
              {["5-7AM", "7-9AM", "9-11AM", "11-1PM", "1-3PM", "3-5PM", "5-7PM", "7-9PM"].map(slot => {
                const heatData = [
                  [90, 60, 85, 55, 80, 95, 20],
                  [75, 65, 80, 70, 78, 85, 30],
                  [40, 45, 50, 48, 42, 60, 25],
                  [25, 30, 35, 28, 32, 40, 15],
                  [20, 25, 22, 30, 25, 35, 10],
                  [55, 50, 58, 52, 60, 45, 15],
                  [85, 80, 88, 82, 90, 50, 20],
                  [45, 40, 48, 42, 38, 20, 10],
                ];
                const row = ["5-7AM", "7-9AM", "9-11AM", "11-1PM", "1-3PM", "3-5PM", "5-7PM", "7-9PM"].indexOf(slot);
                return [
                  <div key={`label-${slot}`} className="flex items-center text-xs font-medium text-muted-foreground">{slot}</div>,
                  ...heatData[row].map((val, i) => (
                    <div key={`${slot}-${i}`} className={`flex h-10 items-center justify-center rounded-lg text-xs font-bold ${
                      val >= 80 ? "bg-orange-500 text-white" :
                      val >= 60 ? "bg-orange-300 text-orange-900" :
                      val >= 40 ? "bg-orange-100 text-orange-700" :
                      "bg-gray-100 text-gray-500"
                    }`}>{val}%</div>
                  ))
                ];
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
