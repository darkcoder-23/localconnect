import OnboardingWizard from "@/components/auth/OnboardingWizard";

export default function BrokerOnboardingPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <OnboardingWizard role="broker" />
    </main>
  );
}
