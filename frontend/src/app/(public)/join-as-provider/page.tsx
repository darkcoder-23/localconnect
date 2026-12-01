"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import type { AccountRole } from "@/features/authentication/types";
import { getOnboardingPath } from "@/features/authentication/service";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RoleSelector from "@/components/auth/RoleSelector";

export default function JoinAsProviderPage() {
  const router = useRouter();
  const { account, selectRole } = useAuth();

  function handleSelect(role: AccountRole) {
    const session = selectRole(role);
    if (!session) {
      router.push("/register");
      return;
    }
    if (!session.account.emailVerified) {
      router.push("/verify-email");
      return;
    }
    router.push(getOnboardingPath(role));
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0B4299]">
            Join LocalConnect
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
            How would you like to join?
          </h1>
          <p className="mt-3 text-slate-600">
            Choose the account type that best describes your work.
          </p>
          {account && (
            <p className="mt-2 text-sm text-slate-500">
              Signed in as {account.email}
            </p>
          )}
        </div>
        <RoleSelector onSelect={handleSelect} />
      </main>
      <Footer />
    </div>
  );
}
