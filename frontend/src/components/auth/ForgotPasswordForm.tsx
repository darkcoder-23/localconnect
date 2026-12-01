"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { forgotPasswordSchema } from "@/features/authentication/schemas";
import { DEMO_VERIFICATION_CODE } from "@/features/authentication/service";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";

export default function ForgotPasswordForm() {
  const { requestPasswordReset } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = forgotPasswordSchema.safeParse({ email: formData.get("email") });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter your email address.");
      return;
    }

    try {
      requestPasswordReset(result.data.email);
      setSent(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not start password recovery.",
      );
    }
  }

  return (
    <section className="w-full rounded-[28px] bg-[#F4F3F6] px-6 py-8 sm:px-8 sm:py-9">
      <header className="mb-7 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[#0B4299]">Reset your password</h1>
        <p className="mt-2 text-sm text-[#747782]">
          We&apos;ll send a reset code to your email.
        </p>
      </header>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="recovery-email" className="mb-2 block text-xs font-medium text-[#20232B]">
            Email
          </label>
          <input
            id="recovery-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 text-sm outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        {error && <FormMessage>{error}</FormMessage>}
        {sent && (
          <FormMessage success>
            If the email is registered, a reset code is on its way. Demo code:{" "}
            {DEMO_VERIFICATION_CODE}
          </FormMessage>
        )}
        <button
          type="submit"
          className="h-11 w-full rounded-full bg-[#0B4299] text-sm font-semibold text-white hover:bg-[#08377F]"
        >
          Send reset code
        </button>
      </form>
      {sent && (
        <Link
          href="/reset-password"
          className="mt-4 block text-center text-sm font-medium text-[#0B4299] hover:underline"
        >
          Continue to set a new password
        </Link>
      )}
      <p className="mt-5 text-center text-xs text-[#718096]">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-[#0B4299] hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}
