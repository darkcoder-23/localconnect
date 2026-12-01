"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { account, isReady } = useAuth();

  useEffect(() => {
    if (!isReady) {
      return;
    }
    if (!account) {
      router.replace("/login");
    } else if (!account.emailVerified) {
      router.replace("/verify-email");
    } else if (!account.role) {
      router.replace("/join-as-provider");
    }
  }, [account, isReady, router]);

  if (!isReady || !account || !account.emailVerified || !account.role) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50">
        <p className="text-sm text-slate-600">Preparing your account...</p>
      </main>
    );
  }

  return <div className="min-h-screen bg-slate-50">{children}</div>;
}
