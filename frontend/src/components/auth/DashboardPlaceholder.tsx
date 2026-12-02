"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { AccountRole } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";

const profileStatusLabel: Record<string, string> = {
  draft: "Draft",
  pending_review: "Pending review",
  approved: "Approved",
  rejected: "Needs updates",
  suspended: "Suspended",
};

export default function DashboardPlaceholder({
  role,
}: {
  role: AccountRole;
}) {
  const router = useRouter();
  const { account } = useAuth();

  useEffect(() => {
    if (!account || account.role === role) return;
    router.replace(
      account.role === "professional"
        ? "/dashboard/professional"
        : account.role === "broker"
          ? "/dashboard/broker"
          : "/dashboard/customer",
    );
  }, [account, role, router]);

  if (!account) return null;
  if (account.role !== role) return null;

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wide text-[#2563EB]">Demo dashboard</p>
      <h1 className="mt-2 text-3xl font-bold text-[#142B4A]">
        Welcome, {account.name}
      </h1>
      <p className="mt-2 text-slate-600">
        This is a placeholder for your {role} dashboard.
      </p>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-lg font-bold text-[#142B4A]">Account and verification status</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <StatusItem label="Account" value={account.accountStatus} />
          <StatusItem label="Email" value={account.emailVerified ? "Verified" : "Unverified"} />
          <StatusItem label="Mobile" value={account.mobileVerified ? "Verified" : "Unverified"} />
          <StatusItem label="Identity" value={account.identityStatus} />
          {account.profileStatus && (
            <StatusItem
              label="Profile"
              value={profileStatusLabel[account.profileStatus] ?? account.profileStatus}
            />
          )}
        </dl>
        {!account.mobileVerified && account.mobileE164 && (
          <p className="mt-4 text-sm text-amber-800">
            {account.mobileE164} is unverified. This demo does not confirm number ownership.
          </p>
        )}
      </section>

      <nav aria-label="Account shortcuts" className="mt-6 flex flex-wrap gap-3">
        <Link href="/profile" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-50">
          View profile
        </Link>
        <Link href="/favourites" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-50">
          Favourites
        </Link>
        <Link href="/settings" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-slate-50">
          Settings
        </Link>
      </nav>
    </main>
  );
}

function StatusItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium capitalize text-[#142B4A]">{value.replaceAll("_", " ")}</dd>
    </div>
  );
}
