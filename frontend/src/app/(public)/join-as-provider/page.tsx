"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import RoleSelector from "@/components/auth/RoleSelector";
import FormStatus from "@/components/auth/FormStatus";
import type { AccountRole } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";

const providerRoles: AccountRole[] = ["professional", "broker"];

function onboardingPath(role: AccountRole) {
  return role === "professional" ? "/onboarding/provider" : "/onboarding/broker";
}

export default function JoinAsProviderPage() {
  const router = useRouter();
  const { account, setRoleIntent, selectRole } = useAuth();
  const [role, setRole] = useState<AccountRole>("professional");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleContinue() {
    setError(null);
    setRoleIntent(role);
    if (!account) {
      router.push(`/register?intent=${role}`);
      return;
    }

    setLoading(true);
    const result = await selectRole(role);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    if (!result.data.account.emailVerified) {
      router.push("/verify-email");
      return;
    }
    router.push(onboardingPath(role));
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-[#2563EB]">Join LocalConnect</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#142B4A] sm:text-4xl">
          Grow your local business
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Choose how you want to connect with customers. You can finish setting up your demo profile after email verification.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <RoleSelector value={role} onChange={setRole} roles={providerRoles} />
        {error && <div className="mt-4"><FormStatus kind="error">{error}</FormStatus></div>}
        <button
          type="button"
          onClick={handleContinue}
          disabled={loading}
          className="mt-6 h-12 w-full rounded-lg bg-[#142B4A] px-4 font-semibold text-white hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:min-w-48"
        >
          {loading ? "Preparing…" : "Continue"}
        </button>
        <p className="mt-5 text-sm text-slate-600">
          Already have an account?{" "}
          <Link href={`/login?intent=${role}`} className="font-semibold text-[#2563EB] underline-offset-4 hover:underline">
            Sign in and continue
          </Link>
        </p>
      </div>
    </main>
  );
}
