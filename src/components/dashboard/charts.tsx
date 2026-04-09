"use client";

import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { monthlyRevenueData, checkInData, membershipBreakdown, retentionData } from "@/lib/data";

const COLORS = ["hsl(25, 95%, 53%)", "hsl(220, 90%, 56%)", "hsl(160, 60%, 45%)", "hsl(280, 60%, 55%)"];

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={monthlyRevenueData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(25, 95%, 53%)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="hsl(25, 95%, 53%)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="ptGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,90%)" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
        <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
        <Legend />
        <Area type="monotone" dataKey="membership" name="Memberships" stroke="hsl(25,95%,53%)" fill="url(#memGrad)" strokeWidth={2} />
        <Area type="monotone" dataKey="training" name="Personal Training" stroke="hsl(220,90%,56%)" fill="url(#ptGrad)" strokeWidth={2} />
        <Area type="monotone" dataKey="classes" name="Classes" stroke="hsl(160,60%,45%)" fill="transparent" strokeWidth={2} />
        <Area type="monotone" dataKey="other" name="Other" stroke="hsl(280,60%,55%)" fill="transparent" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function CheckInChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={checkInData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,90%)" />
        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey="count" name="Check-ins" fill="hsl(25,95%,53%)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MembershipPieChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={membershipBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="count" nameKey="tier">
          {membershipBreakdown.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend iconSize={10} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function RetentionChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={retentionData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,90%)" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis domain={[88, 100]} tick={{ fontSize: 12 }} tickFormatter={v => `${v}%`} />
        <Tooltip formatter={(v) => `${v}%`} />
        <Line type="monotone" dataKey="rate" name="Retention" stroke="hsl(160,60%,45%)" strokeWidth={3} dot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
