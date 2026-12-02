"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { continueAfterAuthentication } from "@/features/authentication/authNavigation";
import { loginSchema } from "@/features/authentication/schemas";
import type { AccountRole, SocialProvider } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormStatus from "./FormStatus";
import PasswordInput from "./PasswordInput";
import SocialSignInButtons from "./SocialSignInButtons";
import SocialSignupForm from "./SocialSignupForm";

interface LoginFormProps {
  intent?: AccountRole | null;
  returnTo?: string | null;
}

export default function LoginForm({ intent = null, returnTo = null }: LoginFormProps) {
  const router = useRouter();
  const {
    login,
    selectRole,
    startSocialLogin,
    socialDraft,
    clearSocialDraft,
  } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function signUpHref() {
    const params = new URLSearchParams();
    if (intent) params.set("intent", intent);
    if (returnTo) params.set("returnTo", returnTo);
    const query = params.toString();
    return `/register${query ? `?${query}` : ""}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({
      email: data.get("email"),
      password: data.get("password"),
      rememberMe: data.get("rememberMe") === "on",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setLoading(true);
    const result = await login(parsed.data);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    const navigationResult = await continueAfterAuthentication({
      account: result.data.account,
      intent,
      returnTo: returnTo ?? null,
      selectRole,
      router,
    });
    if (navigationResult && !navigationResult.ok) {
      setError(navigationResult.error.message);
    }
  }

  async function handleSocialLogin(provider: SocialProvider) {
    setError(null);
    setLoading(true);
    const result = await startSocialLogin(provider);
    setLoading(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    if (result.data.kind === "signup") {
      return;
    }
    const navigationResult = await continueAfterAuthentication({
      account: result.data.session.account,
      intent,
      returnTo: returnTo ?? null,
      selectRole,
      router,
    });
    if (navigationResult && !navigationResult.ok) {
      setError(navigationResult.error.message);
    }
  }

  if (socialDraft) {
    return (
      <SocialSignupForm
        draft={socialDraft}
        intent={intent}
        onCancel={clearSocialDraft}
      />
    );
  }

  return (
    <section aria-busy={loading} className="space-y-5">
      <header className="text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-[#142B4A] sm:text-5xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to your LocalConnect account.</p>
      </header>

      <FormStatus kind="info">
        Demo only: use a test account created in this tab. Never enter a real password.
      </FormStatus>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-base outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-[#142B4A]">
            Password
          </label>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              name="rememberMe"
              type="checkbox"
              className="size-4 rounded border-slate-300 accent-[#2563EB]"
            />
            Remember me for this demo tab
          </label>
          <Link
            href="/forgot-password"
            className="shrink-0 text-sm font-semibold text-[#2563EB] underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        {error && <FormStatus kind="error">{error}</FormStatus>}
        <button
          type="submit"
          disabled={loading}
          className="h-12 w-full rounded-lg bg-[#142B4A] px-4 font-semibold text-white transition hover:bg-[#1d3d68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        <span>or continue with a demo provider</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <SocialSignInButtons disabled={loading} onSelect={handleSocialLogin} />

      <p className="text-center text-sm text-slate-600">
        New to LocalConnect?{" "}
        <Link href={signUpHref()} className="font-semibold text-[#2563EB] underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </section>
  );
}
