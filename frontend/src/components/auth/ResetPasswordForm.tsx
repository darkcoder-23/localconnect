"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { resetPasswordSchema } from "@/features/authentication/schemas";
import { DEMO_VERIFICATION_CODE } from "@/features/authentication/service";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";
import PasswordInput from "./PasswordInput";

export default function ResetPasswordForm() {
  const { resetPassword } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = resetPasswordSchema.safeParse(
      Object.fromEntries(formData.entries()),
    );
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    try {
      resetPassword(result.data.email, result.data.code, result.data.password);
      setComplete(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not reset your password.",
      );
    }
  }

  return (
    <section className="w-full rounded-[28px] bg-[#F4F3F6] px-6 py-8 sm:px-8 sm:py-9">
      <header className="mb-7 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[#0B4299]">Choose a new password</h1>
        <p className="mt-2 text-sm text-[#747782]">Enter your reset code and new password.</p>
      </header>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="reset-email" className="mb-2 block text-xs font-medium text-[#20232B]">
            Email
          </label>
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 text-sm outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        <div>
          <label htmlFor="reset-code" className="mb-2 block text-xs font-medium text-[#20232B]">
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
            className="h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 text-center text-lg tracking-[0.35em] outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
          <p className="mt-1 text-xs text-[#747782]">Demo code: {DEMO_VERIFICATION_CODE}</p>
        </div>
        <div>
          <label htmlFor="new-password" className="mb-2 block text-xs font-medium text-[#20232B]">
            New password
          </label>
          <PasswordInput
            id="new-password"
            name="password"
            autoComplete="new-password"
            required
            placeholder="At least 8 characters"
          />
        </div>
        <div>
          <label htmlFor="confirm-password" className="mb-2 block text-xs font-medium text-[#20232B]">
            Confirm new password
          </label>
          <PasswordInput
            id="confirm-password"
            name="confirmPassword"
            autoComplete="new-password"
            required
            placeholder="Repeat your password"
          />
        </div>
        {error && <FormMessage>{error}</FormMessage>}
        {complete && (
          <FormMessage success>
            Your demo password has been reset. You can now sign in.
          </FormMessage>
        )}
        {!complete && (
          <button
            type="submit"
            className="h-11 w-full rounded-full bg-[#0B4299] text-sm font-semibold text-white hover:bg-[#08377F]"
          >
            Save new password
          </button>
        )}
      </form>
      {complete && (
        <Link
          href="/login"
          className="mt-4 block text-center text-sm font-medium text-[#0B4299] hover:underline"
        >
          Go to sign in
        </Link>
      )}
    </section>
  );
}
