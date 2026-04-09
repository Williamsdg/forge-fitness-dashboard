"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Building, Shield, Plug, Bell, CreditCard } from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      <TopBar title="Settings" subtitle="Gym profile, membership plans, roles, and integrations." />
      <div className="space-y-6 p-8 max-w-3xl">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Building className="h-5 w-5" /> Gym Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="mb-1.5 block text-sm font-medium">Gym Name</label><Input defaultValue="Forge Fitness" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Business Type</label><Input defaultValue="Full-Service Gym & Training Studio" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Address</label><Input defaultValue="892 College Street" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">City, State ZIP</label><Input defaultValue="Auburn, AL 36830" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Phone</label><Input defaultValue="(334) 555-0100" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Email</label><Input defaultValue="info@forgefitness.com" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Hours</label><Input defaultValue="5:00 AM — 10:00 PM (Mon-Sat) · 7 AM — 6 PM (Sun)" /></div>
              <div><label className="mb-1.5 block text-sm font-medium">Website</label><Input defaultValue="www.forgefitness.com" /></div>
            </div>
            <div className="flex justify-end pt-2"><Button className="bg-orange-500 hover:bg-orange-600">Save Changes</Button></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Membership Plans</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { plan: "Elite", price: "$89/mo", features: "Unlimited access, all classes, 2 PT sessions/mo, locker, towel service, guest passes", color: "bg-orange-100 text-orange-700" },
              { plan: "Premium", price: "$59/mo", features: "Unlimited access, all classes, locker", color: "bg-blue-100 text-blue-700" },
              { plan: "Basic", price: "$29/mo", features: "Gym access only (no classes), limited hours (6AM-6PM)", color: "bg-gray-100 text-gray-700" },
              { plan: "Day Pass", price: "$15/visit", features: "Single-day access, all amenities", color: "bg-violet-100 text-violet-700" },
              { plan: "Student", price: "$22/mo", features: "Same as Basic with valid student ID", color: "bg-emerald-100 text-emerald-700" },
            ].map(p => (
              <div key={p.plan} className="flex items-center justify-between rounded-xl bg-muted/30 p-4">
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.color}`}>{p.plan}</span>
                  <div><p className="text-sm font-semibold">{p.price}</p><p className="text-xs text-muted-foreground">{p.features}</p></div>
                </div>
                <Button size="sm" variant="outline">Edit</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Roles & Access</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { role: "Owner / Admin", desc: "Full system access — billing, payroll, settings, all data", members: 1, color: "bg-red-100 text-red-600" },
              { role: "Manager", desc: "Member management, scheduling, reports, staff oversight", members: 1, color: "bg-violet-100 text-violet-600" },
              { role: "Trainer", desc: "Own schedule, client profiles, session notes, class management", members: 5, color: "bg-orange-100 text-orange-600" },
              { role: "Front Desk", desc: "Check-ins, member sign-ups, basic scheduling, payments", members: 2, color: "bg-blue-100 text-blue-600" },
            ].map(r => (
              <div key={r.role} className="flex items-center justify-between rounded-xl bg-muted/30 p-4">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${r.color}`}><Shield className="h-4 w-4" /></div>
                  <div><p className="text-sm font-semibold">{r.role}</p><p className="text-xs text-muted-foreground">{r.desc}</p></div>
                </div>
                <span className="text-xs text-muted-foreground">{r.members} member{r.members !== 1 ? "s" : ""}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Plug className="h-5 w-5" /> Integrations</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Stripe", desc: "Payment processing & subscriptions", connected: true },
              { name: "Square POS", desc: "In-gym point of sale (merch, supplements)", connected: true },
              { name: "Mindbody", desc: "Class booking & scheduling", connected: true },
              { name: "Google Calendar", desc: "Trainer schedule sync", connected: true },
              { name: "Mailchimp", desc: "Email marketing & member newsletters", connected: false },
              { name: "Instagram", desc: "Social media feed & class promos", connected: false },
            ].map(int => (
              <div key={int.name} className="flex items-center justify-between rounded-xl bg-muted/30 p-4">
                <div><p className="text-sm font-semibold">{int.name}</p><p className="text-xs text-muted-foreground">{int.desc}</p></div>
                <Badge variant={int.connected ? "default" : "secondary"} className={int.connected ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-50" : ""}>{int.connected ? "Connected" : "Not Connected"}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "New member sign-up", email: true, push: true, sms: false },
              { label: "Payment failed / past due", email: true, push: true, sms: true },
              { label: "Session booked / cancelled", email: true, push: true, sms: false },
              { label: "Class full / waitlist", email: true, push: false, sms: false },
              { label: "Daily revenue summary", email: true, push: false, sms: false },
              { label: "Member check-in milestone", email: false, push: true, sms: false },
            ].map(pref => (
              <div key={pref.label} className="flex items-center justify-between">
                <span className="text-sm">{pref.label}</span>
                <div className="flex gap-3">
                  {(["email", "push", "sms"] as const).map(ch => (
                    <label key={ch} className="flex items-center gap-1.5 text-xs">
                      <input type="checkbox" defaultChecked={pref[ch]} className="rounded border-gray-300" />
                      {ch.charAt(0).toUpperCase() + ch.slice(1)}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex justify-end pt-2"><Button className="bg-orange-500 hover:bg-orange-600">Save Preferences</Button></div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
