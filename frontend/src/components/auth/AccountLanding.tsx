"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";

export default function AccountLanding() {
  const router = useRouter();
  const { account, isReady } = useAuth();

  useEffect(() => {
    if (!isReady || !account) return;
    const role = account.role;
    router.replace(
      role === "professional"
        ? "/dashboard/professional"
        : role === "broker"
          ? "/dashboard/broker"
          : "/dashboard/customer",
    );
  }, [account, isReady, router]);

  return <main className="grid min-h-[60vh] place-items-center text-sm text-slate-600">Opening your dashboard…</main>;
}
