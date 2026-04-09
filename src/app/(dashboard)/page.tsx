"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RevenueChart, CheckInChart, MembershipPieChart, RetentionChart } from "@/components/dashboard/charts";
import { kpiData, sessions, gymClasses, members, trainers } from "@/lib/data";
import { Users, DollarSign, ScanLine, Dumbbell, TrendingUp, ArrowUpRight, AlertTriangle, Clock } from "lucide-react";

const sessionStatusColors: Record<string, string> = {
  Scheduled: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-700",
  "No Show": "bg-gray-100 text-gray-600",
};

export default function DashboardPage() {
  const todaySessions = sessions.filter(s => s.date === "Today");
  const upcomingClasses = gymClasses.slice(0, 5);
  const pastDueMembers = members.filter(m => m.status === "Past Due");

  return (
    <>
      <TopBar title="Dashboard" subtitle="Welcome back, Danny. Here's your gym at a glance." />
      <div className="space-y-6 p-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Active Members", value: kpiData.activeMembers.toString(), sub: `${kpiData.newMembersThisMonth} new this month`, icon: Users, change: "+4", color: "text-orange-600 bg-orange-50" },
            { title: "Monthly Revenue", value: `$${(kpiData.monthlyRevenue / 1000).toFixed(1)}K`, sub: `$${(kpiData.recurringRevenue / 1000).toFixed(1)}K recurring`, icon: DollarSign, change: "+14%", color: "text-emerald-600 bg-emerald-50" },
            { title: "Check-ins Today", value: kpiData.checkInsToday.toString(), sub: `${kpiData.avgDailyCheckIns} daily avg`, icon: ScanLine, change: "76%", color: "text-blue-600 bg-blue-50" },
            { title: "Classes Today", value: kpiData.classesToday.toString(), sub: `${kpiData.avgClassFill}% avg fill rate`, icon: Dumbbell, change: "Full", color: "text-violet-600 bg-violet-50" },
          ].map(kpi => (
            <Card key={kpi.title} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpi.color}`}>
                    <kpi.icon className="h-5 w-5" />
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    <ArrowUpRight className="h-3 w-3" />{kpi.change}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <p className="mt-1 text-3xl font-bold">{kpi.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <Card className="xl:col-span-3">
            <CardHeader><CardTitle>Revenue Breakdown</CardTitle></CardHeader>
            <CardContent><RevenueChart /></CardContent>
          </Card>
          <Card className="xl:col-span-2">
            <CardHeader><CardTitle>Membership Tiers</CardTitle></CardHeader>
            <CardContent><MembershipPieChart /></CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Weekly Check-ins</CardTitle></CardHeader>
            <CardContent><CheckInChart /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Member Retention</CardTitle></CardHeader>
            <CardContent><RetentionChart /></CardContent>
          </Card>
        </div>

        {/* Sessions + Classes + Alerts */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <Card className="xl:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Today&apos;s Sessions</CardTitle>
              <a href="/schedule" className="text-sm font-medium text-orange-600 hover:underline">View Schedule →</a>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 pb-3 text-left font-semibold">Time</th>
                    <th className="px-4 pb-3 text-left font-semibold">Member</th>
                    <th className="px-4 pb-3 text-left font-semibold">Trainer</th>
                    <th className="px-4 pb-3 text-left font-semibold">Type</th>
                    <th className="px-4 pb-3 text-right font-semibold">Cost</th>
                    <th className="px-4 pb-3 text-left font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {todaySessions.map(s => (
                    <tr key={s.id} className="border-b border-muted/40 hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-3 font-medium">{s.time}</td>
                      <td className="px-4 py-3">{s.member}</td>
                      <td className="px-4 py-3 text-muted-foreground">{s.trainer}</td>
                      <td className="px-4 py-3 text-muted-foreground">{s.type}</td>
                      <td className="px-4 py-3 text-right font-semibold">${s.cost}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${sessionStatusColors[s.status]}`}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <div className="xl:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-4 w-4" /> Upcoming Classes</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {upcomingClasses.map(c => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl border p-3 hover:bg-muted/30 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.instructor} · {c.day} {c.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{c.enrolled}/{c.capacity}</p>
                      <div className="mt-1 h-1.5 w-16 rounded-full bg-muted">
                        <div className={`h-1.5 rounded-full ${c.enrolled / c.capacity > 0.9 ? "bg-red-500" : c.enrolled / c.capacity > 0.7 ? "bg-orange-500" : "bg-emerald-500"}`} style={{ width: `${(c.enrolled / c.capacity) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {pastDueMembers.length > 0 && (
              <Card className="border-red-200 bg-red-50/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700"><AlertTriangle className="h-4 w-4" /> Past Due Accounts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {pastDueMembers.map(m => (
                    <div key={m.id} className="flex items-center justify-between rounded-lg bg-white p-3 shadow-sm">
                      <div>
                        <p className="text-sm font-semibold">{m.name}</p>
                        <p className="text-xs text-muted-foreground">{m.tier} · ${m.monthlyRate}/mo</p>
                      </div>
                      <Badge variant="outline" className="border-red-300 text-red-700">{m.notes}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Dumbbell className="h-4 w-4" /> Trainer Status</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {trainers.map(t => (
                  <div key={t.id} className="flex items-center justify-between rounded-xl border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">{t.avatar}</div>
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.clients} clients · ${t.hourlyRate}/hr</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      t.status === "Available" ? "bg-emerald-50 text-emerald-700" :
                      t.status === "In Session" ? "bg-blue-50 text-blue-700" :
                      "bg-gray-100 text-gray-500"
                    }`}>{t.status}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
