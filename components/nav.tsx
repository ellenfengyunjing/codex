"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Dashboard" },
  { href: "/agents", label: "Agents" },
  { href: "/tasks", label: "Tasks" },
  { href: "/review", label: "Review" },
  { href: "/reports", label: "Reports" }
];

export function Nav() {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen w-56 border-r border-zinc-800 bg-zinc-950/80 p-4">
      <div className="mb-8 text-lg font-semibold tracking-tight">OPC Agent OS</div>
      <div className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "block rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white",
              pathname === item.href && "bg-zinc-900 text-white"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
