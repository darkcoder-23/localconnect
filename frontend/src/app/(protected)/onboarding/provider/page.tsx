import OnboardingWizard from "@/components/auth/OnboardingWizard";

export default function ProviderOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-12">
      <OnboardingWizard role="professional" />
    </main>
  );
}
