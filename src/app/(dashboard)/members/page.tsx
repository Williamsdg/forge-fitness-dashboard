"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { members } from "@/lib/data";
import { Search, Plus, Users, UserCheck, UserX, Snowflake } from "lucide-react";
import { useState } from "react";

const tierColors: Record<string, string> = { Elite: "bg-orange-50 text-orange-700", Premium: "bg-blue-50 text-blue-700", Basic: "bg-gray-100 text-gray-700", "Day Pass": "bg-violet-50 text-violet-700" };
const statusColors: Record<string, string> = { Active: "bg-emerald-50 text-emerald-700", Frozen: "bg-cyan-50 text-cyan-700", "Past Due": "bg-red-50 text-red-700", Cancelled: "bg-gray-100 text-gray-500" };
const avatarColors = ["bg-orange-100 text-orange-600", "bg-blue-100 text-blue-600", "bg-emerald-100 text-emerald-600", "bg-violet-100 text-violet-600", "bg-rose-100 text-rose-600", "bg-amber-100 text-amber-600", "bg-cyan-100 text-cyan-600", "bg-pink-100 text-pink-600", "bg-indigo-100 text-indigo-600", "bg-teal-100 text-teal-600"];

export default function MembersPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Active", "Past Due", "Frozen", "Cancelled"];
  const filtered = filter === "All" ? members : members.filter(m => m.status === filter);
  const active = members.filter(m => m.status === "Active").length;
  const frozen = members.filter(m => m.status === "Frozen").length;
  const pastDue = members.filter(m => m.status === "Past Due").length;

  return (
    <>
      <TopBar title="Members" subtitle="Manage memberships, check-ins, and member profiles." />
      <div className="space-y-6 p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50"><Users className="h-5 w-5 text-orange-600" /></div><div><p className="text-2xl font-bold">{members.length}</p><p className="text-xs text-muted-foreground">Total Members</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50"><UserCheck className="h-5 w-5 text-emerald-600" /></div><div><p className="text-2xl font-bold">{active}</p><p className="text-xs text-muted-foreground">Active</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50"><UserX className="h-5 w-5 text-red-600" /></div><div><p className="text-2xl font-bold">{pastDue}</p><p className="text-xs text-muted-foreground">Past Due</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50"><Snowflake className="h-5 w-5 text-cyan-600" /></div><div><p className="text-2xl font-bold">{frozen}</p><p className="text-xs text-muted-foreground">Frozen</p></div></CardContent></Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {filters.map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`rounded-xl px-4 py-2 text-sm font-medium transition ${filter === f ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground hover:bg-accent"}`}>{f}</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input placeholder="Search members..." className="w-56 pl-9" /></div>
              <Button className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" />Add Member</Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 pb-3 text-left font-semibold">Member</th>
                  <th className="px-4 pb-3 text-left font-semibold">Tier</th>
                  <th className="px-4 pb-3 text-right font-semibold">Rate</th>
                  <th className="px-4 pb-3 text-left font-semibold">Trainer</th>
                  <th className="px-4 pb-3 text-left font-semibold">Last Check-in</th>
                  <th className="px-4 pb-3 text-center font-semibold">This Month</th>
                  <th className="px-4 pb-3 text-left font-semibold">Status</th>
                </tr></thead>
                <tbody>
                  {filtered.map((m, i) => (
                    <tr key={m.id} className="border-b border-muted/40 hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${avatarColors[i % avatarColors.length]}`}>{m.avatar}</div>
                          <div><p className="font-semibold">{m.name}</p><p className="text-xs text-muted-foreground">{m.email}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tierColors[m.tier]}`}>{m.tier}</span></td>
                      <td className="px-4 py-3 text-right font-semibold">{m.monthlyRate > 0 ? `$${m.monthlyRate}/mo` : "—"}</td>
                      <td className="px-4 py-3 text-muted-foreground">{m.trainer || "—"}</td>
                      <td className="px-4 py-3 text-muted-foreground">{m.lastCheckIn}</td>
                      <td className="px-4 py-3 text-center font-semibold">{m.checkInsThisMonth}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[m.status]}`}>{m.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
