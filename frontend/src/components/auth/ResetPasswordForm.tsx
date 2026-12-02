"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { resetPasswordSchema } from "@/features/authentication/schemas";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";
import PasswordInput from "./PasswordInput";

export default function ResetPasswordForm() {
  const { resetPassword, demoResetCode } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const parsed = resetPasswordSchema.safeParse({
      email: data.get("email"),
      code: data.get("code"),
      password: data.get("password"),
      confirmPassword: data.get("confirmPassword"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setLoading(true);
    const result = await resetPassword(parsed.data);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setComplete(true);
  }

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-[#142B4A]">Set a new password</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Reset codes expire after 15 minutes. Request a new one if it has expired.
        </p>
      </header>

      <FormStatus kind="info">
        This mock reset works only in the same tab where you requested it. Demo code:{" "}
        {demoResetCode ?? "request a reset code first"}.
      </FormStatus>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="reset-email" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Email
          </label>
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <div>
          <label htmlFor="reset-code" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Reset code
          </label>
          <input
            id="reset-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            className="h-12 w-full rounded-lg border border-slate-300 px-3 text-center text-lg tracking-[0.3em] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <div>
          <label htmlFor="new-password" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            New password
          </label>
          <PasswordInput
            id="new-password"
            name="password"
            autoComplete="new-password"
            minLength={15}
            maxLength={128}
            required
          />
        </div>
        <div>
          <label htmlFor="confirm-new-password" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Confirm new password
          </label>
          <PasswordInput
            id="confirm-new-password"
            name="confirmPassword"
            autoComplete="new-password"
            minLength={15}
            maxLength={128}
            required
          />
        </div>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        {complete && (
          <FormStatus kind="success">
            Password reset for this demo account. Sign in with the new password.
          </FormStatus>
        )}
        {!complete && (
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-lg bg-[#142B4A] font-semibold text-white hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? "Saving…" : "Save new password"}
          </button>
        )}
      </form>
      {complete && (
        <Link href="/login" className="block text-center text-sm font-semibold text-[#2563EB] hover:underline">
          Return to sign in
        </Link>
      )}
    </section>
  );
}
