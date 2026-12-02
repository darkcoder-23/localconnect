import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";
import AuthPageFallback from "@/components/auth/AuthPageFallback";
import { getAuthIntent, getSafeReturnPath } from "@/features/authentication/returnPath";

type LoginPageProps = {
  searchParams: Promise<{
    intent?: string | string[];
    returnTo?: string | string[];
  }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <LoginPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginPageContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const intent = typeof params.intent === "string" ? getAuthIntent(params.intent) : null;
  const returnTo =
    typeof params.returnTo === "string" ? getSafeReturnPath(params.returnTo) : null;
  return <LoginForm intent={intent} returnTo={returnTo} />;
}
