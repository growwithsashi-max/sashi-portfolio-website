import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary"; className?: string }) {
  const styles = variant === "primary" ? "bg-indigo-500 text-white shadow-[0_12px_45px_rgba(99,102,241,.3)] hover:bg-indigo-400 hover:shadow-[0_16px_55px_rgba(99,102,241,.48)]" : "border border-white/15 bg-white/[.04] text-white hover:bg-white/[.09] hover:border-white/25";
  return <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${styles} ${className}`}>{children}<ArrowUpRight size={17} /></Link>;
}
