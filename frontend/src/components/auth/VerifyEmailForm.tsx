"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { verificationCodeSchema } from "@/features/authentication/schemas";
import {
  DEMO_VERIFICATION_CODE,
  getOnboardingPath,
} from "@/features/authentication/service";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";

export default function VerifyEmailForm() {
  const router = useRouter();
  const { verifyEmail } = useAuth();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = verificationCodeSchema.safeParse({
      code: formData.get("code"),
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter the verification code.");
      return;
    }

    try {
      const session = verifyEmail(result.data.code);
      router.push(
        session.account.role
          ? getOnboardingPath(session.account.role)
          : "/join-as-provider",
      );
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not verify your email.");
    }
  }

  return (
    <section className="w-full rounded-[28px] bg-[#F4F3F6] px-6 py-8 sm:px-8 sm:py-9">
      <header className="mb-7 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[#0B4299]">Verify your email</h1>
        <p className="mt-2 text-sm text-[#747782]">
          Enter the 6-digit code sent to your email address.
        </p>
      </header>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="verification-code" className="mb-2 block text-xs font-medium text-[#20232B]">
            Verification code
          </label>
          <input
            id="verification-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            className="h-11 w-full rounded-md border border-[#82899B] bg-transparent px-3 text-center text-lg tracking-[0.35em] outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        <p className="text-xs text-[#747782]">
          Demo code: <strong>{DEMO_VERIFICATION_CODE}</strong>
        </p>
        {error && <FormMessage>{error}</FormMessage>}
        <button
          type="submit"
          className="h-11 w-full rounded-full bg-[#0B4299] text-sm font-semibold text-white hover:bg-[#08377F]"
        >
          Verify email
        </button>
      </form>
      <p className="mt-5 text-center text-xs text-[#718096]">
        Wrong account?{" "}
        <Link href="/register" className="font-medium text-[#0B4299] hover:underline">
          Register again
        </Link>
      </p>
    </section>
  );
}
