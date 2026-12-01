import OnboardingForm from "@/components/auth/OnboardingForm";

export default function ProviderOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-12">
      <OnboardingForm role="professional" />
    </main>
  );
}
