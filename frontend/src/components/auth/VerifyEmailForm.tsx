"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { verificationCodeSchema, changeEmailSchema } from "@/features/authentication/schemas";
import { maskEmail } from "@/features/authentication/returnPath";
import type { AccountRole } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";

interface VerifyEmailFormProps {
  returnTo?: string | null;
}

function onboardingPath(role: AccountRole) {
  return role === "professional" ? "/onboarding/provider" : "/onboarding/broker";
}

export default function VerifyEmailForm({ returnTo = null }: VerifyEmailFormProps) {
  const router = useRouter();
  const {
    account,
    isReady,
    demoEmailCode,
    verifyEmail,
    resendEmail,
    changePendingEmail,
  } = useAuth();
  const [code, setCode] = useState("");
  const [changeMode, setChangeMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(value - 1, 0)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function continueAfterVerification(role: AccountRole) {
    if (role === "professional" || role === "broker") {
      router.replace(onboardingPath(role));
    } else {
      router.replace(returnTo ?? "/");
    }
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = verificationCodeSchema.safeParse({ code });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter the 6-digit code.");
      return;
    }
    setLoading(true);
    const result = await verifyEmail(parsed.data.code);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    await continueAfterVerification(result.data.account.role);
  }

  async function handleResend() {
    setError(null);
    setLoading(true);
    const result = await resendEmail();
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setCooldown(30);
  }

  async function handleChangeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const parsed = changeEmailSchema.safeParse({ email: data.get("email") });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }
    setLoading(true);
    const result = await changePendingEmail(parsed.data.email);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setCode("");
    setCooldown(30);
    setChangeMode(false);
  }

  if (!isReady) {
    return <p role="status" className="text-center text-sm text-slate-600">Loading demo session…</p>;
  }

  if (!account || account.accountStatus !== "pending_email") {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-[#142B4A]">No pending verification</h1>
        <FormStatus kind="info">
          Email verification is held in memory for this tab. Start or restart sign-up to get a new code.
        </FormStatus>
        <Link href="/register" className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#142B4A] font-semibold text-white">
          Create a demo account
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <header className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[#142B4A]">Verify your email</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter the code sent to <strong>{maskEmail(account.email)}</strong>.
        </p>
      </header>

      <FormStatus kind="info">
        Demo mode: use code <strong>{demoEmailCode ?? "123456"}</strong>. It is kept in memory only.
      </FormStatus>

      <form className="space-y-4" onSubmit={handleVerify} noValidate>
        <div>
          <label htmlFor="email-otp" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Six-digit code
          </label>
          <input
            id="email-otp"
            name="code"
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-4 text-center text-xl tracking-[0.4em] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-[#142B4A] font-semibold text-white hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Verifying…" : "Verify email"}
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <button
          type="button"
          disabled={loading || cooldown > 0}
          onClick={handleResend}
          className="font-semibold text-[#2563EB] underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-slate-400"
        >
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </button>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setChangeMode((value) => !value);
          }}
          className="font-semibold text-[#2563EB] underline-offset-4 hover:underline"
        >
          Change email
        </button>
      </div>

      {changeMode && (
        <form className="space-y-3 rounded-xl bg-slate-50 p-4" onSubmit={handleChangeEmail}>
          <label htmlFor="new-verification-email" className="block text-sm font-semibold text-[#142B4A]">
            New email address
          </label>
          <input
            id="new-verification-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-lg border border-[#142B4A] font-semibold text-[#142B4A] disabled:opacity-60"
          >
            {loading ? "Updating…" : "Update email and resend"}
          </button>
        </form>
      )}
    </section>
  );
}
