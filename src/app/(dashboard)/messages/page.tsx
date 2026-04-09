"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Phone, MoreVertical, Paperclip, Send, Hash, Lock, type LucideIcon } from "lucide-react";

const channelList: { id: number; name: string; icon: LucideIcon; lastMsg: string; time: string; unread: number }[] = [
  { id: 1, name: "general", icon: Hash, lastMsg: "Danny F.: Great energy in the 6AM class today!", time: "10m", unread: 2 },
  { id: 2, name: "trainers-only", icon: Lock, lastMsg: "Marcus C.: Updated the squat rack rotation schedule", time: "25m", unread: 1 },
  { id: 3, name: "front-desk", icon: Hash, lastMsg: "Megan H.: New member walkthrough for Skyler Nash done", time: "45m", unread: 0 },
  { id: 4, name: "class-announcements", icon: Hash, lastMsg: "Sophie L.: Adding a Friday evening yoga session starting next week", time: "1h", unread: 0 },
];

const dmList = [
  { id: 5, name: "Marcus Cole", lastMsg: "Can we adjust Jordan's program? His knee is 100%", time: "2h", unread: 0 },
  { id: 6, name: "Ava Rodriguez", lastMsg: "Casey Garcia wants to come back — should I set up a session?", time: "3h", unread: 0 },
  { id: 7, name: "Megan Holt", lastMsg: "Towel order placed — arriving Thursday", time: "5h", unread: 0 },
];

const messages = [
  { sender: "Marcus Cole", avatar: "MC", color: "bg-orange-100 text-orange-600", text: "Morning team! Just wrapped up Jordan Blake's session — he hit a 315lb deadlift PR today. The man is a machine.", time: "7:45 AM", self: false },
  { sender: "Ava Rodriguez", avatar: "AR", color: "bg-blue-100 text-blue-600", text: "That's insane! Great coaching Marcus. My 6AM CrossFit crew crushed it today too. Taylor Chen did 'Fran' in under 4 minutes.", time: "7:50 AM", self: false },
  { sender: "Sophie Laurent", avatar: "SL", color: "bg-violet-100 text-violet-600", text: "Love the energy today! Quick heads up — I'm adding a Friday evening yoga session starting next week. 7PM, Studio B. Can someone update the website?", time: "8:15 AM", self: false },
  { sender: "You", avatar: "DF", color: "bg-orange-500 text-white", text: "Great work everyone! Sophie, I'll get the website updated today. Also wanted to let everyone know — we hit 12 active members on Elite tier this month. Revenue is up 14% from March. Keep it up!", time: "8:30 AM", self: true },
  { sender: "Kai Nakamura", avatar: "KN", color: "bg-emerald-100 text-emerald-600", text: "Nice! My boxing class has been completely full the last 3 weeks. Should we consider adding another time slot?", time: "9:00 AM", self: false },
  { sender: "You", avatar: "DF", color: "bg-orange-500 text-white", text: "Definitely worth considering. Kai, put together a proposal — what day/time, equipment needs, and if we need to shuffle the ring schedule. Let's discuss at the team meeting Thursday.", time: "9:05 AM", self: true },
  { sender: "Megan Holt", avatar: "MH", color: "bg-pink-100 text-pink-600", text: "FYI — new member walk-in today, Skyler Nash. Gave them the full tour, they're considering a Premium membership. Very interested in boxing. @Kai might want to follow up.", time: "10:35 AM", self: false },
  { sender: "Kai Nakamura", avatar: "KN", color: "bg-emerald-100 text-emerald-600", text: "On it! I'll catch them if they're still here. Thanks Megan 🥊", time: "10:40 AM", self: false },
];

export default function MessagesPage() {
  return (
    <>
      <TopBar title="Messages" subtitle="Team chat, channels, and direct messages." />
      <div className="p-8">
        <div className="grid grid-cols-12 gap-6" style={{ height: "calc(100vh - 160px)" }}>
          {/* Channel List */}
          <div className="col-span-4">
            <Card className="flex h-full flex-col">
              <div className="border-b p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search channels & DMs..." className="pl-9" />
                </div>
              </div>
              <div className="px-4 pt-3 pb-1"><p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Channels</p></div>
              <div className="flex-1 overflow-y-auto">
                {channelList.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.id} className={`flex cursor-pointer items-center gap-3 border-b border-muted/40 px-4 py-3 transition-colors hover:bg-muted/30 ${i === 0 ? "border-l-2 border-l-orange-500 bg-orange-50/30" : ""}`}>
                      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold">{c.name}</p>
                          <span className="text-[11px] text-muted-foreground">{c.time}</span>
                        </div>
                        <p className="truncate text-xs text-muted-foreground">{c.lastMsg}</p>
                      </div>
                      {c.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">{c.unread}</span>}
                    </div>
                  );
                })}
                <div className="px-4 pt-4 pb-1"><p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Direct Messages</p></div>
                {dmList.map(c => (
                  <div key={c.id} className="flex cursor-pointer items-center gap-3 border-b border-muted/40 px-4 py-3 transition-colors hover:bg-muted/30">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">{c.name.split(" ").map(n => n[0]).join("")}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">{c.name}</p>
                        <span className="text-[11px] text-muted-foreground">{c.time}</span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{c.lastMsg}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Chat */}
          <div className="col-span-8">
            <Card className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b p-4">
                <div className="flex items-center gap-3">
                  <Hash className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-semibold">general</p>
                    <p className="text-xs text-muted-foreground">All staff · 8 members</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                </div>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.self ? "ml-auto flex-row-reverse" : ""}`} style={{ maxWidth: "75%" }}>
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${msg.color}`}>{msg.avatar}</div>
                    <div>
                      <div className={`rounded-2xl px-4 py-3 ${msg.self ? "rounded-tr-md bg-orange-500 text-white" : "rounded-tl-md bg-muted"}`}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                      <p className={`mt-1 text-[11px] text-muted-foreground ${msg.self ? "text-right" : ""}`}>
                        {msg.self ? "You" : msg.sender} · {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t p-4">
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="icon"><Paperclip className="h-4 w-4" /></Button>
                  <Input placeholder="Message #general..." className="flex-1" />
                  <Button size="icon" className="bg-orange-500 hover:bg-orange-600"><Send className="h-4 w-4" /></Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
