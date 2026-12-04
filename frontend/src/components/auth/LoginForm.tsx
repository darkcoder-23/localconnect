"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { loginSchema } from "@/features/authentication/schemas";
import { getOnboardingPath } from "@/features/authentication/service";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";
import PasswordInput from "./PasswordInput";
import SocialSignInButtons from "./SocialSignInButtons";

const inputClassName =
  "h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-[#20232B] outline-none transition placeholder:text-slate-400 focus:border-home-blue focus:ring-2 focus:ring-home-blue/15";

export default function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = loginSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    try {
      const session = signIn(result.data);
      const { account } = session;
      if (!account.emailVerified) {
        router.push("/verify-email");
      } else if (!account.role) {
        router.push("/join-as-provider");
      } else if (!account.onboardingComplete) {
        router.push(getOnboardingPath(account.role));
      } else {
        router.push("/");
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not sign in.");
    }
  }

  return (
    <section className="w-full rounded-[28px] bg-white p-6 shadow-2xl shadow-black/15 sm:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-medium leading-tight tracking-tight text-[#0B4299] sm:text-[52px]">
          Welcome<br />Back
        </h1>
        <p className="mt-2 text-sm text-[#747782]">Sign in to access your account</p>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email" className="mb-2 block text-xs font-medium text-[#20232B]">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={inputClassName}
          />
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="login-password" className="block text-xs font-medium text-[#20232B]">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-medium text-[#0B4299] hover:underline">
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
            placeholder="Enter your password"
          />
        </div>

        {error && <FormMessage>{error}</FormMessage>}

        <button
          type="submit"
          className="flex h-11 w-full items-center justify-center rounded-full bg-home-lime px-5 text-sm font-bold text-home-blue transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-lime"
        >
          Sign In
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-[#8A8D97]">
        <span className="h-px flex-1 bg-[#D9D8DE]" />
        <span>or continue with</span>
        <span className="h-px flex-1 bg-[#D9D8DE]" />
      </div>
      <SocialSignInButtons
        onUnavailable={() => setError("Social sign-in is not connected in this demo.")}
      />

      <p className="mt-6 text-center text-xs text-[#718096]">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-[#0B4299] hover:underline">
          Sign up
        </Link>
      </p>
    </section>
  );
}
