import { Suspense } from "react";
import RegisterForm from "@/components/auth/RegisterForm";
import AuthPageFallback from "@/components/auth/AuthPageFallback";
import { getAuthIntent, getSafeReturnPath } from "@/features/authentication/returnPath";

type RegisterPageProps = {
  searchParams: Promise<{
    intent?: string | string[];
    returnTo?: string | string[];
  }>;
};

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <RegisterPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function RegisterPageContent({ searchParams }: RegisterPageProps) {
  const params = await searchParams;
  const intent = typeof params.intent === "string" ? getAuthIntent(params.intent) : null;
  const returnTo =
    typeof params.returnTo === "string" ? getSafeReturnPath(params.returnTo) : null;
  return <RegisterForm intent={intent} returnTo={returnTo} />;
}
