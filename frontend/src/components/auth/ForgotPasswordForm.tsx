"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { requestResetSchema } from "@/features/authentication/schemas";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";

export default function ForgotPasswordForm() {
  const { requestReset, demoResetCode } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requested, setRequested] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const parsed = requestResetSchema.safeParse({ email: data.get("email") });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    setLoading(true);
    const result = await requestReset(parsed.data.email);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setRequested(true);
  }

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-[#142B4A]">Forgot password?</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Enter your email. The confirmation is the same whether or not an account exists.
        </p>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="recovery-email" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Email
          </label>
          <input
            id="recovery-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        {requested && (
          <FormStatus kind="success">
            {`If an account exists for that email, reset instructions are ready. Demo reset code: ${demoResetCode ?? "654321"}.`}
          </FormStatus>
        )}
        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-[#142B4A] font-semibold text-white hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Preparing…" : "Send reset instructions"}
        </button>
      </form>

      {requested && (
        <Link
          href="/reset-password"
          className="flex h-12 w-full items-center justify-center rounded-lg border border-[#142B4A] font-semibold text-[#142B4A] hover:bg-slate-50"
        >
          Continue to reset password
        </Link>
      )}
      <p className="text-center text-sm text-slate-600">
        Remember your password?{" "}
        <Link href="/login" className="font-semibold text-[#2563EB] underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}
