import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <header className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-[#142B4A]">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#142B4A] text-white">L</span>
          <span className="text-xl tracking-tight">LocalConnect</span>
        </Link>
        <p className="hidden text-sm text-slate-500 sm:block">Demo account access</p>
      </header>
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-[480px] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {children}
        </div>
      </main>
      <p className="mx-auto max-w-7xl px-4 pb-5 text-center text-xs text-slate-500">
        Demo only: use fictional details. No real accounts, email, OAuth, or passwords are stored.
      </p>
      <Footer />
    </div>
  );
}
