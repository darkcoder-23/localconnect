"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { onboardingSchema } from "@/features/authentication/schemas";
import { getOnboardingPath } from "@/features/authentication/service";
import type { AccountRole } from "@/features/authentication/types";
import { useAuth } from "@/hooks/useAuth";
import FormMessage from "./FormMessage";

export default function OnboardingForm({ role }: { role: AccountRole }) {
  const router = useRouter();
  const { account, isReady, completeOnboarding } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isReady || !account || account.role === role) {
      return;
    }
    router.replace(
      account.role ? getOnboardingPath(account.role) : "/join-as-provider",
    );
  }, [account, isReady, role, router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = onboardingSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Check your profile details.");
      return;
    }

    try {
      completeOnboarding(result.data);
      router.push("/");
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Could not save your profile.",
      );
    }
  }

  const roleTitle = role === "broker" ? "broker" : "professional";

  return (
    <section className="w-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <header className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#0B4299]">
          {roleTitle} profile
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Set up your profile</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add a few details so local customers can find you.
        </p>
      </header>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="business-name" className="mb-2 block text-sm font-medium text-slate-800">
            {role === "broker" ? "Agency or business name" : "Business or professional name"}
          </label>
          <input
            id="business-name"
            name="businessName"
            required
            className="h-11 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        <div>
          <label htmlFor="service-location" className="mb-2 block text-sm font-medium text-slate-800">
            {role === "broker" ? "Areas you serve" : "Service area"}
          </label>
          <input
            id="service-location"
            name="location"
            required
            placeholder="City or region"
            className="h-11 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        <div>
          <label htmlFor="business-description" className="mb-2 block text-sm font-medium text-slate-800">
            About your work
          </label>
          <textarea
            id="business-description"
            name="description"
            required
            rows={4}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0B4299] focus:ring-2 focus:ring-[#0B4299]/15"
          />
        </div>
        {error && <FormMessage>{error}</FormMessage>}
        <button
          type="submit"
          className="h-11 w-full rounded-full bg-[#0B4299] text-sm font-semibold text-white hover:bg-[#08377F]"
        >
          Save profile
        </button>
      </form>
    </section>
  );
}
