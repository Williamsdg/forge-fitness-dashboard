"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sessions, trainers } from "@/lib/data";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

const statusColors: Record<string, string> = { Scheduled: "bg-blue-50 text-blue-700", Completed: "bg-emerald-50 text-emerald-700", Cancelled: "bg-red-50 text-red-700", "No Show": "bg-gray-100 text-gray-600" };

const timeSlots = ["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];

export default function SchedulePage() {
  const todaySessions = sessions.filter(s => s.date === "Today");
  const tomorrowSessions = sessions.filter(s => s.date === "Tomorrow");
  const completed = todaySessions.filter(s => s.status === "Completed").length;
  const scheduled = todaySessions.filter(s => s.status === "Scheduled").length;

  return (
    <>
      <TopBar title="Schedule" subtitle="Book sessions, manage trainer calendars, and track appointments." />
      <div className="space-y-6 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm"><ChevronLeft className="h-4 w-4" /></Button>
            <h3 className="text-lg font-bold">Wednesday, April 9, 2026</h3>
            <Button variant="outline" size="sm"><ChevronRight className="h-4 w-4" /></Button>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" />Book Session</Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card><CardContent className="p-5 text-center"><p className="text-3xl font-bold">{todaySessions.length}</p><p className="text-sm text-muted-foreground">Total Sessions Today</p></CardContent></Card>
          <Card><CardContent className="p-5 text-center"><p className="text-3xl font-bold text-emerald-600">{completed}</p><p className="text-sm text-muted-foreground">Completed</p></CardContent></Card>
          <Card><CardContent className="p-5 text-center"><p className="text-3xl font-bold text-blue-600">{scheduled}</p><p className="text-sm text-muted-foreground">Upcoming</p></CardContent></Card>
        </div>

        {/* Calendar Grid */}
        <Card>
          <CardHeader><CardTitle>Trainer Calendar — Today</CardTitle></CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 text-left font-semibold w-28">Time</th>
                  {trainers.filter(t => t.status !== "Off Today").map(t => (
                    <th key={t.id} className="px-3 py-3 text-center font-semibold min-w-[140px]">{t.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map(slot => {
                  const activeTrainers = trainers.filter(t => t.status !== "Off Today");
                  return (
                    <tr key={slot} className="border-b border-muted/40">
                      <td className="px-4 py-2 text-xs font-medium text-muted-foreground">{slot}</td>
                      {activeTrainers.map(t => {
                        const session = todaySessions.find(s => s.trainer === t.name && s.time === slot);
                        if (session) {
                          return (
                            <td key={t.id} className="px-2 py-1">
                              <div className={`rounded-lg p-2 text-xs ${session.status === "Completed" ? "bg-emerald-50 border border-emerald-200" : "bg-blue-50 border border-blue-200"}`}>
                                <p className="font-semibold">{session.member}</p>
                                <p className="text-muted-foreground">{session.type}</p>
                                <p className="font-medium">{session.duration} · ${session.cost}</p>
                              </div>
                            </td>
                          );
                        }
                        return <td key={t.id} className="px-2 py-1"><div className="rounded-lg border border-dashed border-muted p-2 text-center text-[10px] text-muted-foreground hover:bg-muted/20 cursor-pointer transition">Available</div></td>;
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Tomorrow Preview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Tomorrow&apos;s Sessions</CardTitle>
            <Badge variant="secondary">{tomorrowSessions.length} booked</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {tomorrowSessions.map(s => (
              <div key={s.id} className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm font-bold">{s.time}</p>
                    <p className="text-[10px] text-muted-foreground">{s.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{s.member}</p>
                    <p className="text-xs text-muted-foreground">{s.type} with {s.trainer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {s.cost > 0 && <span className="text-sm font-bold">${s.cost}</span>}
                  {s.cost === 0 && <Badge variant="secondary">Free</Badge>}
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[s.status]}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
