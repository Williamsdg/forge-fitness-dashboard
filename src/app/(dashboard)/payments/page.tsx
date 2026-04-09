"use client";

import { TopBar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { payments, payroll } from "@/lib/data";
import { DollarSign, CreditCard, ArrowUpRight, Banknote, Send, Download, Plus } from "lucide-react";
import { useState } from "react";

const payStatusColors: Record<string, string> = { Paid: "bg-emerald-50 text-emerald-700", Pending: "bg-amber-50 text-amber-700", Failed: "bg-red-50 text-red-700", Refunded: "bg-gray-100 text-gray-600" };
const payrollStatusColors: Record<string, string> = { Paid: "bg-emerald-50 text-emerald-700", Pending: "bg-amber-50 text-amber-700", Processing: "bg-blue-50 text-blue-700" };
const typeColors: Record<string, string> = { Membership: "bg-orange-50 text-orange-700", "Personal Training": "bg-blue-50 text-blue-700", "Class Pack": "bg-violet-50 text-violet-700", "Day Pass": "bg-gray-100 text-gray-700", Merchandise: "bg-emerald-50 text-emerald-700", Supplement: "bg-pink-50 text-pink-700" };

export default function PaymentsPage() {
  const [tab, setTab] = useState<"incoming" | "payroll" | "trainer">("incoming");
  const totalIncoming = payments.filter(p => p.status === "Paid").reduce((a, p) => a + p.amount, 0);
  const totalPayroll = payroll.filter(p => p.status === "Pending").reduce((a, p) => a + p.total, 0);
  const failed = payments.filter(p => p.status === "Failed").length;

  return (
    <>
      <TopBar title="Payments" subtitle="Member billing, trainer payouts, and staff payroll." />
      <div className="space-y-6 p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50"><DollarSign className="h-5 w-5 text-emerald-600" /></div><div><p className="text-2xl font-bold">${totalIncoming.toLocaleString()}</p><p className="text-xs text-muted-foreground">Collected This Month</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50"><Banknote className="h-5 w-5 text-amber-600" /></div><div><p className="text-2xl font-bold">${totalPayroll.toLocaleString()}</p><p className="text-xs text-muted-foreground">Payroll Pending</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50"><CreditCard className="h-5 w-5 text-red-600" /></div><div><p className="text-2xl font-bold">{failed}</p><p className="text-xs text-muted-foreground">Failed Payments</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50"><ArrowUpRight className="h-5 w-5 text-blue-600" /></div><div><p className="text-2xl font-bold">97%</p><p className="text-xs text-muted-foreground">Collection Rate</p></div></CardContent></Card>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {([["incoming", "Member Payments"], ["trainer", "Pay Trainers"], ["payroll", "Staff Payroll"]] as const).map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} className={`rounded-xl px-4 py-2 text-sm font-medium transition ${tab === key ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground hover:bg-accent"}`}>{label}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download className="mr-2 h-3 w-3" />Export</Button>
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600"><Plus className="mr-2 h-4 w-4" />Record Payment</Button>
          </div>
        </div>

        {/* Member Payments */}
        {tab === "incoming" && (
          <Card>
            <CardHeader><CardTitle>Recent Transactions</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 pb-3 text-left font-semibold">ID</th>
                    <th className="px-4 pb-3 text-left font-semibold">Member</th>
                    <th className="px-4 pb-3 text-left font-semibold">Type</th>
                    <th className="px-4 pb-3 text-left font-semibold">Description</th>
                    <th className="px-4 pb-3 text-right font-semibold">Amount</th>
                    <th className="px-4 pb-3 text-left font-semibold">Method</th>
                    <th className="px-4 pb-3 text-left font-semibold">Date</th>
                    <th className="px-4 pb-3 text-left font-semibold">Status</th>
                  </tr></thead>
                  <tbody>
                    {payments.map(p => (
                      <tr key={p.id} className="border-b border-muted/40 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                        <td className="px-4 py-3 font-medium">{p.member}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${typeColors[p.type]}`}>{p.type}</span></td>
                        <td className="px-4 py-3 text-muted-foreground">{p.description}</td>
                        <td className="px-4 py-3 text-right font-semibold">${p.amount}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{p.method}</td>
                        <td className="px-4 py-3 text-muted-foreground">{p.date}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${payStatusColors[p.status]}`}>{p.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pay Trainers */}
        {tab === "trainer" && (
          <Card>
            <CardHeader><CardTitle>Trainer Payouts</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {payroll.filter(p => p.role.includes("Trainer")).slice(0, 5).map(p => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border p-5 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                      {p.staff.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold">{p.staff}</p>
                      <p className="text-xs text-muted-foreground">{p.role} · {p.period}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Base: ${p.basePay.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Commissions: ${p.commissions.toLocaleString()}</p>
                      <p className="text-lg font-bold">${p.total.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${payrollStatusColors[p.status]}`}>{p.status}</span>
                      {p.status === "Pending" && (
                        <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600"><Send className="mr-1 h-3 w-3" />Pay Now</Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Staff Payroll */}
        {tab === "payroll" && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Staff Payroll</CardTitle>
              <Button className="bg-emerald-500 hover:bg-emerald-600"><Send className="mr-2 h-4 w-4" />Process All Pending</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 pb-3 text-left font-semibold">Staff</th>
                    <th className="px-4 pb-3 text-left font-semibold">Role</th>
                    <th className="px-4 pb-3 text-left font-semibold">Period</th>
                    <th className="px-4 pb-3 text-right font-semibold">Base Pay</th>
                    <th className="px-4 pb-3 text-right font-semibold">Commissions</th>
                    <th className="px-4 pb-3 text-right font-semibold">Total</th>
                    <th className="px-4 pb-3 text-left font-semibold">Status</th>
                  </tr></thead>
                  <tbody>
                    {payroll.map(p => (
                      <tr key={p.id} className="border-b border-muted/40 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-3 font-medium">{p.staff}</td>
                        <td className="px-4 py-3 text-muted-foreground">{p.role}</td>
                        <td className="px-4 py-3 text-muted-foreground">{p.period}</td>
                        <td className="px-4 py-3 text-right">${p.basePay.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">${p.commissions.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right font-bold">${p.total.toLocaleString()}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${payrollStatusColors[p.status]}`}>{p.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
