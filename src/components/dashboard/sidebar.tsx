"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  CalendarDays,
  CreditCard,
  GraduationCap,
  MessageSquare,
  BarChart3,
  Settings,
  ChevronDown,
  Bell,
  Flame,
  Search,
} from "lucide-react";

const navGroups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "People",
    items: [
      { name: "Members", href: "/members", icon: Users, badge: "12" },
      { name: "Trainers", href: "/trainers", icon: Dumbbell },
    ],
  },
  {
    label: "Operations",
    items: [
      { name: "Schedule", href: "/schedule", icon: CalendarDays, badge: "6" },
      { name: "Classes", href: "/classes", icon: GraduationCap },
      { name: "Payments", href: "/payments", icon: CreditCard },
    ],
  },
  {
    label: "Connect",
    items: [
      { name: "Messages", href: "/messages", icon: MessageSquare, badge: "3" },
      { name: "Reports", href: "/reports", icon: BarChart3 },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-card">
      <div className="flex items-center gap-3 border-b px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
          <Flame className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight tracking-tight">Forge Fitness</h1>
          <p className="text-[11px] font-medium tracking-wider text-muted-foreground">GYM MANAGEMENT</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                    {item.badge && (
                      <span className={cn(
                        "ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold",
                        isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
            DF
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Danny Forge</p>
            <p className="text-[11px] text-muted-foreground">Owner / GM</p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </aside>
  );
}

export function TopBar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
      <div className="flex items-center justify-between px-8 py-4">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search members, trainers..."
              className="w-72 rounded-xl bg-muted py-2 pl-10 pr-4 text-sm transition focus:bg-background focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <button className="relative rounded-xl p-2 text-muted-foreground transition hover:bg-accent hover:text-accent-foreground">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-destructive" />
          </button>
        </div>
      </div>
    </header>
  );
}
