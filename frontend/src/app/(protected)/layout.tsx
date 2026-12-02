"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import FormStatus from "@/components/auth/FormStatus";
import { useAuth } from "@/hooks/useAuth";

function onboardingPath(role: string) {
  return role === "professional" ? "/onboarding/provider" : "/onboarding/broker";
}

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { account, isReady } = useAuth();

  useEffect(() => {
    if (!isReady) return;
    if (!account) {
      router.replace(`/login?returnTo=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!account.emailVerified || account.accountStatus === "pending_email") {
      router.replace(`/verify-email?returnTo=${encodeURIComponent(pathname)}`);
      return;
    }
    if (account.accountStatus === "suspended" || account.accountStatus === "deactivated") {
      return;
    }
    if (account.role === "customer" && pathname.startsWith("/onboarding/")) {
      router.replace("/dashboard/customer");
      return;
    }
    if (account.role !== "customer") {
      const expectedPath = onboardingPath(account.role);
      if (pathname.startsWith("/onboarding/") && pathname !== expectedPath) {
        router.replace(expectedPath);
        return;
      }
      if (
        (account.profileStatus === "draft" || account.profileStatus === "rejected") &&
        pathname !== expectedPath
      ) {
        router.replace(expectedPath);
      }
    }
  }, [account, isReady, pathname, router]);

  if (!isReady) {
    return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Loading demo session…</main>;
  }
  if (!account) {
    return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Redirecting to sign in…</main>;
  }
  if (account.accountStatus === "suspended" || account.accountStatus === "deactivated") {
    return (
      <main className="mx-auto max-w-xl px-4 py-16">
        <FormStatus kind="error">This demo account is {account.accountStatus}.</FormStatus>
      </main>
    );
  }
  if (!account.emailVerified || account.accountStatus === "pending_email") {
    return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Redirecting to email verification…</main>;
  }
  if (
    account.role !== "customer" &&
    (account.profileStatus === "draft" || account.profileStatus === "rejected") &&
    pathname !== onboardingPath(account.role)
  ) {
    return <main className="grid min-h-screen place-items-center text-sm text-slate-600">Preparing your onboarding…</main>;
  }

  return (
    <>
      <Header />
      {children}
    </>
  );
}
