"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FormStatus from "@/components/auth/FormStatus";
import { useAuth } from "@/hooks/useAuth";

export default function SettingsPage() {
  const router = useRouter();
  const { account, logout } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  if (!account) return null;

  async function handleLogout() {
    setError(null);
    setLoading(true);
    const result = await logout();
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    router.replace("/");
  }

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#142B4A]">Settings</h1>
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <h2 className="font-semibold text-[#142B4A]">Demo session</h2>
        <p className="mt-2 text-sm text-slate-600">
          Signed in as {account.email}. Session and account data exist only in this tab&apos;s memory.
        </p>
        {error && <div className="mt-4"><FormStatus kind="error">{error}</FormStatus></div>}
        <button
          type="button"
          onClick={handleLogout}
          disabled={loading}
          className="mt-5 h-11 rounded-lg bg-red-700 px-5 font-semibold text-white hover:bg-red-800 disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Signing out…" : "Sign out"}
        </button>
      </section>
    </main>
  );
}
