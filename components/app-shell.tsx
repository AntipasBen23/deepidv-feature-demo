import Link from "next/link";
import { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/queue", label: "Verification Queue" },
  { href: "/cases/CASE-2026-10482", label: "Case Inspector" },
  { href: "/audit", label: "Audit Logs" },
  { href: "/settings", label: "Settings" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-shell text-slate-900">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.16),_transparent_26%)]" />
      <div className="absolute inset-0 -z-10 bg-security-grid bg-[size:48px_48px]" />
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 md:px-6">
        <aside className="hidden w-72 shrink-0 rounded-[28px] border border-slate-200/70 bg-ink px-5 py-6 text-white shadow-panel lg:block">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">deepidv</p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Case Inspector</h1>
            <p className="mt-2 text-sm text-slate-300">
              Investigation console for flagged identity verifications.
            </p>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
              >
                {item.label}
                <span className="text-cyan-300">+</span>
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Ops Snapshot</p>
            <p className="mt-2 text-sm text-slate-100">24 cases breach the priority SLA and need reviewer action within 30 minutes.</p>
          </div>
        </aside>
        <main className="min-w-0 flex-1 rounded-[30px] border border-slate-200/70 bg-white/80 p-4 shadow-panel backdrop-blur md:p-6">
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
